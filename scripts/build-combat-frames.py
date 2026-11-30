"""Bake Neon Rift's articulated frames. Run from the repository with Pillow, NumPy, and a C++17 compiler."""
import argparse
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
import ctypes
import json
import math
import re
import subprocess
import tempfile

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
MOTIONS = json.loads((ROOT / 'hero-movement.js').read_text().split('const HERO_MOVEMENT_DATA = ',1)[1].split(';',1)[0])
STANCES = json.loads((ROOT / 'hero-movement.js').read_text().split('const HERO_STANCES = ',1)[1].split(';',1)[0])
COMPANIONS = json.loads((ROOT / 'companion-motion.js').read_text().split('const COMPANION_MOTION_DATA = ',1)[1].split(';',1)[0])
SOURCES = ROOT / 'art/miniatures'
OUTPUT = ROOT / 'art/combat'
STRIDE_OUTPUT = ROOT / 'art/stride'
SHOWCASE_OUTPUT = ROOT / 'art/showcase'
ACTION_OUTPUT = ROOT / 'art/actions'
COMPANION_OUTPUT = ROOT / 'art/companions'
SHOWCASE_SIZE = (112, 119)
HERO_SIZE = (192, 204, 150, 175)
CREATURE_SIZE = (144, 153, 111, 131)
WIDTH, HEIGHT, BODY, FOOT = HERO_SIZE
FRAMES, COLS = 24, 8
GROUPS = {
    'rest': ('idle',),
    'motion': ('walk', 'run', 'fly'),
    'clash': ('attack', 'block', 'hit'),
    'power': ('ult', 'stun', 'victory', 'die'),
}
# Signs are screen directions in the artwork, before mirroring.
FRONT_LEFT = {'cipher', 'raven', 'veira'}
BACK_LEFT = {'bastion', 'cipher', 'grom', 'kairos', 'lyra', 'mila', 'nyx', 'pixel', 'scrap', 'tesla', 'zhar'}
# Most hats, halos and weapon tips extend above the anatomical top of the head.
HEAD = {'astra':.31, 'glitch':.31, 'pyro':.36, 'sol':.29, 'mila':.32, 'kairos':.27,
        'raven':.27, 'rain':.31, 'phoenix':.30, 'volta':.29, 'lyra':.27, 'murr':.28,
        'veira':.22}
HIPS = {'astra':.72, 'glitch':.69, 'kairos':.68, 'raven':.68, 'pyro':.72,
        'silas':.65, 'scrap':.66, 'mila':.64, 'pixel':.66, 'nyx':.69}
Y, X = np.mgrid[:HEIGHT, :WIDTH].astype(np.float32)
RASTERIZE = None

def load_rasterizer(path):
    global RASTERIZE
    library=ctypes.CDLL(str(path))
    RASTERIZE=library.rasterize
    pointer=np.ctypeslib.ndpointer(dtype=np.float32,flags='C_CONTIGUOUS')
    RASTERIZE.argtypes=[pointer,pointer,pointer,pointer,ctypes.c_int,ctypes.c_int]
    RASTERIZE.restype=None


def ease(t):
    t = min(1, max(0, t))
    return t*t*(3-2*t)


def impulse(q, start, peak, end):
    return ease((q-start)/(peak-start)) * (1-ease((q-peak)/(end-peak)))


def footfall(q, running):
    # A step travels backward at an even rate during contact. Only the swing lifts.
    stance=.55 if running else .62
    length=.34 if running else .245
    lift=.106 if running else .057
    if q<stance:
        return length*(.5-q/stance),0.
    air=(q-stance)/(1-stance)
    return length*(ease(air)-.5),-lift*math.sin(math.pi*air)**1.4


def segment(layer, start, end, new_start, new_end):
    # Inverse similarity transform keeps the painted fabric and boots in one piece.
    sx,sy=start; ex,ey=end
    ax,ay=new_start; bx,by=new_end
    vx,vy=bx-ax,by-ay; ux,uy=ex-sx,ey-sy
    length=max(1,vx*vx+vy*vy)
    c=(ux*vx+uy*vy)/length
    s=(uy*vx-ux*vy)/length
    return layer.transform((WIDTH,HEIGHT),Image.Transform.AFFINE,
                           (c,-s,sx-c*ax+s*ay,s,c,sy-s*ax-c*ay),Image.Resampling.BICUBIC)


def layer_with_mask(rgba, mask, brightness=1):
    out=np.array(rgba,copy=True)
    out[:,:,:3]*=brightness
    out[:,:,3]*=mask
    return Image.fromarray(np.clip(np.rint(out),0,255).astype(np.uint8))


def side_legs(rgba, hero, direction):
    source=rgba.copy()
    source[:,:,:3]*=255/np.maximum(source[:,:,3:4],1)
    ankle=FOOT-BODY*.046
    length=BODY*({'astra':.23,'glitch':.25,'pyro':.252,'phoenix':.245,'lyra':.24,
                  'kairos':.275,'raven':.275}.get(hero,.295))
    hip_y=ankle-length
    knee_y=hip_y+length*.49
    # A tapered mask separates the leg from the neighbouring staff, cape or tail.
    at_hip=WIDTH*.5+direction*BODY*.012
    at_knee=WIDTH*.5-direction*BODY*.008
    x=np.interp(Y,[hip_y,knee_y,ankle],[at_hip,at_knee,WIDTH*.5])
    spread=np.interp(Y,[hip_y,knee_y,ankle,FOOT],[.066,.071,.071,.091])*BODY
    mask=np.clip((spread+.015*BODY-np.abs(X-x))/(.023*BODY),0,1)
    mask=np.asarray(mask*np.clip((Y-hip_y+BODY*.017)/(BODY*.036),0,1),dtype=np.float32)
    knee_blend=np.clip((Y-knee_y+BODY*.025)/(BODY*.050),0,1)
    layers=[layer_with_mask(source,mask*(1-knee_blend)),layer_with_mask(source,mask*knee_blend)]
    far=[layer_with_mask(source,mask*(1-knee_blend),.67),layer_with_mask(source,mask*knee_blend,.67)]
    upper=rgba*(1-mask[:,:,None])
    return upper, layers, far, (at_hip,hip_y),(at_knee,knee_y),(WIDTH*.5,ankle)


def posed_leg(grounded, layers, points, step, lift, body_shift, direction, far=False):
    hip,knee,ankle=points
    thigh=math.dist(hip,knee); shin=math.dist(knee,ankle)
    root=(hip[0]+direction*(BODY*.026+(-BODY*.018 if far else 0)),hip[1]+body_shift)
    foot=(ankle[0]+direction*step*BODY,ankle[1]+lift*BODY)
    dx,dy=foot[0]-root[0],foot[1]-root[1]
    actual=max(1,math.hypot(dx,dy))
    reach=min(actual,(thigh+shin)*.993)
    ux,uy=dx/actual,dy/actual
    along=(thigh*thigh-shin*shin+reach*reach)/(2*reach)
    bend=math.sqrt(max(0,thigh*thigh-along*along))
    joint=(root[0]+ux*along+direction*uy*bend,root[1]+uy*along-direction*ux*bend)
    # Keep the ankle at the requested ground position even at full extension.
    grounded.alpha_composite(segment(layers[0],hip,knee,root,joint))
    grounded.alpha_composite(segment(layers[1],knee,ankle,joint,foot))


def center(alpha, lo, hi, fallback):
    rows = alpha[round(len(alpha)*lo):round(len(alpha)*hi)] > 80
    _, xs = np.nonzero(rows)
    return float(np.median(xs)) if len(xs) else fallback


