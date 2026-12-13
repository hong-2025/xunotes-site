"use strict";
// 页面数据均来自同目录脚本。个人记录只在当前浏览器读写。
const $ = id => document.getElementById(id);
const one = selector => document.querySelector(selector);
const all = selector => document.querySelectorAll(selector);
const attr = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function icon(name) {
  if (name === 'Gate') return Gate;
  if (name === 'Pagoda') return Pagoda;
  return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>';
}
function decorate(el) {
  el.querySelectorAll('[data-icon]').forEach(i => i.outerHTML = icon(i.dataset.icon));
}
const types = {pin:'MapPin',plane:'Plane',train:'TrainFront',bag:'Backpack',bed:'BedDouble',walk:'Footprints',food:'Utensils',sun:'Sunset',boat:'Ship',bus:'BusFront',ticket:'Ticket',passport:'BookOpen'};
const sections = [
  ['每日行程','Map',''],
  ['交通住宿','TrainFront','已订行程与换乘说明 · 班次、站台及接驳请现场复核'],
  ['行前清单','Backpack','单人轻装 · 先保证防雨、保暖和应急，再考虑增加装备'],
  ['安全应急','ShieldCheck','遇险先停止行进，在安全处说明位置和最近的路标编号']
];
const wxs=['晴好','小雨','恶劣天气'], powers=['充足','一般','疲劳'];
const date=d=>'12月'+(18+d)+'日';
const stamp=t=>new Date(t).toLocaleString('zh-CN',{timeZone:'Asia/Tokyo',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false});
const key=(d,r)=>d+'-'+r.id+(r.fixed?'-'+r.t:'');
const hotelIndex=d=>[0,1,1,2,2][d];
const journeyTitle=(d,rows,active)=>rows.some(x=>x.id==='direct')?'纪伊田边 → 川汤温泉':d===1&&active?'滝尻王子 → 高原 → 牛马童子口 → 川汤':d===2&&rows.some(x=>x.id==='hongu')?'川汤 → 本宫大社 → 大斋原':days[d][2];
const statusText=['已确认','待核实','备选方案'];
const savedKey='xu-notes:kumano:202612:v1';
const data=readData();
function readData(){
  try{return JSON.parse(localStorage.getItem(savedKey)) || {}}
  catch{ $('storage-alert').hidden=false; return {}; }
}
function put(k,value) {
  data[k]=value;
  try {
    localStorage.setItem(savedKey,JSON.stringify(data));
    $('save-state').textContent='已保存至本机';
    $('storage-alert').hidden=true;
  } catch {
    $('save-state').textContent='未保存';
    $('storage-alert').hidden=false;
  }
}
const today=new Date(Date.now()+9*3600000).toISOString().slice(0,10);
let day=today>='2026-12-18'&&today<='2026-12-22'?Number(today.slice(-2))-18:(days[data.day]?data.day:0);
let page=0, quick=false, printMode='', draft, current, popupTimer;
let opened=new Set(),showWeather=false;
const params=d=>data['p'+d]||opt(d);
const verifyKey=(d,r)=>r.id==='hin'&&r.t===709?'verifyReturn':'verify'+key(d,r);
const status=(d,r)=>data[verifyKey(d,r)]??r.status;
const emergency='<div class="actions danger"><a href="tel:119">'+icon('Phone')+'急救消防 119</a><a href="tel:110">报警 110</a><a href="tel:05038162787">中文帮助 050-3816-2787</a></div>';
const action=(id,body,cls='')=>'<button type="button" data-action="'+id+'" class="'+cls+'">'+body+'</button>';
const out=(url,s)=>'<a href="'+attr(url)+'" target="_blank" rel="noopener noreferrer">'+s+'</a>';
const mapLink=place=>out('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(place),icon('MapPin')+'查看地点');
const panel=(title,i,body)=>'<section class="card info"><h2>'+icon(i)+title+'</h2>'+body+'</section>';
function hotel(i){
  const [title,local,dates,tel,body]=hotels[i];
  return '<div class="hotel"><h3>'+title+'</h3><small>'+local+' · '+dates+'</small><p>'+body+'</p><div class="actions"><a href="tel:+81'+tel.slice(1).replaceAll('-','')+'">'+icon('Phone')+tel+'</a>'+mapLink(local)+'</div></div>';
}
function say(msg) {
  $('toast').textContent=msg;
  $('toast').hidden=false;
  clearTimeout(popupTimer);
  popupTimer=setTimeout(()=>$('toast').hidden=true,3800);
}
function pop(title,html){
  $('pop-title').textContent=title;
  $('pop-body').innerHTML=html;
  decorate($('pop-body'));
  if(!$('modal').open) $('modal').showModal();
  $('modal').scrollTop=0;
}
const closePop=()=>$('modal').close();
function checklist(title,items,prefix) {
  const checked=i=>data[prefix+i]??(prefix==='listpre0-'&&i<2);
  const count=items.filter((_,i)=>checked(i)).length;
  return '<section class="card checklist"><div class="row"><h2>'+icon('ClipboardCheck')+title+'</h2><small>'+count+' / '+items.length+'</small></div><progress max="'+items.length+'" value="'+count+'"></progress>'+
    items.map((s,i)=>'<label><input type="checkbox" data-check="'+prefix+i+'" '+(checked(i)?'checked':'')+'><span>'+s+'</span></label>').join('')+'</section>';
}
const fetching=new Set();
function weatherInfo(d) {
  const a=days[d],w=data['weather'+d],c=w?.code;
  const s=w?(c===0?'晴':c<3?'局部晴':c===3?'多云':c<=48?'有雾':c>=95?'雷雨':c>=71&&c<80||c>=85?'降雪':c>=80?'阵雨':'有雨'):a[9];
  const name=s.includes('雷')?'CloudLightning':s.includes('雨')?'CloudRain':s.includes('雪')?'CloudSnow':s==='晴'?'Sun':s.includes('晴')?'CloudSun':'Cloud';
  return {s,name,prob:w?.prob,wet:/雨|雪/.test(s),temp:(w?.lo??a[7])+'–'+(w?.hi??a[8])+'°C',town:w?a[3]:a[6],source:w?'Open-Meteo · '+stamp(w.ts)+' 获取':'12/13 参考预报 · '+a[6]};
}
function weatherBox(){
  const {name,s,temp,wet,source,prob}=weatherInfo(day),a=days[day];
  return '<button class="sky '+(wet?'wet':'')+'" data-action="weather-detail" aria-expanded="'+showWeather+'">'+scene+
    '<div><b>'+icon('MapPin')+a[3]+'</b><h2>'+temp+'</h2><span>'+icon(name)+s+'</span></div>'+icon('ChevronDown')+'</button>'+
    '<div class="weatherMeta"><small>'+source+'</small><button data-action="refresh" aria-label="更新天气" '+(fetching.has(day)?'disabled':'')+'>'+icon('RefreshCw')+'</button></div>'+
    (showWeather?'<div class="weatherMore">'+(prob==null?'':'<p>当日最高降水概率 '+prob+'%</p>')+'<p>'+a[10]+'</p><p>气温随海拔变化。请核对预警，再按实况调整。</p><div class="actions">'+out(links.weather,'气象厅')+out(links.alert,'预警')+out('https://open-meteo.com/','预报来源')+action('edit','调整行程')+'</div></div>':'');
}
function refreshWeatherView(d) {
  if(day!==d)return;
  if($('forecast'))$('forecast').innerHTML=weatherBox();
  if($('quickweather'))$('quickweather').textContent=quickWeather();
}
async function loadWeather(d,manual=false){
  if(fetching.has(d))return;
  if(!navigator.onLine){if(manual)say('离线中，已保留原预报');return}
  if(!manual&&Date.now()-(data['weather'+d]?.ts||0)<1800000)return;
  const [latitude,longitude]=forecasts[d],dateStr='2026-12-'+(18+d);
  const query=new URLSearchParams({latitude,longitude,daily:'temperature_2m_max,temperature_2m_min,weather_code,precipitation_probability_max',timezone:'Asia/Tokyo',start_date:dateStr,end_date:dateStr});
  const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),7000);
  fetching.add(d);refreshWeatherView(d);
  try{
    const res=await fetch('https://api.open-meteo.com/v1/forecast?'+query,{signal:ctrl.signal,cache:'no-store',credentials:'omit'});
    if(!res.ok)throw Error();
    const {daily:f}=await res.json();
    const lo=f.temperature_2m_min[0],hi=f.temperature_2m_max[0],code=f.weather_code[0],prob=f.precipitation_probability_max[0];
    if(f.time[0]!==dateStr||![lo,hi,code].every(Number.isFinite))throw Error();
    put('weather'+d,{lo:Math.round(lo),hi:Math.round(hi),code,prob:Number.isFinite(prob)?prob:null,ts:Date.now()});
    if(manual)say('已更新'+date(d)+'天气');
  }catch{if(manual)say('未获取新预报，保留原数据。请查看气象厅。')}
  finally{clearTimeout(timer);fetching.delete(d);refreshWeatherView(d)}
}
function quickWeather(){
  const w=weatherInfo(day);
  return w.s+' · '+w.temp+'　'+w.source;
}
function item(r,index){
  const k=key(day,r),done=data['done'+k],s=status(day,r),open=opened.has(k);
  const time=day===0&&['pvg','kix'].includes(r.id)?'北京时间':r.end>r.t?fmt(r.end)+(r.fixed?' 到':''):'';
  const hint=(r.id==='kix'?fmt(r.end)+' 日本时间抵达 · ':r.id==='flight'?'北京时间抵达 · ':'')+r.hint+(r.real?' · 已录实到':'');
  const button=action('finish',done?'已完成':'完成','finish');
  return '<div data-index="'+index+'" class="item '+(done?'done':'')+'">'+
    '<button class="itemtop" data-action="expand" aria-expanded="'+open+'"><span class="time">'+fmt(r.t)+'<small>'+time+'</small></span>'+
    '<span class="dot '+r.type+'">'+icon(done?'Check':types[r.type])+'</span>'+
    '<span class="desc"><strong>'+r.name+'<span class="tag s'+s+'">'+statusText[s]+'</span></strong><span>'+hint+'</span></span>'+icon('ChevronDown')+'</button>'+
    (open?'<div class="detail"><p>'+r.detail+'</p><div class="actions">'+(r.place?mapLink(r.place):'')+action('actual',icon('Clock3')+'记录实到')+
      action('verify',s===0?'改为待核实':'确认此项')+action('finish',icon('CheckCircle2')+(done?'撤销完成':'标记完成'))+'</div></div>':'')+
    (quick?button:'')+'</div>';
}
function renderDay(){
  const d=day,p=params(d),a=days[d];
  current=plan(d,p);
  const {rows,warn,active}=current;
  const tabIcons=['PlaneTakeoff','MountainSnow','Gate','Pagoda','TrainFront'];
  one('.dates').innerHTML=days.map((x,i)=>'<button data-day="'+i+'" aria-pressed="'+(d===i)+'">'+icon(tabIcons[i])+'<span><b>12.'+(18+i)+' <em>周'+x[0]+'</em></b><small>'+x[1]+'</small></span></button>').join('');
  const progress=rows.findIndex(r=>r.real);
  const next=rows.find((r,i)=>i>=progress&&!(r.real&&r.arrival)&&!data['done'+key(d,r)]);
  const nextBox=quick?'<div class="next"><b>'+(next?'下一项　'+fmt(next.t)+'　'+next.name:warn.length?'请复核下方提醒':'当日行程已完成')+'</b>'+(next?'<p>'+next.hint+'</p>':'')+'<small id="quickweather">'+quickWeather()+'</small>'+emergency+'</div>':'';
  const notices=warn.length||p.at||p.wx||p.power||active?'<div class="notices"><div><b>'+(p.wx?wxs[p.wx]:'常规方案')+' · 体力'+powers[p.power]+(p.time?' · 实到 '+attr(p.time):'')+(active?' · '+a[4]:'')+'</b>'+action('default','恢复默认')+'</div>'+warn.map(s=>'<p>'+icon('TriangleAlert')+s+'</p>').join('')+'</div>':'';
  const alt='<section class="card alt"><div class="row"><h2>'+icon('Route')+'备选方案</h2></div><div class="option">'+icon(['Sunset','BusFront','Footprints','Gate','TrainFront'][d])+
    '<div><b>'+a[4]+'</b><small>'+a[5]+'</small></div><button class="switch" data-action="alternate" role="switch" aria-label="'+a[4]+'" aria-checked="'+p.alt+'"><i></i></button></div>'+
    (p.alt&&!active?'<small>当前条件不适合，已暂停此方案。</small>':!p.alt&&active?'<small>根据当前情况已自动启用。</small>':'')+'</section>';
  const external=d===0||d===4?out(links.jr,'JR 运行')+out(links.airport,'机场交通'):out(pdf([0,0,1,3][d]),'巴士时刻')+out(links.map,'古道地图');
  $('current').innerHTML=nextBox+'<div class="grid"><section class="card timeline"><div class="heading"><div><div class="dayline"><b>第 '+(d+1)+' 天</b><span>'+date(d)+' · 星期'+a[0]+'</span></div>'+
    '<h2>'+journeyTitle(d,rows,active)+'</h2></div>'+action('edit',icon('SlidersHorizontal')+'调整行程','outline')+'</div>'+notices+
    '<div class="items">'+rows.map(item).join('')+'</div><div class="bottom">'+icon('Clock3')+'日本当地时间，上海除外。交通时刻请现场复核。</div></section><aside>'+
    (quick?'':'<section class="card forecast" id="forecast">'+weatherBox()+'</section>')+alt+
    '<div class="local-tools card">'+action('route',icon('Map')+'线路示意')+action('schedule',icon('BusFront')+'班次速查')+'</div>'+
    checklist('今日执行清单',tasks[d],'list'+d+'-')+
    panel(d===4?'退房与接驳':'今晚住宿','BedDouble',hotel(hotelIndex(d)))+
    panel('现场核实','Info','<p>'+a[10]+'</p><div class="actions">'+external+out(links.alert,'天气警报')+'<button data-go="3">紧急联络</button></div>')+
    panel('当天备注','NotebookPen','<textarea id="notes" aria-label="当天备注" maxlength="600" placeholder="记录站台、改签或补给安排…"></textarea>')+'</aside></div>';
  $('notes').value=data['note'+d]||'';
}
function render(){
  one('.screen').classList.toggle('quick',quick);
  one('nav').innerHTML=sections.map(([s,i],n)=>'<button data-go="'+n+'" aria-pressed="'+(n===page)+'">'+icon(i)+s+'</button>').join('');
  $('quick').innerHTML=quick?icon('X')+'退出速览':icon('Smartphone')+'途中速览';
  $('daily').hidden=page!==0;
  $('reference').hidden=page===0;
  if(page===0){renderDay();loadWeather(day);return}
  one('.pagehead h1').textContent=sections[page][0];
  one('.pagehead p').textContent=sections[page][2];
  ['transport','packing','safety'].forEach((s,i)=>$(s).hidden=page!==i+1);
  if(page===1)renderTicket();
  if(page===2)$('packing').innerHTML=prep.map(([t,items],i)=>checklist(t,items,'listpre'+i+'-')).join('');
}
function renderTicket(){
  const s=data.verifyReturn??1;
  $('verify-return').checked=s===0;
  $('jr-status').className='tag s'+s;
  $('jr-status').textContent=statusText[s];
}
function edit(id){
  const p=params(day);
  draft={...p};
  if(id){draft.at=id;draft.time=p.at===id?p.time:''}
  pop('调整当日行程',$('edit-form').innerHTML);
  $('edit-date').textContent=date(day)+' · 按实际情况重排，保留固定班次。';
  one('.altcheck span').textContent=days[day][4];
  updateDraft(true);
}
function updateDraft(rebuild=false){
  const options=plan(day,{...draft,at:'',time:''}).rows;
  const list=options.concat(current.rows.filter(r=>!options.some(x=>x.id===r.id)));
  if(rebuild){
    for(const [id,k,labels] of [['weather-options','wx',wxs],['power-options','power',powers]]){
      $(id).innerHTML=labels.map((s,i)=>'<button data-set="'+k+'" data-choice="'+i+'" aria-pressed="'+(i===draft[k])+'">'+s+'</button>').join('');
    }
    $('place').replaceChildren(new Option('按计划时间',''));
    list.forEach(r=>$('place').add(new Option(r.name+(r.arrival?' · 到达':' · 开始'),r.id)));
    if(!list.some(r=>r.id===draft.at)){draft.at='';draft.time=''}
    $('place').value=draft.at;
    $('arrival').value=draft.time;
    $('choice').checked=draft.alt;
  }
  const pt=list.find(r=>r.id===draft.at);
  $('time-tip').textContent=(pt?.arrival?'填写此段结束或抵达时间':'填写此项开始时间')+'，上海用北京时间，其余用日本时间。';
  $('edit-error').textContent='';
  const v=plan(day,draft);
  $('preview').innerHTML='<b>调整预览</b>'+v.warn.map(s=>'<p>'+s+'</p>').join('')+v.rows.filter(r=>r.fixed||['stay','back','sun'].includes(r.id)).map(r=>'<div>'+fmt(r.t)+'　'+r.name+'</div>').join('')+'<small>仅调整当日计划，不会代为改签或更改预订。</small>';
}
function savePlan(p) {
  put('p'+day,p);
  closePop();
  opened.clear();
  renderDay();
}
function applyDraft(){
  const v=plan(day,draft);
  let error='';
  if(Boolean(draft.at)!==Boolean(draft.time))error='请同时选择地点和时间，或清空两项。';
  else if(v.warn.some(s=>s.includes('冲突')))error='请检查实到时间。';
  else if(v.warn.some(s=>s.includes('未套用')))error='请更换实到位置或清空记录。';
  if(error){
    if(!$('modal').open||!$('edit-error')){
      const attempt=draft;
      edit();
      draft=attempt;
      updateDraft(true);
    }
    $('edit-error').textContent=error;
    return;
  }
  if(day===2&&draft.alt&&v.active&&!current.active){
    pop('确认步行条件','<p>本宫大社经请川返回松屋约 5–6 公里，需 75–100 分钟。请先现场确认路肩连续、安全，没有结冰，且能在 14:30 前出发。</p><div class="row">'+action('bus','保留巴士')+action('walk','条件满足，启用步行','primary')+'</div>');
  }else savePlan(draft);
}


