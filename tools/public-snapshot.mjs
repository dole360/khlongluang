// LP360 FAST V3: build-time sanitization. Never spread an API response.
export function sanitize(home, ui) {
  const str=(v,n=500)=>typeof v==='string'?v.trim().slice(0,n):'';
  const url=v=>{
    const s=str(v,2048);
    try {
      const u=new URL(s);
      if (!/^https?:$/.test(u.protocol)||u.username||u.password||/[<>"'\\]/.test(s)) return '';
      if ([...u.searchParams.keys()].some(k=>/token|secret|password|credential|auth|email|student|session|signature|api.?key/i.test(k))) return '';
      return u.href;
    } catch { return ''; }
  };
  const arr=(v,n=40)=>Array.isArray(v)?v.slice(0,n):[];
  const obj=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};
  const im=obj(home.images),nav=obj(im.mainNavMenus||im.navMenus),boss=obj(home.boss);
  const menus=arr(im.settingMenus||im.menus).map(x=>({title:str(x?.title),subtitle:str(x?.subtitle),icon:url(x?.icon)})).filter(x=>x.title||x.subtitle||x.icon);
  const links=v=>arr(v,80).map(x=>({name:str(Array.isArray(x)?x[0]:x?.name||x?.title),url:url(Array.isArray(x)?x[1]:x?.url||x?.href)})).filter(x=>x.name&&x.url);
  const out={
    images:{brandIcon:url(im.brandIcon),siteTitle:str(im.siteTitle),heroImage:url(im.heroImage),heroTitle1:str(im.heroTitle1),heroTitle2:str(im.heroTitle2),settingMenus:menus,
      mainNavMenus:{districtTitle:str(nav.districtTitle||nav.subdistrictTitle),libraryTitle:str(nav.libraryTitle),districts:links(nav.districts||nav.subdistricts),libraries:links(nav.libraries)}},
    news:{mode:home.news?.mode==='block'?'block':'none',slides:arr(home.news?.slides,30).map((x,i)=>({newsNo:i+1,title:str(x?.title),image:url(x?.image),detail:str(x?.detail,3200),detailUrl:url(x?.detailUrl),date:str(x?.date,80)})).filter(x=>x.image)},
    boss:{name:str(boss.name),position:str(boss.position),image:url(boss.image)},
    about:{hero:{kicker:str(home.about?.hero?.kicker),title:str(home.about?.hero?.title),description:str(home.about?.hero?.description,1500)}}
  };
  if(ui&&/^Template[1-9]$/.test(ui.template)){
    out.ui={template:ui.template};
    if(Number.isInteger(Number(ui.color?.palette))&&Number(ui.color?.palette)>=1&&Number(ui.color?.palette)<=6)out.ui.color={palette:Number(ui.color.palette)};
    if(ui.hero&&typeof ui.hero==='object'){
      const h=ui.hero,r={configured:h.configured!==false};
      for(const k of ['visible','overlayConfigured'])if(typeof h[k]==='boolean')r[k]=h[k];
      for(const k of ['xPct','yPct','titleSize','kickerSize','descriptionSize','overlayOpacity'])if(h[k]!==''&&h[k]!=null&&Number.isFinite(Number(h[k])))r[k]=Number(h[k]);
      for(const k of ['titleColor','kickerColor','descriptionColor','overlayColor'])if(/^#[0-9a-f]{6}$/i.test(h[k]))r[k]=h[k];
      for(const [k,allowed] of Object.entries({align:['left','center','right'],titleWeight:['normal','bold'],titleStyle:['normal','italic']}))if(allowed.includes(h[k]))r[k]=h[k];
      out.ui.hero=r;
    }
  }
  return out;
}
