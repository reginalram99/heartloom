// Meet Clare: the free first call. The form only tells the Heartloom app which phone to expect; the visitor then rings Clare.
(function(){
  var f=document.getElementById('meetform'), done=document.getElementById('meetready');
  if(!f||!done)return;
  var b=f.querySelector('button'), label=b.textContent, msg=f.querySelector('.msg');
  var FAILED='That didn\u2019t go through. Please try again, or email hello@heartloom.com.au.';
  f.addEventListener('submit',function(e){
    e.preventDefault();
    if(b.getAttribute('aria-busy')==='true')return;
    b.setAttribute('aria-busy','true'); b.textContent='One moment'; msg.textContent='';
    var c=new AbortController(), t=setTimeout(function(){c.abort()},10000), typed=f.elements.phone.value.trim();
    fetch('https://app.heartloom.com.au/api/first-call',{method:'POST',body:new URLSearchParams(new FormData(f)),signal:c.signal})
      .then(function(r){return r.json()})
      .then(function(d){
        if(d.ok&&d.phone){
          var n=done.querySelector('.num');
          n.textContent=d.phone; n.href='tel:'+d.phone.replace(/[^\d+]/g,'');
          done.querySelector('.from').textContent=typed;
          f.hidden=true; done.hidden=false; done.focus({preventScroll:true});
          if(window.plausible)plausible('Meet Clare');
        } else if(d.full) msg.textContent='Clare\u2019s free calls are all taken for now. Please try again tomorrow, or join the waitlist below.';
        else msg.textContent=d.error||FAILED;
      })
      .catch(function(){msg.textContent=FAILED})
      .finally(function(){clearTimeout(t); b.removeAttribute('aria-busy'); b.textContent=label;});
  });
})();
