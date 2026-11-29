const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const {readFileSync}=require('node:fs');
const {join}=require('node:path');
const {test}=require('node:test');
const vm=require('node:vm');

const read=file=>readFileSync(join(__dirname,'..',file));

test('public entry points declare CSP before loading same-site scripts',()=>{
  for(const name of ['index.html','album.html','admin.html']){
    const html=read(name).toString('utf8');
    const meta=html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/);
    assert(meta);
    assert(meta.index<html.indexOf('<script'));
    const policy=Object.fromEntries(meta[1].split('; ').map(statement=>{
      const [directive,...source]=statement.split(' ');
      return [directive,source];
    }));
    assert.deepEqual(policy['script-src'],["'self'"]);
    assert.deepEqual(policy['script-src-attr'],["'none'"]);
    assert.deepEqual(policy['object-src'],["'none'"]);
    assert.deepEqual(policy['base-uri'],["'none'"]);
    assert.match(html,/<meta name="referrer" content="no-referrer">/);
    assert(!/<script\s*>/.test(html),name);
  }
});

test('cloud login uses the validated local SDK and only public credentials',()=>{
  const content=read('accounts.js').toString('utf8');
  const checksum='sha384-'+createHash('sha384').update(read('third-party/supabase-2.89.0.js')).digest('base64');
  assert(content.includes(checksum));
  const config=(url,publishableKey)=>vm.runInNewContext(content+'\nNeonAccounts.configured',{
    window:{NEON_AUTH:{url,publishableKey},addEventListener(){}},URL,TextEncoder,atob,
  });
  const project='https://my-project.supabase.co';
  assert.equal(config(project,'sb_publishable_test'),true);
  assert.equal(config(project,'sb_secret_test'),false);
  assert.equal(config(project,'bad-token'),false);
  assert.equal(config('http://my-project.supabase.co','sb_publishable_test'),false);
  assert.equal(config('https://example.com','sb_publishable_test'),false);
  const jwt=role=>['eyJhbGciOiJIUzI1NiJ9',Buffer.from(JSON.stringify({role})).toString('base64url'),'test'].join('.');
  assert.equal(config(project,jwt('anon')),true);
  assert.equal(config(project,jwt('service_role')),false);
});

test('Pages exclusions keep development and backend files out of the compiled site',()=>{
  const config=read('_config.yml').toString('utf8');
  for(const excluded of ['AGENTS.md','README.md','scripts','supabase','video_input'])
    assert(config.split('\n').some(line=>line.trim()==='- '+excluded),excluded);
});