// 用同一套行程数据生成参考班表，包含可切换路线中的备选车次。
function schedules(d) {
  const groups=new Map();
  function collect(route,table) {
    if(!groups.has(route))groups.set(route,new Map());
    for(const [start,end,name] of table)groups.get(route).set(start,[end,name]);
  }
  for(const config of [{},{wx:2},{power:1},{alt:true},{at:'start',time:'07:00'}]){
    plan(d,config,collect);
  }
  let html='<p>攻略内的首选和备选班次，均为日本时间。出发前核实运行情况。</p>';
  for(const [route,times] of groups) {
    html+='<h3>'+route+'</h3><table class="times"><thead><tr><th>出发</th><th>预计到达</th><th>班次</th></tr></thead><tbody>';
    for(const [s,[e,line]] of [...times].sort(([s],[t])=>s.localeCompare(t))){
      html+='<tr><td>'+s+'</td><td>'+e+'</td><td>'+line+'</td></tr>';
    }
    html+='</tbody></table>';
  }
  pop(date(d)+' · 班次速查',html+'<p>'+backup[d]+'</p>');
}
function routeMap(){
  const list=points[day],lats=list.map(r=>r[1]),lons=list.map(r=>r[2]);
  const south=Math.min(...lats),west=Math.min(...lons);
  const dx=(Math.max(...lons)-west)*0.83,dy=Math.max(...lats)-south;
  const scale=Math.min(278/dx,186/dy);
  const coords=list.map(([,lat,lon])=>[165+((lon-west)*.83-dx/2)*scale,118-((lat-south)-dy/2)*scale]);
  const markers=coords.map(([x,y],i)=>{
    const prior=coords.slice(0,i).findIndex(([a,b])=>Math.hypot(a-x,b-y)<21);
    if(prior>=0)return '';
    const nos=coords.flatMap(([a,b],n)=>Math.hypot(a-x,b-y)<21?[n+1]:[]);
    return '<g transform="translate('+x+' '+y+')"><rect x="'+(nos.length>1?-18:-11)+'" y="-11" width="'+(nos.length>1?36:22)+'" height="22" rx="11" fill="#1d5145"/><text text-anchor="middle" y="4" fill="white" font-size="12">'+nos.join('·')+'</text></g>';
  }).join('');
  const svg='<svg class="diagram" viewBox="0 0 330 236" aria-label="地点顺序示意图"><text x="298" y="23" fill="#53635e" font-size="12">北</text><polyline points="'+coords.map(p=>p.join(',')).join(' ')+'" fill="none" stroke="#b54c31" stroke-width="2.3" stroke-dasharray="5 3"/>'+markers+'</svg>';
  pop(date(day)+' · '+['日本境内铁路','中边路徒步','发心门至本宫','那智山徒步','返程沿海铁路'][day],
    '<p>原计划主要地点示意，北向上。连线只表示顺序，部分坐标为区域参考，不能用于导航或测距。</p>'+svg+
    '<ol class="waypoints">'+list.map(([s])=>'<li>'+s+'</li>').join('')+'</ol><small>行程 GPX · 部分坐标 © '+out('https://www.openstreetmap.org/copyright','OpenStreetMap 贡献者')+'</small><div class="actions">'+out(links.map,'官方徒步地图（需联网）')+'</div>');
}
function printDialog(){
  const options=[['day',date(day)+' · '+days[day][1]],['pre','出发前检查清单'],['all','全套清单 · 行前和五天行程']];
  pop('打印清单','<p>使用当前调整后的时间和勾选状态，可在打印窗口另存为 PDF，供途中离线查看。</p>'+
    options.map(([v,t])=>action('print-'+v,icon('Printer')+t+icon('ChevronRight'),'printchoice')).join(''));
}
function makePaper() {
  const mode=printMode||(page===2?'pre':'day');
  let html='';
  if(mode!=='day'){
    html='<article><h1>熊野古道 · 出发前检查清单</h1><p>2026.12.18–22　单人轻装 · 经济实用 · 休息优先</p>';
    prep.forEach(([title,items],j)=>{
      html+='<div><h3>'+title+'</h3>'+items.map((s,i)=>'<div>'+((data['listpre'+j+'-'+i]??(j===0&&i<2))?'☑':'☐')+'　'+s+'</div>').join('')+'</div>';
    });
    html+='<p>紧急联系人 __________________　保险电话 __________________</p></article>';
  }
  days.forEach((a,d)=>{
    if(mode!=='all'&&(mode!=='day'||day!==d))return;
    const {rows,warn,active}=plan(d,params(d)),w=weatherInfo(d),h=hotels[hotelIndex(d)];
    html+='<article><h1>'+date(d)+' 周'+a[0]+'　'+a[1]+' · 每日执行清单</h1><b>'+journeyTitle(d,rows,active)+'</b><p>'+w.town+' '+w.temp+' '+w.s+'（'+w.source+'）　日本时间，上海除外。时刻以现场为准。</p>';
    html+=warn.map(s=>'<p><b>'+s+'</b></p>').join('')+'<table><tbody>';
    html+=rows.map(r=>'<tr><td>'+(data['done'+key(d,r)]?'☑':'☐')+' '+fmt(r.t)+(r.end>r.t?'–'+fmt(r.end):'')+'</td><td><b>'+r.name+'</b>　'+r.hint+'</td><td>'+statusText[status(d,r)]+'</td></tr>').join('')+'</tbody></table>';
    html+='<h3>当日核对</h3>'+tasks[d].map((s,i)=>'<div>'+(data['list'+d+'-'+i]?'☑':'☐')+'　'+s+'</div>').join('');
    html+='<p><b>备用安排　</b>'+backup[d]+'</p><p>'+h[1]+'　'+h[3]+'　|　急救 119　报警 110　中文帮助 050-3816-2787</p><p>'+attr(data['note'+d]||'备注 _________________________________________________________________')+'</p></article>';
  });
  one('.paper').innerHTML=html;
}
function visit(n,fast=false) {
  page=n;quick=fast;opened.clear();render();window.scrollTo(0,0);
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b){
    if(e.target===$('modal'))closePop();
    const a=e.target.closest('a');
    if(a&&!navigator.onLine&&(a.id==='home'||a.target==='_blank')){
      e.preventDefault();
      if($('modal').open)pop('当前离线','<p>外部资料需要联网，行程与班次速查仍可使用。</p>');
      else say('当前离线，请使用攻略内的线路示意和班次速查。');
    }
    return;
  }
  const v=b.dataset;
  if(v.go!==undefined)return visit(Number(v.go));
  if(v.day!==undefined){
    day=Number(v.day);put('day',day);opened.clear();showWeather=false;render();return;
  }
  if(v.set){draft[v.set]=Number(v.choice);updateDraft(true);return}
  if(v.schedule!==undefined)return schedules(+v.schedule);
  const r=current.rows[Number(b.closest('[data-index]')?.dataset.index)];
  const k=r&&key(day,r);
  switch(v.action){
    case 'close':closePop();break;
    case 'quick':visit(0,!quick);break;
    case 'print':printDialog();break;
    case 'print-day':case 'print-all':case 'print-pre':
      closePop();printMode=v.action.slice(6);makePaper();window.print();break;
    case 'expand':
      if(opened.has(k))opened.delete(k);else opened.add(k);
      renderDay();break;
    case 'finish':put('done'+k,!data['done'+k]);renderDay();break;
    case 'verify':put(verifyKey(day,r),status(day,r)===0?1:0);renderDay();break;
    case 'edit':edit();break;
    case 'actual':edit(r.id);break;
    case 'apply':applyDraft();break;
    case 'reset-draft':draft=opt(day);updateDraft(true);break;
    case 'walk':savePlan(draft);break;
    case 'bus':savePlan({...draft,alt:false});break;
    case 'default':savePlan(opt(day));break;
    case 'alternate':draft={...params(day),alt:!params(day).alt};applyDraft();break;
    case 'refresh':loadWeather(day,true);break;
    case 'weather-detail':showWeather=!showWeather;refreshWeatherView(day);break;
    case 'route':routeMap();break;
    case 'schedule':schedules(day);break;
  }
});
document.addEventListener('input',e=>{
  if(e.target.id==='notes')put('note'+day,e.target.value);
  if(e.target.id==='arrival'){draft.time=e.target.value;updateDraft()}
});
document.addEventListener('change',e=>{
  const el=e.target;
  if(el.dataset.check){
    put(el.dataset.check,el.checked);
    const card=el.closest('.checklist'),n=card.querySelectorAll('input:checked').length;
    const bar=card.querySelector('progress');bar.value=n;
    card.querySelector('small').textContent=n+' / '+bar.max;
  }
  if(el.id==='verify-return'){put('verifyReturn',el.checked?0:1);renderTicket()}
  if(el.id==='place'){
    draft.at=el.value;
    if(!el.value){draft.time='';$('arrival').value=''}
    updateDraft();
  }
  if(el.id==='choice'){draft.alt=el.checked;updateDraft(true)}
});
window.addEventListener('beforeprint',makePaper);
window.addEventListener('afterprint',()=>{printMode='';one('.paper').replaceChildren()});
window.addEventListener('online',()=>loadWeather(day));
decorate(document);
all('[data-emergency]').forEach(el=>el.innerHTML=emergency);
all('[data-out]').forEach(el=>el.outerHTML=out(links[el.dataset.out],el.textContent));
$('hotels').innerHTML=hotels.map((_,i)=>hotel(i)).join('');
$('schedules').innerHTML='<div class="actions">'+[1,2,3].map(d=>'<button data-schedule="'+d+'">'+date(d)+' 班次速查</button>').join('')+'</div>'+
  ['19 日　纪伊田边、滝尻、近露与川汤','20 日　发心门王子方向','20 日　本宫、川汤与汤之峰','21 日　本宫、新宫与那智山','21 日　大门坂、瀑布与纪伊胜浦'].map((s,i)=>'<p>'+out(pdf(i),s+' · 时刻表')+'</p>').join('');
render();
