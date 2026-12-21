// Buttons that go to another page show a spinner until it opens, so a tap never feels ignored.
(function(){
  function clear(){document.querySelectorAll('.btn[aria-busy=true]').forEach(function(b){b.removeAttribute('aria-busy')})}
  document.addEventListener('click',function(e){
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    var a=e.target.closest&&e.target.closest('a.btn');
    if(!a||a.target||a.hasAttribute('download'))return;
    var u=new URL(a.href,location.href);
    if(u.protocol!=='http:'&&u.protocol!=='https:')return; // mailto:, tel:
    if(u.origin===location.origin&&u.pathname===location.pathname&&u.hash)return; // a jump down this page
    a.setAttribute('aria-busy','true');
  });
  // Coming back with the Back button shows the page as it was left: clear any spinner.
  addEventListener('pageshow',clear);
})();
