if(window.top!==window.self)parent.postMessage({kg:/index\.html$/.test(location.pathname)?'styles':'style',url:location.href.split('#')[0]},'*');
if(window.top!==window.self)['pointerdown','pointermove','keydown','scroll','touchstart'].forEach(function(n){addEventListener(n,function(){var t=Date.now();if(t-(window.kgT||0)>2000){window.kgT=t;parent.postMessage({kgActive:true},'*')}},{passive:true})});
(function(){
if(window.top!==window.self||location.search==='?shot')return;
var a=new Audio('../audio/jesu-joy.mp3');a.loop=true;a.volume=.45;
var d=document.createElement('div');
d.style.cssText='position:fixed;right:14px;bottom:14px;z-index:200;display:flex;gap:8px;align-items:center;padding:8px 14px;border-radius:999px;background:rgba(255,250,242,.95);color:#4a2f22;box-shadow:0 8px 24px rgba(0,0,0,.35);font:13px Arial,sans-serif';
d.innerHTML='<button type="button" style="border:0;background:none;color:inherit;font:inherit;letter-spacing:.15em;text-transform:uppercase;cursor:pointer">Play Music</button><input type="range" min="0" max="100" value="45" aria-label="Music volume" style="width:90px">';
document.body.appendChild(d);
var b=d.querySelector('button'),v=d.querySelector('input');
b.onclick=function(){if(a.paused)a.play();else a.pause()};
a.onplay=a.onpause=function(){b.textContent=a.paused?'Play Music':'Pause Music'};
v.oninput=function(){a.volume=v.value/100};
})();
