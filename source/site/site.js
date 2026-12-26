(function(){
 var body=document.body,burger=document.querySelector('.burger'),sheet=document.querySelector('.sheet');
 function menu(open){body.classList.toggle('menu',open);burger.setAttribute('aria-expanded',open);burger.setAttribute('aria-label',open?'Close Menu':'Open Menu');if(open)sheet.querySelector('a').focus()}
 burger.onclick=function(){menu(!body.classList.contains('menu'))};
 addEventListener('keydown',function(e){
  if(!body.classList.contains('menu'))return;
  if(e.key==='Escape'){menu(false);burger.focus()}
  if(e.key==='Tab'){var f=[burger].concat([].slice.call(sheet.querySelectorAll('a'))),i=f.indexOf(document.activeElement),n=e.shiftKey?i-1:i+1;e.preventDefault();f[(n+f.length)%f.length].focus()}
 });
 addEventListener('resize',function(){if(getComputedStyle(burger).display==='none')menu(false)});

 // Home page demo: a booking made on the phone lands on the shop's list, and the shop's update goes back to the phone.
 var demo=document.querySelector('.demo');
 if(demo){
  var pick={job:'Oil Change',time:'10:30'},form=demo.querySelector('.book'),done=demo.querySelector('.done'),list=demo.querySelector('.board ul'),said=done.querySelector('.said'),now=done.querySelector('.now');
  var STAGE=['Start Job','Mark Ready','Ready'],NEWS=['The shop has your booking.','The shop has started on your car.','Your car is ready.'];
  demo.querySelectorAll('.pick').forEach(function(g){g.addEventListener('click',function(e){
   var b=e.target.closest('button');if(!b)return;pick[g.dataset.kind]=b.textContent;
   g.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
  })});
  demo.querySelector('.go').onclick=function(){
   var old=list.querySelector('.new');if(old)old.remove();
   var li=document.createElement('li'),t=document.createElement('time'),d=document.createElement('div'),s=document.createElement('small'),b=document.createElement('button'),n=0;
   li.className='new';t.textContent=pick.time;d.textContent=pick.job;s.textContent='New from the website';d.append(s);
   b.type='button';b.className='stat';b.textContent=STAGE[0];
   b.onclick=function(){if(n>1)return;n++;b.textContent=STAGE[n];now.textContent=NEWS[n];s.textContent=n===1?'In progress':'Customer told';if(n===2)b.disabled=true};
   li.append(t,d,b);
   var mins=function(v){var p=v.split(':');return (+p[0]<7?+p[0]+12:+p[0])*60+ +p[1]};
   var after=[].find.call(list.children,function(x){return mins(x.querySelector('time').textContent)>mins(pick.time)});
   list.insertBefore(li,after||null);
   said.textContent=pick.job+', today at '+pick.time+'.';now.textContent=NEWS[0];form.hidden=true;done.hidden=false;done.querySelector('b').focus({preventScroll:true});
  };
  demo.querySelector('.again').onclick=function(){done.hidden=true;form.hidden=false;var o=list.querySelector('.new');if(o)o.remove();form.querySelector('button').focus({preventScroll:true})};
 }

 // Request form: picks the service from the link, tidies what people type, then emails it.
 document.querySelectorAll('form').forEach(function(f){
  var el=f.elements,state=f.querySelector('.state'),btn=f.querySelector('.cta');
  function choose(j){if(!j)return;el.job.value=j;if(el.job.selectedIndex<0)el.job.value=''}
  choose(new URLSearchParams(location.search).get('service'));
  el.name.addEventListener('blur',function(){var v=el.name.value.trim().replace(/\s+/g,' ');if(v===v.toLowerCase()||v===v.toUpperCase())v=v.toLowerCase().replace(/(^|[\s'-])(\S)/g,function(_,a,b){return a+b.toUpperCase()});el.name.value=v});
  el.phone.addEventListener('blur',function(){var d=el.phone.value.replace(/\D/g,'').replace(/^1(?=\d{10}$)/,'');if(d.length===10)el.phone.value='('+d.slice(0,3)+') '+d.slice(3,6)+'-'+d.slice(6)});
  f.addEventListener('input',function(e){e.target.removeAttribute('aria-invalid')});
  f.onsubmit=function(e){
   e.preventDefault();
   function stop(t,x){state.className='state bad';state.textContent=t;x.setAttribute('aria-invalid','true');x.focus()}
   if(!el.job.value)return stop('Choose a service, or pick Not Sure Yet.',el.job);
   if(!el.name.value.trim())return stop('Enter your name.',el.name);
   if(el.phone.value.replace(/\D/g,'').length<7)return stop('Enter a phone number we can call.',el.phone);
   if(el.email.value.trim()&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.email.value.trim()))return stop('Check the email address, or leave it blank.',el.email);
   btn.disabled=true;btn.textContent='Sending';state.className='state';state.textContent='';
   fetch('/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({job:el.job.value,name:el.name.value,phone:el.phone.value,email:el.email.value.trim(),message:el.message.value,website:el.website.value})})
    .then(function(q){if(!q.ok)throw 0;f.reset();state.textContent='Request sent. Thank you.'})
    .catch(function(){state.className='state bad';state.innerHTML='That did not send. Call <a href="tel:+15862757525">(586) 275-7525</a> or email <a href="mailto:xprsnetwork@gmail.com">xprsnetwork@gmail.com</a> instead.'})
    .then(function(){btn.disabled=false;btn.textContent='Send Request'});
  };
 });
})();
