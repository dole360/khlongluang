/* LP360 FAST V4 - verified current data, no unverified public snapshot.
 * This is deliberately limited to index.html. Other pages keep their existing behavior.
 */
(function(){
  'use strict';
  var root=document.documentElement;
  var cfg=window.APP_CONFIG||{};
  var api=String(cfg.API_URL||cfg.EXEC_URL||'');
  var key=String(cfg.CACHE_PREFIX||'')+'FAST_V4_VERIFIED:'+encodeURIComponent(api);
  var modeKey=key+':legacyUntil';
  var ready=new Set(), failed=false, complete=false, gateTimer;
  var debug={mode:'loading',revision:'',notModified:false};
  function dom(fn){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fn,{once:true});else fn();}
  function storageGet(k){try{return sessionStorage.getItem(k);}catch(_){return null;}}
  function storageSet(k,v){try{sessionStorage.setItem(k,v);}catch(_){}}
  function invalidate(){try{sessionStorage.removeItem(key);}catch(_){}}
  function validHome(h){return !!(h&&h.images&&h.about&&h.news&&h.boss);}
  function validUi(u){return !!(u&&/^Template[1-9]$/.test(String(u.template))&&u.hero&&u.color&&Number.isInteger(Number(u.color.palette))&&Number(u.color.palette)>=1&&Number(u.color.palette)<=6);}
  function cached(){try{var v=JSON.parse(storageGet(key)||'null');return v&&/^[a-f0-9]{64}$/.test(v.revision)&&validHome(v.home)&&validUi(v.ui)?v:null;}catch(_){return null;}}
  function handleStatus(){
    if(failed||complete)return;
    if(ready.has('template')&&ready.has('palette')){
      root.classList.remove('lp360-v4-ui-pending');
    }
    if(['template','palette','heroStyle','images','text','heroImage','logo'].every(x=>ready.has(x))){
      complete=true;clearTimeout(gateTimer);
      // Two frames: CSS, theme JS and text/image styles are committed before exposing them.
      var finish=function(){root.classList.remove('lp360-v4-ui-pending','lp360-v4-top-pending');};
      if(typeof requestAnimationFrame==='function')requestAnimationFrame(()=>requestAnimationFrame(finish));else setTimeout(finish,0);
    }
  }
  function mark(name){if(!failed){ready.add(name);handleStatus();}}
  function fail(message){
    if(complete||failed)return;
    failed=true;clearTimeout(gateTimer);
    debug.error=String(message||'โหลดข้อมูลล่าสุดไม่สำเร็จ');
    dom(function(){
      var status=document.getElementById('lp360V4Status'),retry=document.getElementById('lp360V4Retry');
      if(status)status.textContent='ไม่สามารถยืนยันข้อมูลล่าสุดได้ กรุณาลองใหม่';
      if(retry){retry.hidden=false;retry.addEventListener('click',function(){invalidate();location.reload();},{once:true});}
    });
    console.warn('LP360 FAST V4:',debug.error);
  }
  function getJson(mode,params,timeout){
    if(!api)return Promise.reject(Error('MAIN_EXEC_URL is empty'));
    var url=new URL(api);url.searchParams.set('mode',mode);
    Object.entries(params||{}).forEach(([k,v])=>url.searchParams.set(k,String(v)));
    var controller=typeof AbortController!=='undefined'?new AbortController():null;
    var timer;
    return Promise.race([
      fetch(url.toString(),{method:'GET',credentials:'omit',cache:'no-store',signal:controller?controller.signal:undefined})
       .then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.json();}),
      new Promise((_,reject)=>{timer=setTimeout(()=>{if(controller)controller.abort();reject(Error(mode+' timeout'));},timeout||20000);})
    ]).finally(()=>clearTimeout(timer));
  }
  function data(r){if(!r||r.success!==true||!r.data)throw Error('Invalid public data');return r.data;}
  async function legacy(){
    debug.mode='legacy-fresh';
    var [home,ui]=await Promise.all([
      getJson('homefast',{fresh:1,_ts:Date.now()},22000).then(data),
      getJson('uicritical',{fresh:1,_ts:Date.now()},22000).then(data)
    ]);
    if(!ui.template&&ui.templateSetting)ui.template=ui.templateSetting.template;
    if(!ui.hero&&ui.heroContent)ui.hero=ui.heroContent;
    if(!ui.color){ui.color=await getJson('templatecolorsetting',{template:ui.template,_ts:Date.now()},12000).then(data);}
    if(!validHome(home)||!validUi(ui))throw Error('Legacy API incomplete');
    return {home,ui};
  }
  async function startup(){
    // Never render a previously saved payload unless current backend revision confirms it.
    var saved=cached();
    if(Number(storageGet(modeKey)||0)>Date.now())return legacy();
    try{
      var p={_ts:Date.now()};
      if(saved)p.revision=saved.revision;
      var r=data(await getJson('homev4',p,21000));
      if(!/^[a-f0-9]{64}$/.test(String(r.revision||'')))throw Error('FAST V4 endpoint unavailable');
      if(r.notModified===true){
        if(!saved||saved.revision!==r.revision){
          r=data(await getJson('homev4',{_ts:Date.now()},21000));
        }else{
          debug.mode='verified-cache';debug.revision=r.revision;debug.notModified=true;
          return saved;
        }
      }
      if(!validHome(r.home)||!validUi(r.ui))throw Error('FAST V4 response incomplete');
      var v={revision:r.revision,home:r.home,ui:r.ui};
      // Public homepage only, already returned by homefast. Nothing is published to GitHub.
      storageSet(key,JSON.stringify(v));
      debug.mode='verified-live';debug.revision=v.revision;
      return v;
    }catch(err){
      console.warn('FAST V4 combined API fallback:',err.message||err);
      // Remember legacy deployment for this tab, but re-probe after 5 minutes.
      storageSet(modeKey,String(Date.now()+300000));
      return legacy();
    }
  }
  function fastImage(value,width){
    var url=String(value||'').trim();
    var m=url.match(/lh3\.googleusercontent\.com\/d\/([-\w]{25,})/i);
    if(!m&&/drive\.google\.com/i.test(url))m=url.match(/[-\w]{25,}/);
    return m?'https://lh3.googleusercontent.com/d/'+m[1]+'=w'+width:url;
  }
  function checkLogo(home){
    var url=fastImage(home.images.brandIcon,320);
    if(!url){mark('logo');return;}
    var img=new Image();
    var done=function(){mark('logo');};
    img.onload=done;img.onerror=done;img.decoding='async';img.src=url;
  }
  root.classList.add('lp360-v4-ui-pending','lp360-v4-top-pending');
  window.LP360_PUBLIC_HOME=undefined; // V3 snapshot intentionally disabled.
  var packet=startup();
  // Both promises share the same request (legacy uses parallel reads).
  var homePromise=packet.then(v=>{checkLogo(v.home);return {success:true,data:v.home};});
  var uiPromise=packet.then(v=>({success:true,data:v.ui}));
  homePromise.catch(e=>fail(e.message));
  uiPromise.catch(e=>fail(e.message));
  gateTimer=setTimeout(()=>fail('initial data timeout'),65000);
  window.LP360_V4={homePromise:homePromise,uiPromise:uiPromise,mark:mark,fail:fail,invalidate:invalidate,debug:debug};
  window.__SITE_HOMEFAST_PREFETCH=homePromise;
})();
