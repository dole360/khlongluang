import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import {sanitize} from './public-snapshot.mjs';
const root=process.cwd(), check=process.argv.includes('--check');
const source=await fs.readFile(path.join(root,'sites-config.js'),'utf8');
const window={};
vm.runInNewContext(source,{window,document:{currentScript:{src:'https://example.invalid/sites-config.js'},head:{querySelector:()=>null,appendChild:()=>{}},createElement:()=>({setAttribute(){}})},location:{pathname:'/'},URL},{timeout:1000});
const sites=window.LP360_SITES_CONFIG;
if(!sites?.district)throw Error('Invalid sites-config.js');
async function json(api,mode) {
  const u=new URL(api);u.searchParams.set('mode',mode);
  const response=await fetch(u,{signal:AbortSignal.timeout(35000),redirect:'follow',headers:{Accept:'application/json'}});
  if(!response.ok)throw Error('HTTP '+response.status);
  const body=await response.text();
  if(body.length>4000000)throw Error('Response too large');
  const data=JSON.parse(body);
  if(data.success!==true||!data.data||typeof data.data!=='object')throw Error('API unavailable');
  return data.data;
}
const marker=/<script type="application\/json" id="lp360-public-home">[\s\S]*?<\/script>/;
const validApi=/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/;
async function build(key,site) {
  const file=path.join(root,key==='district'?'index.html':key+'/index.html');
  const api=site.MAIN_EXEC_URL;
  if(!/^[a-z0-9_-]+$/.test(key)||!validApi.test(api||'')) {console.log('[skip]',key,'no valid /exec');return;}
  let html;try{html=await fs.readFile(file,'utf8')}catch{console.log('[skip]',key,'no index');return;}
  if(!marker.test(html)) {console.log('[skip]',key,'no snapshot marker');return;}
  if(check){console.log('[check]',key,'OK');return;}
  // Reset any prior embedded snapshot: failed requests never retain unverified content.
  const cleared=html.replace(marker,'<script type="application/json" id="lp360-public-home">null</script>');
  try{
    let home,ui;
    try{
      const fast=await json(api,'publichomesnapshot');
      if(!fast.images||!fast.news||!fast.boss)throw Error('Unsupported snapshot endpoint');
      home=fast;ui=fast.ui;
    }catch{
      // Compatible with FAST V1/V2. Strict allowlist below strips everything else.
      home=await json(api,'homefast');
      try{ui=await json(api,'uicritical')}catch{ui=null;}
    }
    if(!home.images||!home.news||!home.boss)throw Error('Invalid public home schema');
    const data=sanitize(home,ui);
    const literal=JSON.stringify({version:3,siteKey:key,api,generatedAt:Date.now(),data}).replace(/</g,'\\u003c').replace(/>/g,'\\u003e').replace(/&/g,'\\u0026');
    if(Buffer.byteLength(literal)>220000)throw Error('Snapshot exceeds size budget');
    await fs.writeFile(file,cleared.replace(marker,()=>'<script type="application/json" id="lp360-public-home">'+literal+'</script>'));
    console.log('[snapshot]',key,Buffer.byteLength(literal),'bytes');
  }catch{await fs.writeFile(file,cleared);console.warn('[live fallback]',key,'public API unavailable or invalid');}
}
const list=Object.entries(sites);
let next=0;
await Promise.all(Array.from({length:3},async()=>{while(next<list.length){const [key,site]=list[next++];await build(key,site);}}));