def setup(path, hero, view, direction):
    image = Image.open(path).convert('RGBA')
    image = image.crop(image.getchannel('A').getbbox())
    image.thumbnail((round(WIDTH*.82), BODY), Image.Resampling.LANCZOS)
    alpha = np.asarray(image.getchannel('A'))
    foot_center = center(alpha, .94, 1, image.width/2)
    x = round(WIDTH/2-foot_center)
    y = FOOT-image.height
    padded = Image.new('RGBA', (WIDTH, HEIGHT))
    padded.paste(image, (x,y))
    rgba = np.asarray(padded, dtype=np.float32)
    rgba[:,:,:3] *= rgba[:,:,3:4]/255
    # The pelvis and neck follow the figure, even for off-center weapons and capes.
    head = HEAD.get(hero,.27)
    hip = HIPS.get(hero,.69)
    neck = head+.15
    torso_x = x+center(alpha, neck-.04,neck+.08,foot_center)
    hip_x = x+center(alpha,hip-.05,hip+.03,foot_center)
    head_x = x+center(alpha,head-.09,head+.09,foot_center)
    profile = view in ('left','right')
    spread = BODY*(.042 if profile else .111)
    boots=None
    if profile:
        feet=(alpha[-max(5,round(image.height*.10)):] > 127).sum(axis=0)>=3
        edges=np.flatnonzero(np.diff(np.r_[False,feet,False]))
        clusters=[(a+b-1)/2+x for a,b in zip(edges[::2],edges[1::2]) if b-a>=BODY*.075]
        if len(clusters)==2:
            boots=clusters
    shoulder_y = y+image.height*(neck+.055)
    hip_y = y+image.height*hip
    # Each control has its own falloff. Hands and boots can move in opposite directions.
    controls = [
        (head_x,y+image.height*head,.15,.14),
        (torso_x,shoulder_y,.118,.10),
        (hip_x,hip_y,.13,.105),
    ]
    for side in (-1,1):
        controls.extend([
            (torso_x+side*spread,shoulder_y,.064,.065),
            (torso_x+side*(spread+.031*BODY), shoulder_y+.10*BODY,.064,.070),
            (torso_x+side*(spread+.072*BODY), shoulder_y+.183*BODY,.088,.096),
            (hip_x+side*spread*.64,hip_y+.11*BODY,.060,.065),
            ((boots[(side+1)//2] if boots else WIDTH/2+side*spread*.85),FOOT-.039*BODY,.072,.069),
            (hip_x+side*(spread+.102*BODY),hip_y+.08*BODY,.076,.133),
        ])
    # Smooth skinning weights for the mesh. Translucent hair and cloth share the outer controls.
    weights = []
    for px,py,rx,ry in controls:
        distance = ((X-px)/(rx*BODY))**2+((Y-py)/(ry*BODY))**2
        weights.append(np.exp(-distance*.5))
    weights = np.asarray(weights,dtype=np.float32)
    gait_weights=weights.copy()
    far_leg=None
    if profile and not boots:
        # The profile sheet hides the far boot. Skin the visible boot as one limb
        # and place a shaded copy behind the body for the opposite stride.
        rear=3 if direction>0 else 9
        taper=np.clip((Y-(FOOT-.33*BODY))/(.24*BODY),0,1)
        gait_weights[rear+3]*=1-.94*taper
        gait_weights[rear+4]*=1-.98*taper
        source=np.array(padded,dtype=np.float32)
        px=WIDTH/2
        mask=np.clip(1-(np.abs(X-px)-BODY*.052)/(BODY*.052),0,1)
        mask*=np.clip((Y-(FOOT-.25*BODY))/(BODY*.075),0,1)
        source[:,:,:3]*=.72
        source[:,:,3]*=mask
        far_leg=Image.fromarray(np.rint(source).astype(np.uint8))
    weights /= np.maximum(weights.sum(axis=0), .0001)
    gait_weights /= np.maximum(gait_weights.sum(axis=0), .0001)
    arm_pivots = [
        (torso_x+side*spread*.63, shoulder_y+.015*BODY) for side in (-1,1)
    ]
    arm_masks = []
    for side,(px,py) in zip((-1,1),arm_pivots):
        # The forearm and weapon should turn as a unit. The seam blends at the shoulder.
        leg_zone=np.clip((Y-hip_y)/(.22*BODY),0,1)
        outer=np.clip((side*(X-torso_x)/BODY+.012-.13*leg_zone)/.11,0,1)
        below = np.clip(((Y-py)/BODY+.03)/.16,0,1)
        above_boots = np.clip((FOOT+.012*BODY-Y)/(.20*BODY),0,1)
        mask = outer*below*above_boots
        arm_masks.append(mask.astype(np.float32))
    return rgba, weights, gait_weights, arm_pivots, arm_masks, far_leg


def hero_pose(action, q, direction, hero):
    idle, attack, ultimate = MOTIONS[hero]
    _, shift, breath, head, grip, loose, gait, rhythm = idle
    tau=2*math.pi
    if action=='idle':
        weight=math.sin(tau*q)
        inhale=.5-.5*math.cos(tau*q*2)
        reach=grip*impulse(q,*rhythm)
        offset=.06+loose*.32
        delayed=math.sin(tau*(q-offset))-math.sin(-tau*offset)
        weight=weight*.55+.45*(impulse(q,*rhythm)-impulse(q,.44,.74,.99))
        return hero_controls(direction,shift*weight,-breath*inhale,head*delayed,
                             reach,-reach*.73,-reach*5,
                             -.30*reach,-.46*reach,reach*3,loose*.42*delayed,
                             .016*weight*gait)
    _, release, _, _, _, _, draw, contact = attack if action=='attack' else ultimate
    peak=release*.57
    end=min(.91,release+.22)
    anticipate=impulse(q,0,peak,release)
    strike=impulse(q,peak,release,1)
    follow=impulse(q,max(.02,release-.12),end,1)
    # The prop is carried with its wrist and releases at the authored cue.
    x,y,face,hx,hy,rot,ox,oy,other_rot=[a*anticipate+b*strike for a,b in zip(draw,contact)]
    recoil=contact[0]*follow*.17
    tail=loose*(.42*anticipate-.94*strike+1.06*follow)
    return hero_controls(direction,x-recoil,y+abs(recoil)*.23,face,
                         hx,hy,rot,ox,oy,other_rot,tail,0)


def hero_controls(direction,x,y,head,hx,hy,rot,ox,oy,other_rot,trail,press):
    lead=direction
    x*=lead
    head*=lead
    trail*=lead
    offsets=[(x+head,y*.83),(x+head*.34,y),(x*.71,y*.59)]
    for side in (-1,1):
        reach,lift=(hx,hy) if side==lead else (ox,oy)
        reach*=lead
        offsets.extend([
            (x+reach*.25,y+lift*.25),
            (x+reach*.61,y+lift*.62),
            (x+reach,y+lift),
            (x*.46+side*press*.18,y*.40),
            (side*press*.08,0),
            (x*.81+head*.17+trail*(.83 if side==lead else 1.12),y*.66+trail*side*.17),
        ])
    rotation=(other_rot,rot) if lead>0 else (-rot,-other_rot)
    return np.array(offsets,dtype=np.float32)*BODY,rotation


def attack_stance(hero, action, phase, view, direction):
    load, catch, normal_step, skill_step = STANCES[hero]
    release = MOTIONS[hero][1 if action == 'attack' else 2][1]
    step = normal_step if action == 'attack' else skill_step
    plant = release - .05
    lift = plant * .31
    push = min(.82, release + .20)
    if phase < plant:
        swing = min(1, max(0, (phase - lift) / (plant - lift)))
        extension = ease(swing)
    else:
        swing = min(1, max(0, (phase - push) / (.97 - push)))
        extension = 1 - ease(swing)
    clearance = -math.sin(swing * math.pi) * step * .37
    preparation = impulse(phase, 0, release * .38, release)
    landing = impulse(phase, lift, release + .045, 1)
    crouch = load * preparation + catch * landing
    shift = -load * .31 * preparation + (step * .23 + catch * .32) * landing
    profile = view in ('left', 'right') and hero!='vespera'
    depth = 0 if profile else -.53 if view.startswith('back') else .37
    toe = (direction * step * extension * (1 if profile else .62),
           clearance + step * extension * depth)
    return shift, crouch, toe


def weight_transfer(offsets, direction, shift, crouch, toe):
    offsets[:3, 0] += BODY * shift * direction * np.array([.34, .62, 1])
    offsets[:3, 1] += BODY * crouch * np.array([.52, .69, 1])
    front = 1 if direction > 0 else 0
    for j in (0, 1):
        arm = 3 + 6*j
        foot = np.asarray(toe if j == front else (0, 0))
        offsets[arm:arm+3] += BODY * np.array([shift * .55 * direction, crouch * .66])
        offsets[arm+3] += BODY * (np.array([shift * direction + direction * crouch * .58,
                                          crouch * .47]) + foot * .56)
        offsets[arm+4] = BODY * foot
        offsets[arm+5] += BODY * np.array([shift * .63 * direction, crouch * .70])


def pose(action,q,style,direction,shape,hero=None):
    if hero in MOTIONS and action in ('idle','attack','ult'):
        return hero_pose(action,q,direction,hero)
    # Coordinates are measured in units of character height.
    # Timed positions are authored for the head, torso, pelvis, arms, knees, boots and cloth.
    wave, strut = math.sin(2*math.pi*q), math.cos(2*math.pi*q)
    weight = .82 if style=='tank' else 1
    lead = 1 if direction>0 else -1
    root_x = root_y = tilt = arm_x = arm_y = guard = stride = crouch = fabric = rise = fall = 0.
    arm_x_other = arm_y_other = lead_turn = support_turn = 0.
    if action=='idle':
        root_y=-.010*wave
        tilt=.013*wave
        arm_y=.014*wave
        arm_y_other=-.007*wave
        fabric=.023*math.sin(2*math.pi*q+.75)
    elif action in ('walk','run','fly'):
        length = {'walk':.092,'run':.128,'fly':.059}[action]
        stride=length*wave
        root_y=(-.008 if action!='fly' else -.068)-length*(.13*abs(strut)+.04*strut)
        tilt=direction*length*.34
        arm_x=-stride*.72
        arm_x_other=stride*.68
        arm_y=-abs(stride)*.18+length*.11*strut
        arm_y_other=-abs(stride)*.15-length*.115*strut
        lead_turn=-stride*2.6
        support_turn=stride*2.2
        fabric=-direction*length*.48+wave*.018
    elif action=='attack':
        wind=impulse(q,0,.21,.43)
        strike=impulse(q,.22,.42,.92)
        root_x=direction*(-.053*wind+.069*strike)*weight
        crouch=.059*wind
        tilt=direction*(-.082*wind+.102*strike)
        if style=='war':
            arm_x=direction*(-.125*wind+.218*strike)
            arm_y=-.175*wind-.102*strike
            lead_turn=direction*(.57*wind-1.03*strike)
            support_turn=direction*.24*strike
            arm_x_other=-direction*.087*strike
            arm_y_other=-.08*wind+.06*strike
        elif style=='tank':
            arm_x=direction*(-.06*wind+.185*strike)
            arm_y=-.065*wind-.091*strike
            arm_y_other=-.11*wind
            lead_turn=direction*(.38*wind-.72*strike)
        elif style in ('arch','mage'):
            arm_x=direction*(-.058*wind+(.163 if style=='arch' else .194)*strike)
            arm_y=-.112*wind-.161*strike
            arm_x_other=direction*.058*strike
            arm_y_other=-.119*wind-.059*strike
            lead_turn=-direction*(.27*wind+.77*strike)
            support_turn=-direction*.35*strike
            tilt*=.70
        else:
            arm_x=direction*(.045*wind+.127*strike)
            arm_y=-.149*wind-.237*strike
            arm_x_other=-direction*.060*wind
            arm_y_other=-.176*strike
            lead_turn=-direction*.81*strike
            support_turn=direction*.31*strike
        stride=(.034*wind+.052*strike)*direction
        follow=impulse(q,.48,.73,1)
        arm_y_other += .068*follow
        root_y += .022*follow
        fabric=direction*(.075*wind-.115*strike+.079*follow)
    elif action=='block':
        guard=impulse(q,0,.25,1)
        root_x=-direction*.037*guard
        crouch=.067*guard
        tilt=-direction*.069*guard
        arm_x=direction*.125*guard
        arm_x_other=direction*.091*guard
        arm_y=-.145*guard
        arm_y_other=-.125*guard
        lead_turn=-direction*.93*guard
        support_turn=-direction*.45*guard
        recover=impulse(q,.24,.57,1)
        support_turn += direction*.28*recover
        arm_y_other += .063*recover
        fabric=-direction*(.046*guard+.056*recover)
    elif action=='hit':
        force=impulse(q,0,.18,1)
        root_x=-direction*.085*force
        crouch=.055*force
        tilt=-direction*.17*force
        arm_x=-direction*.093*force
        arm_y=-.101*force
        arm_y_other=-.041*force
        stride=-direction*.073*force
        settle=impulse(q,.19,.47,1)
        arm_y_other += .08*settle
        tilt += direction*.048*settle
        fabric=-direction*(.15*force-.063*settle)
    elif action=='ult':
        charge=impulse(q,0,.32,.60)
        release=impulse(q,.29,.61,1)
        rise=.088*release
        crouch=.043*charge
        tilt=direction*(-.086*charge+.072*release)
        arm_x=direction*(-.118*charge+.247*release)
        arm_y=-.242*charge-.183*release
        arm_x_other=-direction*(.092*charge+.143*release)
        arm_y_other=-.158*charge-.225*release
        lead_turn=direction*(.4*charge-1.04*release)
        support_turn=direction*.76*release
        fabric=-direction*.142*release
    elif action=='stun':
        tilt=wave*.092
        crouch=.035+.018*wave
        arm_x=.031*wave
        arm_y=-.063*(.5+.5*wave)
        fabric=-wave*.035+strut*.007
        arm_y_other=strut*.031
    elif action=='victory':
        salute=impulse(q,.04,.38,.94)
        tilt=direction*.024*wave
        rise=.023*salute
        arm_x=direction*.075*salute
        arm_y=-.218*salute
        arm_y_other=-.094*salute
        lead_turn=-direction*.94*salute
        fabric=.042*wave+strut*.018
    elif action=='die':
        fall=ease(q)
        root_x=-direction*.117*fall
        crouch=.115*fall
        tilt=-direction*.26*fall
        arm_x=-direction*.15*fall
        arm_y=.099*fall
        arm_x_other=direction*.054*fall
        arm_y_other=.137*fall
        fabric=-direction*.078*fall
    # Independent arms, grounded boots, and secondary cloth follow-through.
    body_y = root_y+crouch-rise
    offsets = [
        (root_x+tilt,body_y+crouch*.22),
        (root_x+tilt*.63,body_y),
        (root_x+tilt*.16,body_y*.64),
    ]
    for side in (-1,1):
        reach,lift=(arm_x,arm_y) if side==lead else (arm_x_other,arm_y_other)
        step=side*stride
        step_lift=-max(0,side*strut)*(.112 if action=='run' else .080) if action in ('run','walk','fly') else 0
        offsets.extend([
            (root_x+tilt*.58+reach*.22,body_y+lift*.22),
            (root_x+tilt*.43+reach*.57,body_y+lift*.61),
            (root_x+tilt*.30+reach,body_y+lift),
            (root_x*.46+step*.64,body_y*.42+step_lift*.74),
            (step,step_lift+rise*-.63+fall*.015),
            (root_x*.72+tilt*.26+fabric,body_y*.52+lift*.14),
        ])
    rotation = (support_turn, lead_turn) if lead>0 else (lead_turn, support_turn)
    if shape=='slime':
        flatten = .09*(impulse(q,0,.22,1) if action in ('attack','block','hit') else .5+.5*wave)
        offsets = [(dx*.56+x*flatten,dy*.65+(.92-y)*flatten)
                   for (dx,dy),(x,y) in zip(offsets,[(0,.23),(0,.44),(0,.65)]+[
                       (side*(.45+i*.08), .43+i*.10) for side in (-1,1) for i in range(6)])]
        rotation = (0,0)
    elif shape in ('bat','dragon','bird','moth'):
        flight = .15*wave if action in ('idle','walk','run','fly') else -.18*impulse(q,.04,.39,.92)
        for first in (3,9):
            for idx,force in zip((first,first+1,first+2,first+5),(.22,.64,1,.68)):
                dx,dy=offsets[idx]
                offsets[idx]=(dx,dy+flight*force)
    return np.array(offsets,dtype=np.float32)*BODY, rotation


def safe_sprite_gain(rgba, dx, dy):
    # Measure both triangles of each visible 3-pixel cell, as the rasterizer does.
    # A displacement gradient norm below one prevents inverted triangles.
    opacity=rgba[::3,::3,3]>10
    visible=opacity[1:,1:]|opacity[:-1,1:]|opacity[1:,:-1]|opacity[:-1,:-1]
    if not np.any(visible):
        return 1
    ux=np.diff(dx[::3,::3],axis=1)/3
    uy=np.diff(dy[::3,::3],axis=1)/3
    vx=np.diff(dx[::3,::3],axis=0)/3
    vy=np.diff(dy[::3,::3],axis=0)/3
    def norm(a,b,c,d):
        a,b,c,d=(v[visible] for v in (a,b,c,d))
        e=a*a+b*b+c*c+d*d
        det=a*d-b*c
        return float(np.sqrt((e+np.sqrt(np.maximum(0,e*e-4*det*det)))*.5).max())
    length=max(norm(ux[:-1],vx[:,:-1],uy[:-1],vy[:,:-1]),
               norm(ux[1:],vx[:,1:],uy[1:],vy[:,1:]))
    return min(1,.51/max(.01,length))


def wing_motion(hero, action, q):
    if hero not in {'veira','aurielle','vespera'}:
        return None
    if action=='ult':
        fold=impulse(q,0,.41,.64)
        spread=impulse(q,.41,.65,1)
        echo=impulse(q,.57,.81,1)
        return .32*fold-.54*spread+.17*echo, -.36*fold+.54*spread-.23*echo
    if action in ('attack','block','hit'):
        left=impulse(q,.05,.43,.94)
        right=impulse(q,.09,.54,.99)
        return .19*left,-.21*right
    return .16*(math.sin(q*math.tau)-0),-.18*(math.sin(q*math.tau-.55)+math.sin(.55))


def render(rgba, weights, offsets, pivots, masks, rotations, fall, direction, safe=False, soles=None, prop=None, wings=None, cloth=None):
    dx=np.einsum('i,ijk->jk',offsets[:,0],weights,optimize=False)
    dy=np.einsum('i,ijk->jk',offsets[:,1],weights,optimize=False)
    for (px,py),mask,angle in zip(pivots,masks,rotations):
        if abs(angle)<.01:
            continue
        c,s=math.cos(angle)-1,math.sin(angle)
        ax,ay=X-px,Y-py
        dx += (c*ax-s*ay)*mask
        dy += (s*ax+c*ay)*mask
    if wings:
        for side,angle in zip((-1,1),wings):
            x=WIDTH*.5+side*BODY*.085
            y=FOOT-BODY*.62
            ax,ay=X-x,Y-y
            outer=np.clip((side*ax-BODY*.015)/(BODY*.16),0,1)
            mask=outer*np.exp(-((ay+BODY*.015)/(BODY*.20))**4)
            c,s=math.cos(angle)-1,math.sin(angle)
            dx += (c*ax-s*ay)*mask
            dy += (s*ax+c*ay)*mask
    if cloth is not None:
        dx += cloth[0]
        dy += cloth[1]
    if safe:
        gain=safe_sprite_gain(rgba,dx,dy)
        dx*=gain;dy*=gain
    if soles is not None:
        # Lower boot pixels follow one ankle as a unit through contact.
        left, right = soles
        strength = np.clip((Y - (FOOT - .086 * BODY)) / (.059 * BODY), 0, 1)
        dx = dx * (1 - strength*(left+right)) + strength * (left * offsets[7, 0] + right * offsets[13, 0])
        dy = dy * (1 - strength*(left+right)) + strength * (left * offsets[7, 1] + right * offsets[13, 1])
    tx,ty=X+dx,Y+dy
    if fall:
        # The stagger turns into a grounded diagonal collapse.
        angle=-direction*.48*fall
        c,s=math.cos(angle),math.sin(angle)
        ax=tx-WIDTH*.5; ay=ty-FOOT
        tx=WIDTH*.5+ax*c-ay*s+direction*fall*BODY*.11
        ty=FOOT+ax*s+ay*c
    image=np.zeros_like(rgba)
    RASTERIZE(rgba,tx,ty,image,WIDTH,HEIGHT)
    image[:,:,:3]*=255/np.maximum(image[:,:,3:4],1)
    image[[0,-1],:]=0;image[:,[0,-1]]=0
    result = Image.fromarray(np.clip(np.rint(image),0,255).astype(np.uint8))
    if prop:
        weapon, joint, opacity = prop
        sx,sy=joint
        ix,iy=round(sx),round(sy)
        angle=rotations[1 if direction>0 else 0]*.88
        c,s=math.cos(angle),math.sin(angle)
        nx,ny=sx+dx[iy,ix],sy+dy[iy,ix]
        blade=weapon.transform((WIDTH,HEIGHT),Image.Transform.AFFINE,
                              (c,s,sx-c*nx-s*ny,-s,c,sy+s*nx-c*ny),Image.Resampling.BICUBIC)
        if opacity<1:
            blade.putalpha(blade.getchannel('A').point(lambda alpha:round(alpha*opacity)))
        result.alpha_composite(blade)
    return result


def build(job):
    global WIDTH, HEIGHT, BODY, FOOT, Y, X
    path,hero,view,style,shape,selected=job
    WIDTH, HEIGHT, BODY, FOOT=HERO_SIZE if shape=='hero' else CREATURE_SIZE
    Y, X=np.mgrid[:HEIGHT, :WIDTH].astype(np.float32)
    direction=-1 if view=='left' or view.startswith('front') and hero in FRONT_LEFT or view.startswith('back') and hero in BACK_LEFT else 1
    rgba,weights,gait_weights,pivots,masks,far_leg=setup(path,hero,view,direction)
    for group,actions in GROUPS.items():
        if group not in selected: continue
        atlas=Image.new('RGBA',(COLS*WIDTH,len(actions)*3*HEIGHT))
        for row,action in enumerate(actions):
            for i in range(FRAMES):
                q=i/(FRAMES-1 if action in ('attack','ult','die') else FRAMES)
                offsets,rotations=pose(action,q,style,direction,shape,hero)
                locomotion=action in ('walk','run')
                frame=render(rgba,gait_weights if locomotion else weights,offsets,pivots,masks,rotations,ease(q) if action=='die' else 0,direction,shape=='hero' and action in ('idle','attack','ult'),wings=wing_motion(hero,action,q))
                if locomotion and far_leg:
                    rear=7 if direction>0 else 13
                    dx,dy=offsets[rear]
                    # The angle pivots above the knee; the landing follows the opposite foot phase.
                    angle=math.degrees(math.atan2(dx,BODY*.33))
                    foot=far_leg.rotate(angle,Image.Resampling.BICUBIC,
                                        center=(WIDTH*.5,FOOT-BODY*.26),translate=(-3*direction,float(dy)))
                    foot.alpha_composite(frame)
                    frame=foot
                atlas.paste(frame,(i%COLS*WIDTH,(row*3+i//COLS)*HEIGHT))
        atlas.save(OUTPUT/f'{hero}-{view}-{group}.webp',quality=82,method=3,alpha_quality=78)


def silas_blade(rgba,view):
    bounds=(.278,.692,.012,.986),(.261,.691,.009,.986),(.685,.687,.990,.987),(.745,.690,.987,.989),(.541,.703,.987,.984)
    spec=dict(zip(('front','front-alt','back','back-alt','right'),bounds))
    ys,xs=np.nonzero(rgba[:,:,3]>18)
    left,top=xs.min(),ys.min()
    width,height=xs.max()+1-left,ys.max()+1-top
    if view=='left':
        right_path=SOURCES/'silas-right.webp'
        right,*_=setup(right_path,'silas','right',1)
        _,blade,(px,py)=silas_blade(right,'right')
        sx,sy=left+.47*width,top+.71*height
        mirrored=blade.transform((WIDTH,HEIGHT),Image.Transform.AFFINE,
                                 (-1,0,px+sx,0,1,py-sy),Image.Resampling.BICUBIC)
        return rgba,mirrored,(sx,sy)
    hx,hy,tx,ty=spec[view]
    sx,sy=left+hx*width,top+hy*height
    vx,vy=(tx-hx)*width,(ty-hy)*height
    length=math.hypot(vx,vy)
    ux,uy=vx/length,vy/length
    along=(X-sx)*ux+(Y-sy)*uy
    across=np.abs((Y-sy)*ux-(X-sx)*uy)
    spread=BODY*np.interp(along/length,[0,.17,.37,.69,1],[.028,.052,.075,.059,.013]).astype(np.float32)
    mask=np.clip((spread-across+1.5)/2.5,0,1)
    mask*=np.clip((along-BODY*.01)/(BODY*.021),0,1)
    mask=mask.astype(np.float32)
    source=rgba.copy()
    source[:,:,:3]*=255/np.maximum(source[:,:,3:4],1)
    return rgba*(1-mask[:,:,None]),layer_with_mask(source,mask),(sx,sy)


def silas_rig(rgba, view, wrist, original):
    """Cut and bind the visible joints in the authored Silas views."""
    ys, xs = np.nonzero(original[:, :, 3] > 18)
    x, y = xs.min(), ys.min()
    width, height = xs.max()-x, ys.max()-y

    def point(u, v):
        return (x+width*u, y+height*v)

    def poly(points):
        image = Image.new('L', (WIDTH, HEIGHT))
        ImageDraw.Draw(image).polygon([point(*p) for p in points], fill=255)
        return np.asarray(image, dtype=np.float32)/255

    source=rgba.copy()
    source[:, :, :3]*=255/np.maximum(source[:, :, 3:4],1)
    if view=='right':
        shoulder,elbow=point(.495,.498),point(.535,.616)
        arm=poly([(.43,.463),(.57,.467),(.669,.531),(.641,.623),(.666,.701),
                  (.614,.733),(.496,.728),(.421,.680),(.402,.600),(.383,.515)])
        neck=point(.59,.423)
        head=poly([(0,0),(1,0),(1,.407),(.72,.436),(.43,.421),(.27,.387),(0,.400)])
        tail=poly([(.435,.441),(.458,.486),(.348,.556),(.260,.678),(.245,.757),
                   (.095,.748),(.059,.674),(.072,.561),(.231,.488)])
        support=np.zeros_like(arm)
        support_shoulder=shoulder
    elif view=='back':
        shoulder,elbow=point(.535,.496),point(.601,.602)
        arm=poly([(.482,.473),(.559,.452),(.616,.520),(.652,.603),(.713,.657),
                  (.71,.710),(.639,.731),(.594,.686),(.556,.623),(.510,.562)])
        support=poly([(.318,.490),(.374,.513),(.355,.566),(.336,.614),(.303,.649),
                      (.258,.635),(.251,.595),(.274,.548)])
        support_shoulder=point(.342,.512)
        neck=point(.413,.418)
        head=poly([(0,0),(1,0),(1,.39),(.60,.403),(.50,.423),(.30,.423),(0,.389)])
        tail=poly([(.329,.410),(.418,.493),(.31,.569),(.204,.606),(.197,.752),
                   (.094,.743),(.034,.682),(.004,.636),(0,.551),(.128,.497)])
    else:
        shoulder,elbow=point(.627,.535),point(.685,.616)
        arm=poly([(.603,.491),(.678,.508),(.737,.574),(.746,.633),(.795,.700),
                  (.766,.735),(.690,.718),(.643,.646),(.602,.576),(.578,.510)])
        support=poly([(.353,.506),(.411,.520),(.391,.586),(.369,.650),(.337,.714),
                      (.272,.718),(.245,.668),(.268,.590),(.301,.550)])
        support_shoulder=point(.365,.53)
        neck=point(.502,.421)
        head=poly([(0,0),(1,0),(1,.39),(.72,.405),(.64,.423),(.32,.423),(0,.399)])
        tail=poly([(.427,.446),(.480,.489),(.397,.544),(.268,.594),(.242,.690),
                   (.179,.751),(.101,.747),(.084,.684),(.012,.638),(0,.533),(.130,.477)])
    split=np.clip((Y-elbow[1]+1.25)/2.5,0,1)
    used=np.clip(head+tail+arm+support,0,1)
    pieces={
        'head':layer_with_mask(source,head),
        'tail':layer_with_mask(source,tail),
        'upper':layer_with_mask(source,arm*(1-split)),
        'fore':layer_with_mask(source,arm*split),
        'support':layer_with_mask(source,support),
    }
    body=rgba*(1-used[:,:,None])
    legs=[]
    leg_centers={'right':(.534,.534),'back':(.319,.530),'back-alt':(.366,.637)}
    for index,u in enumerate(leg_centers[view]):
        hip=point(u,.738 if view=='right' else .777)
        knee=point(u+.008,.846 if view=='right' else .866)
        foot=point(u+.028,.945 if view=='right' else .949)
        span=.156 if view=='right' else .108
        mask=poly([(u-span,.756),(u+span,.756),(u+span+.035,1),(u-span,1)])
        if view=='right':
            mask=poly([(.450,.744),(.608,.739),(.715,.809),(.804,.961),
                       (.798,1),(.395,1),(.423,.924),(.452,.831)])
        remainder=np.clip(mask-used,0,1)
        bend=np.clip((Y-knee[1]+1.3)/2.6,0,1)
        shade=.76 if index==0 and view=='right' else 1
        boot=np.clip((Y-foot[1]+1.2)/2.4,0,1)
        legs.append((
            [layer_with_mask(source,remainder*(1-bend),shade),
             layer_with_mask(source,remainder*bend*(1-boot),shade),
             layer_with_mask(source,remainder*boot,shade)],
            (hip,knee,foot),
        ))
        body*=1-remainder[:,:,None]
    body[:, :, :3]*=255/np.maximum(body[:, :, 3:4],1)
    pieces['torso']=Image.fromarray(np.uint8(np.clip(body,0,255)))
    return pieces,legs,neck,shoulder,elbow,support_shoulder,wrist


def draw_silas_rig(rig, blade, neutral, q, release, shift, crouch, toe):
    if q==0 or q==1:
        return neutral
    pieces,legs,neck,shoulder,elbow,support_shoulder,wrist=rig
    frame=Image.new('RGBA',(WIDTH,HEIGHT))
    load=impulse(q,.0,release*.55,release)
    cut=impulse(q,release*.55,release,1)
    lag=impulse(q,release*.75,min(.87,release+.19),1)
    hip=legs[-1][1][0]
    crouch*=.63
    root=(hip[0]+BODY*(shift+.021*cut),hip[1]+BODY*crouch)
    lean=-.115*load+.165*cut

    def turn(point,origin,target,angle):
        dx,dy=point[0]-origin[0],point[1]-origin[1]
        c,s=math.cos(angle),math.sin(angle)
        return (target[0]+c*dx-s*dy,target[1]+s*dx+c*dy)

    def paint(piece,pivot,target,angle):
        frame.alpha_composite(piece.rotate(-math.degrees(angle),Image.Resampling.BICUBIC,
                              center=pivot,translate=(target[0]-pivot[0],target[1]-pivot[1])))

    for i,(layers,points) in enumerate(legs):
        step,lift=(toe if i==1 else (0,0))
        origin,knee,ankle=points
        leg_root=(origin[0]+root[0]-hip[0],origin[1]+root[1]-hip[1])
        shoe=(ankle[0]+step*BODY*.74,ankle[1]+lift*BODY*.76)
        thigh,shin=math.dist(origin,knee),math.dist(knee,ankle)
        dx,dy=shoe[0]-leg_root[0],shoe[1]-leg_root[1]
        distance=max(1,math.hypot(dx,dy))
        reach=min(distance,thigh+shin)
        ux,uy=dx/distance,dy/distance
        along=(thigh*thigh-shin*shin+reach*reach)/(2*reach)
        bend=math.sqrt(max(0,thigh*thigh-along*along))
        joint=(leg_root[0]+ux*along+uy*bend,leg_root[1]+uy*along-ux*bend)
        frame.alpha_composite(segment(layers[0],origin,knee,leg_root,joint))
        frame.alpha_composite(segment(layers[1],knee,ankle,joint,shoe))
        paint(layers[2],ankle,shoe,0)
    collar=turn(neck,hip,root,lean)
    paint(pieces['tail'],neck,collar,lean+.19*load-.44*lag)
    paint(pieces['torso'],hip,root,lean)
    support=turn(support_shoulder,hip,root,lean)
    paint(pieces['support'],support_shoulder,support,lean-.32*cut+.17*load)
    upper=lean+.81*load-1.03*cut
    fore=upper+.45*load-.46*cut+.23*lag
    socket=turn(shoulder,hip,root,lean)
    new_elbow=turn(elbow,shoulder,socket,upper)
    new_wrist=turn(wrist,elbow,new_elbow,fore)
    paint(pieces['upper'],shoulder,socket,upper)
    paint(pieces['fore'],elbow,new_elbow,fore)
    paint(blade,wrist,new_wrist,fore+.23*load-.24*cut)
    paint(pieces['head'],neck,collar,lean*.38-.12*lag)
    return frame


def cut_action_rig(rgba, hero, view, direction, style):
    """Derive independent layers and pivots from the painted silhouette."""
    alpha=rgba[:,:,3]
    rows,cols=np.nonzero(alpha>45)
    y0,y1=rows.min(),rows.max()
    height=y1-y0+1
    neck_y=y0+height*(HEAD.get(hero,.27)+.15)
    waist_y=y0+height*HIPS.get(hero,.69)

    def row_center(y):
        coords=cols[abs(rows-y)<height*.029]
        return float(np.median(coords)) if len(coords) else WIDTH*.5

    neck_x=row_center(neck_y)
    waist_x=row_center(waist_y)
    source=rgba.copy()
    source[:,:,:3]*=255/np.maximum(source[:,:,3:4],1)
    assigned=np.zeros(alpha.shape,dtype=bool)
    parts=[]

    def take(region,pivot,channel,angle_gain):
        region=region&~assigned
        assigned[:] |= region
        seam=Image.fromarray(np.uint8(region)*255).filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.GaussianBlur(1))
        layer=layer_with_mask(source,np.asarray(seam,dtype=np.float32)/255)
        if layer.getbbox():
            parts.append((layer,pivot,channel,angle_gain))

    shoulder_y=neck_y+height*.055
    if style in ('war','tank','arch'):
        weapon_side=1 if hero=='bastion' and view.startswith('back') else direction
        arm=9 if weapon_side>0 else 3
        wrist_y=shoulder_y+height*.16
        wrist_x=neck_x+weapon_side*height*.135
        extension=weapon_side*(X-wrist_x)
        # Keep long blades and barrels on their wrist side across the leg cut.
        equipment=(Y>=wrist_y-height*.025)&(extension>np.maximum(height*.018,(Y-wrist_y)*.25))
        take(equipment,(wrist_x,wrist_y),arm+2,.48)

    for side in (-1,1):
        arm=3 if side<0 else 9
        ankle_x=row_center(y1-height*.04)+side*height*.075
        leg=(Y>=waist_y+height*.15)&(side*(X-waist_x)>0)
        boot_y=y1-height*.082
        knee_y=y1-height*.18
        take(leg&(Y>=boot_y),(ankle_x,boot_y),arm+4,0)
        take(leg&(Y>=knee_y),(ankle_x,knee_y),arm+3,.11)
        take(leg,(waist_x,waist_y),arm+3,.065)
    for side in (-1,1):
        arm=3 if side<0 else 9
        # Reserve the distal edges for the weapon and loose clothing.
        outer=side*(X-neck_x)
        limb=(Y>shoulder_y-height*.017)&(Y<waist_y+height*.16)&(outer>height*.12)
        wrist_y=shoulder_y+height*.16
        elbow=(neck_x+side*height*.135,shoulder_y+height*.10)
        take(limb&(Y>=wrist_y),(elbow[0],wrist_y),arm+2,.48)
        take(limb&(Y>=elbow[1]),elbow,arm+1,.39)
        take(limb,(neck_x+side*height*.09,shoulder_y),arm,.26)
    take(Y<neck_y,(neck_x,neck_y),0,.14)
    for side,channel in [(-1,8),(1,14)]:
        cloth=(side*(X-waist_x)>height*.19)&(Y>=neck_y)
        take(cloth,(waist_x,waist_y),channel,.19)
    take(~assigned,(waist_x,waist_y),1,.11)
    return parts


def draw_cut_action(parts,neutral,q,release,offsets,rotations,direction,underpaint):
    if q==0 or q==1:
        return neutral
    frame=Image.new('RGBA',(WIDTH,HEIGHT))
    wind=impulse(q,0,release*.55,release)
    contact=impulse(q,release*.55,release,1)
    tilt=direction*(-.42*wind+.63*contact)
    for layer,pivot,channel,gain in parts:
        dx,dy=offsets[channel]
        if channel not in (7,13):
            dx,dy=np.asarray([dx,dy])*.49+offsets[1]*.51
        # Use the existing per-hero wrist cues while keeping each cutout rigid.
        angle=rotations[0 if channel<9 else 1]*gain*.65 if channel in (3,4,5,9,10,11) else tilt*gain
        if channel in (8,14):
            angle+=direction*.13*impulse(q,release*.80,min(.90,release+.20),1)
        scale=1 if channel in (7,13) else .62
        frame.alpha_composite(layer.rotate(-math.degrees(angle),Image.Resampling.BICUBIC,
                              center=pivot,translate=(float(dx)*scale,float(dy)*scale)))
    # Fill only the interior exposed at overlaps. The visible outline is
    # produced by the parts, so an old limb cannot ghost around a new pose.
    coverage=np.asarray(frame.getchannel('A'),dtype=np.float32)/255
    mask=np.asarray(underpaint.getchannel('A').filter(ImageFilter.MinFilter(9)),dtype=np.float32)/255
    fill=layer_with_mask(np.asarray(underpaint,dtype=np.float32),mask*(coverage<.91))
    return Image.alpha_composite(fill,frame)


def build_actions(job):
    path,hero,view,style,shape=job
    front_left=hero in FRONT_LEFT or hero=='silas'
    back_left=hero in BACK_LEFT or hero=='volta' and view=='back-alt'
    direction=-1 if view=='left' or view.startswith('front') and front_left or view.startswith('back') and back_left else 1
    rgba,weights,_,pivots,masks,_=setup(path,hero,view,direction)
    neutral = render(rgba,weights,np.zeros((15,2),np.float32),pivots,masks,(0,0),0,direction)
    rig_view=hero=='silas' and view in ('right','back','back-alt')
    original=rgba
    if rig_view:
        rgba,weapon,wrist=silas_blade(rgba,view)
        rig=silas_rig(rgba,view,wrist,original)
    else:
        parts=cut_action_rig(original,hero,view,direction,style)
    atlas=Image.new('RGBA',(COLS*WIDTH,6*HEIGHT))
    for row,action in enumerate(('attack','ult')):
        for i in range(FRAMES):
            phase = i / (FRAMES - 1)
            offsets,rotations=pose(action,phase,style,direction,shape,hero)
            shift,crouch,toe=attack_stance(hero,action,phase,view,direction)
            weight_transfer(offsets,direction,shift,crouch,toe)
            release=MOTIONS[hero][row+1][1]
            if rig_view:
                frame=draw_silas_rig(rig,weapon,neutral,phase,release,shift,crouch,toe)
            else:
                underpaint=render(original,weights,offsets*.61,pivots,masks,
                                  tuple(angle*.41 for angle in rotations),0,direction,True)
                frame=draw_cut_action(parts,neutral,phase,release,offsets,rotations,direction,underpaint)
            atlas.paste(frame,(i%COLS*WIDTH,(row*3+i//COLS)*HEIGHT))
    atlas.save(ACTION_OUTPUT/f'{hero}-{view}.webp',quality=83,method=3,alpha_quality=85)


def build_showcase(job):
    path,hero,_,style,shape=job
    direction=-1 if hero in FRONT_LEFT else 1
    rgba,weights,_,pivots,masks,_=setup(path,hero,'front',direction)
    # The pose swings the props above the hips and leaves the boots in place.
    upper=np.clip((FOOT-.15*BODY-Y)/(.25*BODY),0,1)
    masks=[mask*upper for mask in masks]
    w,h=SHOWCASE_SIZE
    atlas=Image.new('RGBA',(6*w,4*h))
    for i in range(FRAMES):
        offsets,rotations=pose('idle',i/FRAMES,style,direction,shape,hero)
        frame=render(rgba,weights,offsets,pivots,masks,rotations,0,direction,True,wings=wing_motion(hero,'idle',i/FRAMES))
        atlas.paste(frame.resize((w,h),Image.Resampling.LANCZOS),(i%6*w,i//6*h))
    atlas.save(SHOWCASE_OUTPUT/f'{hero}.webp',quality=81,method=4,alpha_quality=86)


def build_companion(pet):
    global WIDTH, HEIGHT, BODY, FOOT, Y, X
    WIDTH, HEIGHT, BODY, FOOT = CREATURE_SIZE
    Y, X = np.mgrid[:HEIGHT, :WIDTH].astype(np.float32)
    art = Image.open(ROOT/'art'/f'sprite_{pet}.webp').convert('RGBA')
    art = art.crop(art.getchannel('A').getbbox())
    art.thumbnail((128, BODY), Image.Resampling.LANCZOS)
    x, y = (WIDTH-art.width)//2, FOOT-art.height
    canvas = Image.new('RGBA', (WIDTH, HEIGHT))
    canvas.paste(art, (x,y))
    rgba = np.asarray(canvas,dtype=np.float32)
    rgba[:,:,:3] *= rgba[:,:,3:4] / 255
    data = COMPANIONS[pet]
    release = data['cast'][1]
    airborne = data['hover'][0] > 0
    ground = np.clip((FOOT - Y) / (BODY * .16), 0, 1)
    paw_position = {'shadowfox':(.39,.93), 'scorp':(.77,.89), 'golem':(.32,.95)}.get(pet)
    if paw_position:
        px,py=paw_position
        paw=np.exp(-((X-x-px*art.width)/(.105*art.width))**2-
                   ((Y-y-py*art.height)/(.10*art.height))**2)
    phase_grids = []
    for cx,cy,jx,jy,rx,ry,angle,beats,delay,wind,fire in data['parts']:
        ax=np.asarray(X-(x+jx*art.width),dtype=np.float32)
        ay=np.asarray(Y-(y+jy*art.height),dtype=np.float32)
        radius=((X-x-cx*art.width)/(rx*art.width))**2+((Y-y-cy*art.height)/(ry*art.height))**2
        mask = np.exp(-radius*.88)
        if not airborne:
            mask *= ground
        phase_grids.append((ax*mask,ay*mask,angle,beats,delay,wind,fire))
    atlas=Image.new('RGBA',(COLS*WIDTH,6*HEIGHT))
    for row in (0,1):
        for i in range(FRAMES):
            q=i/(FRAMES-row)
            wave = math.sin(q*math.tau)
            ready = impulse(q,0,release*.69,release) if row else 0
            action = impulse(q,release*.65,release,1) if row else 0
            after = impulse(q,release,min(.87,release+.18),1) if row else 0
            lean = (.014*wave if not row else -.025*ready+.046*action-.012*after)
            spread = ((.045 if pet=='slimeking' else .014) * wave if not row
                      else -(.10 if pet=='slimeking' else .024)*ready+.032*action)
            belly = (FOOT-Y)/BODY
            dx=(X-WIDTH*.5)*spread+belly*BODY*lean
            dy=(.020*wave if not row else .075*ready-.042*action+.018*after)*BODY*belly
            for ax,ay,angle,beats,delay,wind,fire in phase_grids:
                if row:
                    lag=delay*.12
                    trailing=impulse(q,release+lag,min(.94,release+.21+lag),1)
                    turn=wind*ready+fire*action-.31*fire*trailing
                else:
                    turn=angle*(math.sin((q*beats-delay)*math.tau)-math.sin(-delay*math.tau))
                c,s=math.cos(turn)-1,math.sin(turn)
                dx+=c*ax-s*ay
                dy+=s*ax+c*ay
            if not airborne:
                dx*=ground;dy*=ground
            if paw_position:
                lift=impulse(q,.14,.31,.49) if not row else impulse(q,.12,release*.72,release)
                dy-=BODY*.038*paw*lift
                dx+=(px-.5)*BODY*.077*paw*lift
            gain=safe_sprite_gain(rgba,dx,dy)
            frame=np.zeros_like(rgba)
            RASTERIZE(rgba,X+gain*dx,Y+gain*dy,frame,WIDTH,HEIGHT)
            frame[:,:,:3]*=255/np.maximum(frame[:,:,3:4],1)
            frame[[0,-1],:]=0;frame[:,[0,-1]]=0
            atlas.paste(Image.fromarray(np.clip(np.rint(frame),0,255).astype(np.uint8)),
                        (i%COLS*WIDTH,(row*3+i//COLS)*HEIGHT))
    atlas.save(COMPANION_OUTPUT/f'{pet}.webp',quality=86,method=4,alpha_quality=92)


def build_stride(job):
    path,hero,view,style,_=job
    direction=-1 if view=='left' or view.startswith('front') and hero in FRONT_LEFT or view.startswith('back') and hero in BACK_LEFT else 1
    rgba,weights,_,pivots,masks,_=setup(path,hero,view,direction)
    profile=view in ('left','right') and hero!='vespera'
    if profile:
        upper, near, far, *points=side_legs(rgba,hero,direction)
    atlas=Image.new('RGBA',(COLS*WIDTH,6*HEIGHT))
    for row,running in enumerate((False,True)):
        for i in range(FRAMES):
            q=i/FRAMES
            action='run' if running else 'walk'
            offsets,turns=pose(action,q,style,direction,'hero')
            gait=MOTIONS[hero][0][6]
            loose=MOTIONS[hero][0][5]
            delayed=math.sin(2*math.pi*(q-.16))
            for j in (3,9):
                offsets[j:j+3]*=gait
                offsets[j+5,0]+=delayed*loose*BODY*.35*direction
                offsets[j+5,1]+=delayed*loose*BODY*.14
            contact=[footfall((q+j*.5)%1,running) for j in (0,1)]
            # Speed comes from the feet. The head settles over the planted hip,
            # and loose hair/clothes follow the shoulders with a slight delay.
            bounce=(.020 if running else .013)*math.cos(4*math.pi*q)*BODY*gait
            body_shift=BODY*(.032 if running else .019)+bounce
            offsets[:3,1]=body_shift*np.array([.70,.90,1])
            if profile:
                offsets[:,1]*=.66
                for j in (7,13):offsets[j]=[0,0]
                frame=Image.new('RGBA',(WIDTH,HEIGHT))
                posed_leg(frame,far,points,*contact[1],body_shift,direction,True)
                frame.alpha_composite(render(upper,weights,offsets,pivots,masks,turns,0,direction,wings=wing_motion(hero,action,q)))
                posed_leg(frame,near,points,*contact[0],body_shift,direction)
            else:
                # In the diagonal views the source has two visible boots.
                for j,(step,lift) in enumerate(contact):
                    base=3+6*j
                    depth=-1 if view.startswith('back') else 1
                    offsets[base+3]=[step*BODY*direction*.34, (lift*.47+depth*step*.14)*BODY]
                    offsets[base+4]=[step*BODY*direction*.52,(lift+depth*step*.22)*BODY]
                frame=render(rgba,weights,offsets,pivots,masks,turns,0,direction,wings=wing_motion(hero,action,q))
            atlas.paste(frame,(i%COLS*WIDTH,(row*3+i//COLS)*HEIGHT))
    atlas.save(STRIDE_OUTPUT/f'{hero}-{view}.webp',quality=83,method=3,alpha_quality=88)


def bake_turns(jobs):
    views=('front','front-alt','back','back-alt','left','right')
    for hero,shape in sorted({(hero,shape) for _,hero,_,_,shape in jobs}):
        width,height,*_=HERO_SIZE if shape=='hero' else CREATURE_SIZE
        active=views if shape=='hero' else ('front',)
        sheet=Image.new('RGBA',(width//2*len(active),height//2))
        for i,view in enumerate(active):
            with Image.open(OUTPUT/f'{hero}-{view}-rest.webp') as rest:
                first=rest.crop((0,0,width,height)).resize((width//2,height//2),Image.Resampling.LANCZOS)
                sheet.paste(first,(i*width//2,0))
        sheet.save(OUTPUT/f'{hero}-turn.webp',quality=88,method=3)


def main():
    global SOURCES, OUTPUT, STRIDE_OUTPUT, ACTION_OUTPUT, SHOWCASE_OUTPUT
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--hero',action='append',help='Only build the named hero (repeatable)')
    parser.add_argument('--creatures-only',action='store_true')
    parser.add_argument('--heroes-only',action='store_true',help='Rebuild only playable heroes')
    parser.add_argument('--turns-only',action='store_true',help='Build the compact turn previews from rest frames')
    parser.add_argument('--showcase',action='store_true',help='Build the 24-frame collection and profile miniature loops')
    parser.add_argument('--actions',action='store_true',help='Bake the individual attacks and skills for heroes')
    parser.add_argument('--companions',action='store_true',help='Bake unique companion idle and skill clips')
    parser.add_argument('--stride',action='store_true',help='Build the articulated walking and running loops')
    parser.add_argument('--group',action='append',choices=GROUPS,help='Only rebake this clip group')
    parser.add_argument('--jobs',type=int,default=4)
    parser.add_argument('--duo-components',type=Path,help='Build the sisters separately in a component directory')
    parser.add_argument('--view',help='Only rebake one direction')
    args=parser.parse_args()
    if args.duo_components:
        SOURCES = args.duo_components / 'miniatures'
        OUTPUT = args.duo_components / 'combat'
        STRIDE_OUTPUT = args.duo_components / 'stride'
        ACTION_OUTPUT = args.duo_components / 'actions'
        SHOWCASE_OUTPUT = args.duo_components / 'showcase'
        args.hero=['aurielle','vespera']
    elif args.hero and 'aurielle' in args.hero:
        parser.error('Use build-eclipse-frames.py to rebuild the sisters as a pair')
    hero_only=sum((args.showcase,args.stride,args.actions,args.companions))
    if hero_only>1 or hero_only and (args.creatures_only or args.turns_only or args.group):
        parser.error('Choose one hero-only build. Use --hero to filter it.')
    if args.heroes_only and args.creatures_only:parser.error('Choose heroes or creatures')
    game=(ROOT/'game.js').read_text()
    classes=dict(re.findall(r"\{id:'([a-z]+)',name:'[^']+',rar:'[^']+',el:'[^']+',cls:'([^']+)'",game))
    classes.update(aurielle='tank',vespera='war')
    jobs=[]
    if not args.creatures_only:
        for path in sorted(SOURCES.glob('*.webp')):
            hero,view=path.stem.split('-',1)
            if hero=='aurielle' and not args.duo_components:
                continue
            if args.view and view!=args.view:
                continue
            if not args.hero or hero in args.hero:
                jobs.append((path,hero,view,classes[hero],'hero'))
    if not args.hero and not args.heroes_only:
        mobs = {'bat':'war','golem':'tank','ghost':'mage','slime':'tank','bot':'arch'}
        for mon,style in mobs.items():
            jobs.append((ROOT/'art'/f'enemy_{mon}.webp',f'mob-{mon}','front',style,mon))
        companions = dict(re.findall(r"\{id:'([a-z]+)',name:'[^']+',rar:'[^']+',shape:'([^']+)'",game))
        for pet,shape in companions.items():
            jobs.append((ROOT/'art'/f'sprite_{pet}.webp',f'companion-{pet}','front','sup',shape))
    assert jobs, 'No matching miniature files'
    OUTPUT.mkdir(exist_ok=True)
    if args.turns_only:
        bake_turns(jobs)
        return
    if args.showcase:
        jobs=[job for job in jobs if job[2]=='front' and job[4]=='hero']
        SHOWCASE_OUTPUT.mkdir(exist_ok=True)
    if args.actions:
        jobs=[job for job in jobs if job[4]=='hero']
        ACTION_OUTPUT.mkdir(exist_ok=True)
    if args.stride:
        jobs=[job for job in jobs if job[4]=='hero']
        STRIDE_OUTPUT.mkdir(exist_ok=True)
    if args.companions:
        COMPANION_OUTPUT.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        library=Path(tmp)/'rasterizer.so'
        subprocess.run(['c++','-O3','-std=c++17','-shared','-fPIC',
                        str(Path(__file__).with_name('skin-rasterizer.cpp')),
                        '-o',str(library)],check=True)
        with ProcessPoolExecutor(args.jobs,initializer=load_rasterizer,initargs=(library,)) as pool:
            if args.companions:
                list(pool.map(build_companion,COMPANIONS))
                print(f'{len(COMPANIONS)} companion clips baked')
                return
            if args.actions:
                for i,_ in enumerate(pool.map(build_actions,jobs),1):
                    if i==len(jobs) or i%12==0: print(f'{i}/{len(jobs)} hero actions baked',flush=True)
                return
            if args.stride:
                for i,_ in enumerate(pool.map(build_stride,jobs),1):
                    if i==len(jobs) or i%12==0: print(f'{i}/{len(jobs)} hero strides baked',flush=True)
                return
            if args.showcase:
                list(pool.map(build_showcase,jobs))
                print(f'{len(jobs)} hero showcases baked')
                return
            for i,_ in enumerate(pool.map(build,((*job,tuple(args.group or GROUPS)) for job in jobs)),1):
                if i==len(jobs) or i%6==0:
                    print(f'{i}/{len(jobs)} directions baked',flush=True)
    if not args.view and (not args.group or 'rest' in args.group):
        bake_turns(jobs)



if __name__=='__main__':
    main()
