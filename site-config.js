// Applies whatever Donnie's admin saved (banner, followers, logos, decorations, friends).
(function(){
 var api=window.DONNIE_API;if(!api||/YOUR-SUBDOMAIN/.test(api))return;
 var css=document.createElement('style');
 css.textContent='.dec{position:fixed;z-index:3;pointer-events:none;line-height:1;user-select:none}.dec img{width:100%;height:100%;object-fit:contain;display:block}'+
 '.dec.bob{animation:bob 4s ease-in-out infinite}.dec.spin{animation:dspin 12s linear infinite}.dec.pulse{animation:dpulse 2s ease-in-out infinite}'+
 '@keyframes dspin{to{transform:rotate(360deg)}}@keyframes dpulse{50%{transform:scale(1.18)}}'+
 '#sitebanner{position:relative;z-index:30;text-align:center;padding:10px 16px;color:#fff;font:400 15px "Saira Stencil One",Impact,sans-serif;letter-spacing:.08em}'+
 '.b-tw2{background:#9146ff}';
 document.head.appendChild(css);
 fetch(api+'/config').then(function(r){return r.json()}).then(function(c){
  if(!c)return;
  var b=c.banner;
  if(b&&b.on&&b.text){var el=document.createElement('div');el.id='sitebanner';el.textContent=b.text;el.style.background=b.color||'#c8102e';document.body.insertBefore(el,document.body.firstChild)}
  var f=document.querySelectorAll('.fol .num');
  [c.twitchFollowers,c.tiktokFollowers].forEach(function(v,i){if(v!=null&&f[i]){f[i].dataset.to=v;f[i].textContent=(+v).toLocaleString('en-US')}});
  var L=c.logos||{};
  if(L.nav)document.querySelectorAll('nav .lg').forEach(function(i){i.src=L.nav});
  if(L.hero)document.querySelectorAll('.logo .lg').forEach(function(i){i.src=L.hero});
  if(L.favicon){var ic=document.querySelector('link[rel=icon]');if(ic)ic.href=L.favicon}
  var P={'top-left':'top:80px;left:14px','top-right':'top:80px;right:14px','bottom-left':'bottom:14px;left:14px','bottom-right':'bottom:14px;right:14px','left-middle':'top:50%;left:10px','right-middle':'top:50%;right:10px'};
  (c.decorations||[]).forEach(function(d){
   var e=document.createElement('div');e.className='dec '+(d.anim&&d.anim!=='none'?d.anim:'');
   var s=d.size||56;e.style.width=e.style.height=s+'px';e.style.fontSize=(s*.9)+'px';
   var p=d.pos==='float'?'top:'+(12+Math.random()*70)+'%;left:'+(3+Math.random()*90)+'%':(P[d.pos]||P['top-right']);
   e.style.cssText+=';'+p;
   if(d.type==='image'){var i=document.createElement('img');i.src=d.value;i.alt='';e.appendChild(i)}else e.textContent=d.value;
   document.body.appendChild(e)});
  var g=document.querySelector('#friends .grid');
  if(g)(c.friends||[]).forEach(function(u){
   var a=document.createElement('a');a.className='card partner in';a.href='https://twitch.tv/'+encodeURIComponent(u);a.target='_blank';a.rel='noopener';
   a.innerHTML='<div class="ic" style="background:#9146ff"><svg class="f" viewBox="0 0 24 24"><use href="#i-tw"/></svg></div><div><h3></h3><p>Twitch streamer</p></div>';
   a.querySelector('h3').textContent=u;g.appendChild(a)});
 }).catch(function(){});
})();
