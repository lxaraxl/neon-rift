"""Bake transparent Eclipse portrait in-betweens from a four-pose sheet."""
import argparse
from pathlib import Path
import cv2
import numpy as np
from PIL import Image

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('sheet',type=Path,help='Chroma-key 2×2 sheet: neutral, reach, embrace, release')
args=parser.parse_args()
source=Image.open(args.sheet).convert('RGB')
out=Path(__file__).resolve().parents[1]/'art'/'duo'
cell_width,cell_height=source.width//2,source.height//2
width,height=576,384
frames=12
poses=[]
for index in range(4):
    x=index%2*cell_width
    y=index//2*cell_height
    raw=np.array(source.crop((x,y,x+cell_width,y+cell_height))).astype('float32')
    r,g,b=raw.transpose(2,0,1)
    excess=g-np.maximum(r,b)
    green=(g>110)&(excess>22)&(r+b<314)
    alpha=np.where(green,1-np.clip((excess-22)/115,0,1),1)
    raw[:,:,1]=np.where(green,np.minimum(g,np.maximum(r,b)+9),g)
    data=np.dstack((raw,alpha*255))
    data[data[:,:,3]<8]=0
    img=Image.fromarray(data.astype('uint8'),'RGBA').resize((width,height),Image.Resampling.LANCZOS)
    img.save(out/f'embrace-{index}.webp',quality=94,method=4)
    poses.append(np.asarray(img,dtype=np.float32)/255)

gx,gy=np.meshgrid(np.arange(width,dtype=np.float32),np.arange(height,dtype=np.float32))
def flow(a,b):
    def gray(c):
        return np.uint8(np.clip(cv2.cvtColor(c[:,:,:3],cv2.COLOR_RGB2GRAY)*c[:,:,3]*255,0,255))
    return cv2.calcOpticalFlowFarneback(gray(a),gray(b),None,.52,5,31,6,7,1.5,0)
def warp(im,velocity,scale):
    source=im.copy()
    source[:,:,:3]*=source[:,:,3:4]
    return cv2.remap(source,gx-scale*velocity[:,:,0],gy-scale*velocity[:,:,1],cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT)

for a,b in [(0,1),(1,2),(2,3),(3,0)]:
    first,last=poses[a],poses[b]
    f,g=flow(first,last),flow(last,first)
    sheet=Image.new('RGBA',(width*4,height*3))
    for i in range(frames):
        q=i/(frames-1)
        q=q*q*(3-2*q)
        mixed=warp(first,f,q)*(1-q)+warp(last,g,1-q)*q
        mixed[:,:,:3]/=np.maximum(mixed[:,:,3:4],1e-6)
        sprite=Image.fromarray(np.uint8(np.clip(mixed,0,1)*255),'RGBA')
        sheet.paste(sprite,(i%4*width,i//4*height))
    sheet.save(out/f'embrace-{a}-{b}.webp',quality=83,method=4,alpha_quality=90)
