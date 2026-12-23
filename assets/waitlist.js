// Waitlist form on the guide and gift pages. Same as the homepage: saved by the Heartloom app (in Sydney),
// which emails hello@. FormSubmit is only a backup. Each try gives up after a few seconds, and the button shows it's working.
(function(){
  document.querySelectorAll('form.wl').forEach(function(f){
    var b=f.querySelector('button'), label=b.textContent, note=f.querySelector('small'), noteText=note&&note.textContent;
    function post(url,body,ms){
      var c=new AbortController(), t=setTimeout(function(){c.abort()},ms);
      return fetch(url,{method:'POST',body:body,signal:c.signal,headers:{'Accept':'application/json'}})
        .then(function(r){clearTimeout(t); if(!r.ok)throw 0; return r;});
    }
    f.addEventListener('submit',function(e){
      e.preventDefault();
      if(b.getAttribute('aria-busy')==='true')return;
      b.setAttribute('aria-busy','true'); b.textContent='Sending'; if(note)note.textContent=noteText;
      var fd=new FormData(f); fd.append('page',location.pathname);
      post('https://app.heartloom.com.au/api/waitlist',new URLSearchParams(fd),8000)
        .catch(function(){return post('https://formsubmit.co/ajax/hello@heartloom.com.au',fd,12000);})
        .then(function(){f.classList.add('sent'); if(window.plausible)plausible('Waitlist signup',{props:{page:location.pathname}});},
              function(){if(note)note.textContent='That didn\u2019t go through. Please try again, or email hello@heartloom.com.au.';})
        .finally(function(){b.removeAttribute('aria-busy'); b.textContent=label;});
    });
  });
})();
