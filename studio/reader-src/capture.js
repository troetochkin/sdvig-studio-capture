import {captureKey,mountCapture} from '../lib/capture.mjs';
// Embedded editor previews forward capture shortcuts to the editor, so the
// top-level page holds the user-approved screen stream and stops it reliably.
const preview=parent!==window&&(new URLSearchParams(location.search).has('preview')||window.portEditor===true);
if(preview){
 window.addEventListener('keydown',event=>{const code=captureKey(event);if(!code)return;event.preventDefault();event.stopImmediatePropagation();parent.postMessage({type:'sdvig-capture-hotkey',code},window.origin==='null'||location.protocol==='file:'?'*':window.origin)},true);
}else mountCapture({mount:document.querySelector('#actions')});
