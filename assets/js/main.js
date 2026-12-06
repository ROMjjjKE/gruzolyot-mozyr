
(function(){
  var d=document.querySelector('[data-drawer]'),b=document.querySelector('[data-burger]');
  function closeD(){ if(!d) return; d.style.display='none'; document.body.classList.remove('is-locked'); if(b){b.setAttribute('aria-expanded','false');b.focus();} }
  function openD(){ if(!d) return; d.style.display='block'; document.body.classList.add('is-locked'); if(b){b.setAttribute('aria-expanded','true');} var f=d.querySelector('a'); if(f) f.focus(); }
  if(b) b.addEventListener('click',function(){ if(d && d.style.display==='block'){closeD();} else {openD();} });
  if(d){ d.addEventListener('click',function(e){ if(e.target===d) closeD(); });
    d.querySelectorAll('a').forEach(function(a){ a.addEventListener('click',closeD); }); }
  document.addEventListener('keydown',function(e){ if(e.key==='Escape' && d && d.style.display==='block') closeD(); });
  window.addEventListener('resize',function(){ if(window.innerWidth>900 && d && d.style.display==='block') closeD(); });

  var box=document.getElementById('van');
  if(box){
    var CAP=4*1.7*1.7, chips=[].slice.call(box.querySelectorAll('[data-v]')),
        bar=document.getElementById('van-bar'), out=document.getElementById('van-out'),
        vd=document.getElementById('van-verdict'), crew=document.getElementById('van-crew');
    function upd(){
      var v=0,c=0;
      chips.forEach(function(ch){ if(ch.getAttribute('aria-pressed')==='true'){ v+=parseFloat(ch.getAttribute('data-v')); c++; } });
      var pct=Math.min(100,Math.round(v/CAP*100));
      if(bar) bar.style.width=pct+'%';
      if(out) out.textContent=(Math.round(v*10)/10).toString().replace('.',',')+' м³ из '+CAP.toFixed(2).replace('.',',')+' м³';
      var ok=v<=CAP;
      if(vd){ vd.textContent = v===0 ? 'Отметьте вещи, которые нужно перевезти' :
        ok ? 'Влезает в один рейс. Осталось '+ (Math.round((CAP-v)*10)/10).toString().replace('.',',') +' м³' :
             'Не влезает в один рейс: нужно '+ Math.ceil(v/CAP) +' рейса или две машины';
        vd.setAttribute('data-bad', ok?'0':'1'); }
      if(crew) crew.textContent = v===0 ? '—' : (v<=4 ? '1 грузчик справится' : v<=8 ? '2 грузчика' : '2–3 грузчика');
    }
    chips.forEach(function(ch){ ch.addEventListener('click',function(){ ch.setAttribute('aria-pressed', ch.getAttribute('aria-pressed')==='true'?'false':'true'); upd(); }); });
    upd();
  }
})();
