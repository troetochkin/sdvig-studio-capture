/* Screen capture shared by the reader, online editor, and standalone HTML.
   Files stay on the device; selection is always a browser-controlled prompt. */
const css = `#sdvig-capture-toggle{width:36px;min-width:36px;height:36px;min-height:36px;border-radius:10px;padding:0;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;background:transparent;color:inherit;border:0;flex:none}#sdvig-capture-toggle:hover{background:#8882}#sdvig-capture-toggle[data-recording=true]{color:#e73119}#sdvig-capture-toggle svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}#sdvig-capture-panel{position:fixed;top:max(86px,env(safe-area-inset-top));right:clamp(12px,2.2vw,38px);z-index:2147483000;width:min(315px,calc(100vw - 24px));box-sizing:border-box;padding:16px;border:1px solid #fff3;border-radius:20px;background:#17171af5;box-shadow:0 12px 40px #0005;backdrop-filter:blur(20px);color:#fff;font:14px Onest,Arial,sans-serif;display:grid;gap:12px;max-height:calc(100dvh - 100px);overflow:auto}#sdvig-capture-panel[hidden]{display:none!important}#sdvig-capture-panel .sc-head,#sdvig-capture-panel .sc-row{display:flex;align-items:center;justify-content:space-between;gap:8px}#sdvig-capture-panel h2{font-size:20px;font-weight:500;line-height:1.1;margin:0}#sdvig-capture-panel button{cursor:pointer;border:0;color:inherit;font:inherit;background:#fff2;min-height:36px;border-radius:11px;padding:8px 10px}#sdvig-capture-panel button:hover{background:#fff3}#sdvig-capture-panel .sc-row button{flex:1}#sdvig-capture-panel #sc-record{background:#e73119;color:white}#sdvig-capture-panel label{display:flex;align-items:center;gap:8px;font-size:13px}#sdvig-capture-panel input[type=checkbox]{accent-color:#e73119;width:15px;height:15px}#sdvig-capture-panel p{font-size:12px;line-height:1.45;color:#fff9;margin:0}#sdvig-capture-panel #sc-status{color:#fff;font-variant-numeric:tabular-nums}body.sdvig-capture-clean #hud,body.sdvig-capture-clean #restore,body.sdvig-capture-clean #direct,body.sdvig-capture-clean #vignette,body.sdvig-capture-clean #stopmini,body.sdvig-capture-clean #freeze,body.sdvig-capture-clean #notice,body.sdvig-capture-clean #sdvig-capture-panel,body.sdvig-capture-clean [data-capture-reopen]{visibility:hidden!important;opacity:0!important;pointer-events:none!important}@media(max-width:860px){#sdvig-capture-panel{top:128px;max-height:calc(100dvh - 140px)}}`;
const wait = (ms) => new Promise(resolve => setTimeout(resolve,ms));
const closeStream = stream => stream?.getTracks().forEach(track=>track.stop());
export const captureKey = event => !event.repeat && event.altKey && event.shiftKey && !event.ctrlKey && !event.metaKey && (event.code==='KeyR'||event.code==='KeyS') ? event.code : null;
export function mountCapture({mount,onClean=()=>{},mode='reader'}={}) {
  if (!mount || document.getElementById('sdvig-capture-toggle')) return null;
  const style=document.createElement('style'); style.textContent=css; document.head.append(style);
  const button=document.createElement('button'); button.id='sdvig-capture-toggle'; button.className=mode==='reader'?'ico':''; button.type='button';
  button.setAttribute('aria-label','Съёмка экрана'); button.setAttribute('aria-expanded','false');
  button.title='Съёмка экрана · Alt+Shift+R / S';
  button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="12" cy="12" r="3"/><path d="M7 5l1-2h8l1 2"/></svg>';
  mount.append(button);
  const panel=document.createElement('section'); panel.id='sdvig-capture-panel'; panel.hidden=true; panel.setAttribute('aria-label','Запись и скриншоты');
  panel.innerHTML='<div class="sc-head"><h2>Съёмка экрана</h2><button type="button" id="sc-close" aria-label="Закрыть">×</button></div><div class="sc-row"><button type="button" id="sc-png">PNG</button><button type="button" id="sc-record">● Запись</button></div><label><input id="sc-clean" type="checkbox" checked> Только книга, без меню</label><label><input id="sc-audio" type="checkbox"> Звук вкладки (если доступен)</label><p>Выберите вкладку с книгой в окне доступа браузера. Alt+Shift+S — скриншот; Alt+Shift+R — начать или остановить запись. Файлы сохраняются локально.</p><p id="sc-status" role="status" aria-live="polite">Готово к съёмке</p>';
  document.body.append(panel);
  const el=id=>panel.querySelector('#'+id), cleanOpt=el('sc-clean'), audioOpt=el('sc-audio'), rec=el('sc-record'), png=el('sc-png');
  const status=message=>{el('sc-status').textContent=message};
  let stream=null,recorder=null,timer=null,busy=false,cleaning=false,disposed=false;
  const show=open=>{if(disposed)return;panel.hidden=!open;button.setAttribute('aria-expanded',String(open))};
  function clean(value){if(cleaning===value)return;cleaning=value;document.body.classList.toggle('sdvig-capture-clean',value);onClean(value)}
  const errorMessage=error=>['NotAllowedError','AbortError'].includes(error?.name)?'Захват отменён или не разрешён.':error?.message||'Не удалось выполнить съёмку.';
  function download(blob,extension){if(disposed||!blob?.size)return;const a=document.createElement('a'),url=URL.createObjectURL(blob);a.href=url;a.download='sdvig-'+new Date().toISOString().replace(/[:.]/g,'-')+'.'+extension;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)}
  async function getScreen(audio){if(!navigator.mediaDevices?.getDisplayMedia)throw new Error('В этом браузере нет захвата экрана. Откройте студию в Chrome или Edge на компьютере по HTTPS.');return navigator.mediaDevices.getDisplayMedia({video:{frameRate:{ideal:60,max:60}},audio,preferCurrentTab:true,selfBrowserSurface:'include',surfaceSwitching:'exclude'})}
  async function screenshot(){
    if(busy||disposed)return;busy=true;
    const prior=cleaning,temporary=!stream;let source=stream,video;
    try{
      if(temporary)source=await getScreen(false);
      if(disposed)return;
      if(cleanOpt.checked)clean(true);
      video=document.createElement('video');video.muted=true;video.playsInline=true;video.srcObject=source;
      await Promise.race([video.play(),wait(6000).then(()=>{throw Error('Не получен кадр. Попробуйте ещё раз.')})]);
      await wait(450);
      if(!video.videoWidth||!video.videoHeight)throw Error('Не получен кадр. Попробуйте ещё раз.');
      const canvas=document.createElement('canvas');canvas.width=video.videoWidth;canvas.height=video.videoHeight;canvas.getContext('2d').drawImage(video,0,0);
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!blob)throw Error('Не удалось создать PNG.');
      download(blob,'png');status('PNG сохранён · '+canvas.width+' × '+canvas.height);
    }catch(error){status(errorMessage(error))}
    finally{if(video){video.pause();video.srcObject=null}if(temporary)closeStream(source);clean(Boolean(prior&&recorder?.state==='recording'));busy=false;if(!recorder)show(true)}
  }
  function stop(){if(recorder&&recorder.state!=='inactive')recorder.stop()}
  function restore(message){clearInterval(timer);timer=null;closeStream(stream);stream=null;recorder=null;busy=false;clean(false);button.dataset.recording='false';rec.textContent='● Запись';audioOpt.disabled=false;cleanOpt.disabled=false;status(message);show(true)}
  async function record(){
    if(recorder){stop();return}if(busy||disposed)return;
    if(typeof MediaRecorder==='undefined'){status('В этом браузере нет записи видео.');show(true);return}
    busy=true;
    try{
      stream=await getScreen(audioOpt.checked);if(disposed){closeStream(stream);stream=null;return}
      if(cleanOpt.checked)clean(true);await wait(450);
      if(!stream?.getVideoTracks().some(track=>track.readyState==='live'))throw Error('Захват отменён.');
      const types=['video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm',''];
      for(const type of types){if(type&&!MediaRecorder.isTypeSupported(type))continue;try{recorder=new MediaRecorder(stream,{...(type?{mimeType:type}:{}),videoBitsPerSecond:16000000});break}catch{}}
      if(!recorder)throw Error('Нет подходящего видеокодека.');
      const current=recorder,chunks=[];
      current.addEventListener('dataavailable',event=>{if(event.data.size)chunks.push(event.data)});
      current.addEventListener('stop',()=>{const type=current.mimeType||chunks[0]?.type||'video/webm';if(chunks.length)download(new Blob(chunks,{type}),type.includes('mp4')?'mp4':'webm');restore(chunks.length?'Видео сохранено.':'Запись остановлена без кадров.')},{once:true});
      current.addEventListener('error',()=>{if(current.state!=='inactive')current.stop();else restore('Ошибка записи.')},{once:true});
      stream.getVideoTracks()[0].addEventListener('ended',stop,{once:true});current.start(1000);busy=false;rec.textContent='■ Стоп';button.dataset.recording='true';audioOpt.disabled=true;cleanOpt.disabled=true;
      const started=Date.now();status('Запись · 00:00');timer=setInterval(()=>{const s=Math.floor((Date.now()-started)/1000);status('Запись · '+String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'))},500);if(!cleanOpt.checked)show(true);
    }catch(error){restore(errorMessage(error))}
  }
  function handle(code){if(code==='KeyS')void screenshot();if(code==='KeyR')void record()}
  function keyboard(event){const code=captureKey(event);if(!code)return;event.preventDefault();event.stopImmediatePropagation();handle(code)}
  function dispose(){if(disposed)return;disposed=true;clearInterval(timer);try{stop()}catch{}closeStream(stream);clean(false);window.removeEventListener('keydown',keyboard,true);window.removeEventListener('pagehide',dispose);button.remove();panel.remove();style.remove()}
  button.addEventListener('click',()=>show(panel.hidden));el('sc-close').addEventListener('click',()=>show(false));png.addEventListener('click',screenshot);rec.addEventListener('click',record);
  window.addEventListener('keydown',keyboard,true);window.addEventListener('pagehide',dispose,{once:true});
  return {dispose,handle,show};
}
