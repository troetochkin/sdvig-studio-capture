import {readerTarget} from '../lib/github.mjs';
// A private Studio requires top-level owner authentication. Never embed
// authenticated documents on a different origin, nor accept arbitrary URLs.
function open(){
 const url=readerTarget(location.hash);
 if(url){location.replace(url);return}
 document.querySelector('h1').textContent='Ссылка на книгу неполная';
 document.querySelector('#direct').hidden=true;
}
window.addEventListener('hashchange',open);
open();
