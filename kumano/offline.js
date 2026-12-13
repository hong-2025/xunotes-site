"use strict";
(() => {
  let registration, installRequest, result={}, checking=false, activating=false;
  const label=one('#offline span');
  const capable=location.protocol!=='file:' && window.isSecureContext && 'serviceWorker' in navigator;
  function hasAll(){return result.stored>0&&result.total===result.stored&&navigator.serviceWorker?.controller}
  function updateStatus(){
    let text=hasAll()?(navigator.onLine?'离线已就绪':'离线可用'):'离线未就绪';
    if(!capable)text='离线使用说明';
    else if(registration?.waiting)text='有新版本';
    else if(checking)text='检查离线包…';
    label.textContent=text;
    $('offline').classList.toggle('ready',!!hasAll());
    one('#offline svg').outerHTML=icon(hasAll()?'CircleCheck':navigator.onLine?'Download':'WifiOff');
    if($('modal').open && $('offline-details'))renderInfo();
  }
  function renderInfo(){
    const tip=capable?'请联网打开本页，等到“离线已就绪”后，再开飞行模式重开测试。':'请通过 HTTPS 或电脑本机 localhost 打开，直接双击文件只能预览。';
    const state=hasAll()?'五天行程、图片、线路示意、攻略内班次、清单和应急资料已保存到这台设备。':tip;
    let html='<div id="offline-details"><div class="summary"><b>'+label.textContent+'</b><p>'+state+'</p>'+
      (result.total?'<small>核心文件 '+result.stored+' / '+result.total+'　版本 '+result.version+'</small>':'')+'</div>'+
      '<p>天气离线时显示上次获取的预报或原参考预报。Google 地图、外部 PDF 和交通动态需要联网。请另存官方步道图。</p>'+
      '<h3>添加到主屏幕</h3><p>iPhone 可在 Safari 分享菜单选择“添加到主屏幕”。安卓可在浏览器菜单选择“安装应用”或“添加到主屏幕”。添加后先联网从图标打开一次。</p>'+
      '<h3>仅本机保存</h3><p>行程调整、勾选、备注留在当前浏览器或主屏幕应用中，不会同步到原 Sites。清除网站数据可能删除记录。建议将全套清单另存为 PDF。</p>'+
      '<div class="actions">'+action('print','打印清单');
    if(installRequest)html+=action('install','安装到主屏幕');
    if(registration?.waiting)html+=action('update','应用新版本');
    else if(capable&&!checking)html+=action('check-offline',hasAll()?'检查更新':'重试离线准备');
    html+='</div></div>';
    pop('离线使用',html);
  }
  function message(worker,cmd) {
    return new Promise((resolve,reject)=>{
      const channel=new MessageChannel();
      const timer=setTimeout(()=>reject(Error('timeout')),15000);
      channel.port1.onmessage=e=>{
        clearTimeout(timer);
        channel.port1.close();
        if(e.data.failed)reject(Error('failed'));else resolve(e.data);
      };
      worker.postMessage(cmd,[channel.port2]);
    });
  }
  async function inspect(repair=false){
    const worker=registration?.active;
    if(!worker)return;
    result=await message(worker,'status');
    if(repair&&!hasAll()&&navigator.onLine)result=await message(worker,'repair');
    updateStatus();
  }
  async function prepare(manual=false){
    if(checking||!capable)return;
    checking=true;updateStatus();
    try{
      const prior=await navigator.serviceWorker.getRegistration('./');
      const sameScope=prior?.scope===new URL('./',location.href).href;
      if(sameScope&&prior.active)registration=prior;
      if(!registration||navigator.onLine){
        registration=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'});
      }
      const watch=()=>{
        const pending=registration.installing;
        if(!pending)return;
        pending.addEventListener('statechange',()=>{
          if(pending.state==='installed'||pending.state==='activated')updateStatus();
          if(pending.state==='redundant'&&!registration.active){checking=false;updateStatus()}
        });
      };
      registration.onupdatefound=watch;watch();
      if(manual&&navigator.onLine)await registration.update();
      if(!registration.active){
        await Promise.race([navigator.serviceWorker.ready,new Promise((_,reject)=>setTimeout(()=>reject(Error('install')),22000))]);
      }
      await inspect(manual);
    }catch{
      if(manual)result={};
      try{await inspect()}catch{result={}}
    }finally{checking=false;updateStatus()}
  }
  window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installRequest=e;updateStatus()});
  window.addEventListener('appinstalled',()=>{installRequest=null;updateStatus()});
  window.addEventListener('online',()=>prepare());
  window.addEventListener('offline',updateStatus);
  document.addEventListener('visibilitychange',()=>{
    if(!document.hidden)inspect().catch(updateStatus);
  });
  document.addEventListener('click',async e=>{
    switch(e.target.closest('button')?.dataset.action){
      case 'offline':renderInfo();inspect().catch(updateStatus);break;
      case 'check-offline':prepare(true);break;
      case 'install':
        if(installRequest){
          await installRequest.prompt();installRequest=null;updateStatus();
        }
        break;
      case 'update':
        if(registration?.waiting){activating=true;registration.waiting.postMessage('activate')}
        break;
    }
  });
  if(capable){
    navigator.serviceWorker.addEventListener('controllerchange',()=>{
      if(activating)location.reload();
      else inspect().catch(updateStatus);
    });
    prepare();
  }else updateStatus();
})();
