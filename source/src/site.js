(function(){
 var body=document.body,root=document.documentElement,burger=document.querySelector('.burger'),sheet=document.querySelector('.sheet');
 function menu(open){body.classList.toggle('menu',open);burger.setAttribute('aria-expanded',open);burger.setAttribute('aria-label',open?'Close Menu':'Open Menu');if(open)sheet.querySelector('a').focus()}
 burger.onclick=function(){menu(!body.classList.contains('menu'))};
 addEventListener('keydown',function(e){
  if(!body.classList.contains('menu'))return;
  if(e.key==='Escape'){menu(false);burger.focus()}
  if(e.key==='Tab'){var f=[burger].concat([].slice.call(sheet.querySelectorAll('a'))),i=f.indexOf(document.activeElement),n=e.shiftKey?i-1:i+1;e.preventDefault();f[(n+f.length)%f.length].focus()}
 });
 addEventListener('resize',function(){if(getComputedStyle(burger).display==='none')menu(false)});
 function setJob(j){if(j)document.querySelectorAll('select[name=job]').forEach(function(s){s.value=j;if(s.selectedIndex<0)s.value=''})}
 setJob(new URLSearchParams(location.search).get('service'));
 // The single-file preview keeps every page in one document and swaps between them.
 var views=document.querySelectorAll('[data-view]');
 if(views.length>1){
  var go=function(p){
   menu(false);root.classList.toggle('away',p!=='home');body.dataset.page=p;
   views.forEach(function(v){v.hidden=v.dataset.view!==p});
   document.querySelectorAll('[data-page-link]').forEach(function(a){if(a.dataset.pageLink===p&&!a.classList.contains('cta'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
   if(p!=='home')root.classList.remove('loading');else if(window.filmWake)filmWake();
   scrollTo(0,0);
  };
  document.addEventListener('click',function(e){var a=e.target.closest('[data-page-link]');if(!a)return;e.preventDefault();setJob(a.dataset.job);go(a.dataset.pageLink)});
 }else document.querySelectorAll('.sheet a').forEach(function(a){a.addEventListener('click',function(){menu(false)})});
 // Tidy what people type: capital letters in names, one phone format.
 document.querySelectorAll('form').forEach(function(f){
  var name=f.elements.name,phone=f.phone,state=f.querySelector('.state'),btn=f.querySelector('.cta');
  name.addEventListener('blur',function(){var v=name.value.trim().replace(/\s+/g,' ');if(v===v.toLowerCase()||v===v.toUpperCase())v=v.toLowerCase().replace(/(^|[\s'-])(\S)/g,function(_,a,b){return a+b.toUpperCase()});name.value=v});
  phone.addEventListener('blur',function(){var d=phone.value.replace(/\D/g,'').replace(/^1(?=\d{10}$)/,'');if(d.length===10)phone.value='('+d.slice(0,3)+') '+d.slice(3,6)+'-'+d.slice(6)});
  f.onsubmit=function(e){
   e.preventDefault();
   function stop(t,el){state.textContent=t;el.focus()}
   if(!f.job.value)return stop('Choose a service.',f.job);
   if(!name.value.trim())return stop('Enter your name.',name);
   if(phone.value.replace(/\D/g,'').length<7)return stop('Enter a phone number we can call.',phone);
   if(views.length>1){state.textContent='Preview only. This form is not connected to email yet, so nothing was sent.';return}
   var t=btn.textContent;btn.disabled=true;btn.textContent='Sending';state.textContent='';
   fetch('/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({job:f.job.value,name:name.value,phone:phone.value,message:f.message.value,website:f.website.value})})
    .then(function(q){if(!q.ok)throw 0;f.reset();state.textContent='Request sent. Thank you.'})
    .catch(function(){state.innerHTML='That did not send. Call <a href="tel:+15862757525">(586) 275-7525</a> or email <a href="mailto:xprsnetwork@gmail.com">xprsnetwork@gmail.com</a> instead.'})
    .then(function(){btn.disabled=false;btn.textContent=t});
  };
 });
})();
