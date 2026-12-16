'use strict';
// GitHub project Pages share an origin. Require this exact preview folder and
// launcher, and use distinct storage keys. Never accept a production opener.
const folder='/rivulog-meter-voice-preview-20261216/';
const params=new URLSearchParams(location.search);
let valid=false;
try{valid=location.pathname===folder+'meter.html'&&params.get('environment')==='VOICE_PREVIEW'&&params.get('instance')==='voice-preview-20261216'&&params.get('hostOrigin')===location.origin&&!!window.opener&&window.opener.location.origin===location.origin&&[folder,folder+'index.html'].includes(window.opener.location.pathname)}catch{}
window.addEventListener('message',e=>{if(!valid||e.source!==window.opener||e.origin!==location.origin)e.stopImmediatePropagation()},true);
if(!valid){document.documentElement.innerHTML='<head><title>Open the preview launcher</title></head><body><p>Open this test console from the isolated preview launcher.</p></body>';window.stop();throw Error('Preview opener rejected')}
// Hardware is unnecessary for a speech lifecycle test. Sample values stay here.
Object.defineProperty(navigator,'bluetooth',{value:undefined,configurable:false});
