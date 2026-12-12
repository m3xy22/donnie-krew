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
  var S=c.stats,PN=document.querySelectorAll('#dash .panel');
  function el(t,cl,tx){var e=document.createElement(t);if(cl)e.className=cl;if(tx!=null)e.textContent=tx;return e}
  function fm(n){return (+n).toLocaleString('en-US')}
  function srt(a){return (a||[]).slice().sort(function(x,y){return y.n-x.n})}
  function rows(p,list,unit,openRow){
   [].slice.call(p.querySelectorAll('.row,.bars')).forEach(function(n){n.remove()});
   var mx=Math.max.apply(null,list.map(function(r){return r.n}).concat(1));
   list.forEach(function(r,i){var w=el('div','row'),k=el('span','rk'+(i<3?' r'+(i+1):''),i+1),a=el('span','amt'),t=el('div','track'),f=el('div','fill');
    a.appendChild(el('span','num',fm(r.n)));a.appendChild(document.createTextNode(' '+unit));
    f.style.cssText='--w:'+(r.n/mx*100)+'%;--d:'+(i*.15)+'s';t.appendChild(f);
    [k,el('span','nm',r.name),a,t].forEach(function(x){w.appendChild(x)});p.appendChild(w)});
   if(openRow&&list.length<3){var w=el('div','row open'),t=el('div','track');t.appendChild(el('div','fill'));[el('span','rk',list.length+1),el('span','nm','Your spot'),el('span','amt',openRow),t].forEach(function(x){w.appendChild(x)});p.appendChild(w)}}
  if(S&&PN.length===3){
   function chat(){var ch=srt(S.chatters);
    if(!ch.length)return;
    PN[0].querySelector('.s').textContent='Messages sent'+(S.autoChatters?' \u00b7 all time':'')+(S.chattersTotal?' \u00b7 '+fm(S.chattersTotal)+' chatters':'');
    [].slice.call(PN[0].querySelectorAll('.bars')).forEach(function(n){n.remove()});
    var bs=el('div','bars'),m=Math.max(ch[0].n,1);
    ch.forEach(function(r,i){var cl=el('div','col'),v=el('span','v');v.appendChild(el('span','num',fm(r.n)));var b=el('div','bar');b.style.cssText='--h:'+(r.n/m*100)+'%;--d:'+(i*.15)+'s';[v,b,el('span','n',r.name)].forEach(function(x){cl.appendChild(x)});bs.appendChild(cl)});
    PN[0].appendChild(bs)}
   chat();
   if(S.autoChatters)fetch(api+'/chatters').then(function(r){return r.json()}).then(function(d){if(d&&d.chatters&&d.chatters.length){S.chatters=d.chatters;S.chattersTotal=d.total||S.chattersTotal;chat()}}).catch(function(){});
   rows(PN[1],srt(S.bits),'bits');
   rows(PN[2],srt(S.gifters),'subs','Gift a sub')}
  var g=document.querySelector('#friends .grid');
  if(g)(c.friends||[]).forEach(function(u){
   var a=document.createElement('a');a.className='card partner in';a.href='https://twitch.tv/'+encodeURIComponent(u);a.target='_blank';a.rel='noopener';
   a.innerHTML='<div class="ic" style="background:#9146ff"><svg class="f" viewBox="0 0 24 24"><use href="#i-tw"/></svg></div><div><h3></h3><p>Twitch streamer</p></div>';
   a.querySelector('h3').textContent=u;g.appendChild(a)});
 }).catch(function(){});
})();
