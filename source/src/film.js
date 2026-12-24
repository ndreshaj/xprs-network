(function(){
 var data=JSON.parse(document.getElementById('frames').textContent);
 var $=function(i){return document.getElementById(i)};
 var cv=$('film'),cx=cv.getContext('2d',{alpha:false}),track=$('track');
 var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 var set,job=0,blobs=[],cache=new Map(),busy=new Set(),N=0,KEEP=0,shown=-1,pos=0,exact=0,cur=0,portrait=null;
 function toBlob(b){var s=atob(b),a=new Uint8Array(s.length);for(var i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return new Blob([a],{type:'image/webp'})}
 // Every frame is a complete picture, so any of them can be drawn straight away.
 function pick(){
  var p=innerHeight>innerWidth;if(p===portrait)return false;portrait=p;
  drop();N=data.count||data.d.length;KEEP=p?34:30;blobs=new Array(N);return true;
 }
 // Fetch the whole film for this screen shape, eight at a time, trying each picture up to three times.
 function load(){
  var mine=++job,next=0,done=0,dir=portrait?'phone':'wide',into=blobs;
  document.documentElement.classList.add('loading');
  function one(i,tries){
   if(!data.count)return Promise.resolve(toBlob((portrait?data.m:data.d)[i]));
   return fetch(data.base+dir+'/'+String(i+1).padStart(3,'0')+'.webp').then(function(q){if(!q.ok)throw 0;return q.blob()}).catch(function(e){if(tries<2)return new Promise(function(k){setTimeout(k,400*(tries+1))}).then(function(){return one(i,tries+1)});return null});
  }
  function line(){
   if(next>=N||mine!==job)return Promise.resolve();
   var i=next++;return one(i,0).then(function(b){
    if(mine!==job)return;into[i]=b;done++;$('hint').style.setProperty('--got',done/N*100+'%');
    if(i===0)decode(0).then(function(){if(mine===job&&shown===-1){pos=0;exact=0;paint(0)}});return line()});
  }
  return Promise.all([0,1,2,3,4,5,6,7].map(line)).then(function(){return mine===job});
 }
 function drop(){cache.forEach(function(b){b.close&&b.close()});cache.clear();busy.clear();shown=-1}
 function decode(i){
  if(i<0||i>=N||!blobs[i]||cache.has(i)||busy.has(i))return Promise.resolve();
  busy.add(i);var from=blobs;
  return createImageBitmap(blobs[i]).then(function(b){
   if(from!==blobs){b.close();return}
   busy.delete(i);cache.set(i,b);
   if(cache.size>KEEP){var far=-1,d=-1;cache.forEach(function(_,k){var e=Math.abs(k-pos);if(e>d){d=e;far=k}});if(far!==i||d>KEEP){cache.get(far).close();cache.delete(far)}}
  }).catch(function(){busy.delete(i)});
 }
 function size(){
  var r=Math.min(devicePixelRatio||1,2),b=cv.getBoundingClientRect(),w=Math.round(b.width*r),h=Math.round(b.height*r);
  if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;shown=-1}
 }
 function paint(i){
  var best=-1,d=1e9;cache.forEach(function(_,k){var e=Math.abs(k-i);if(e<d){d=e;best=k}});
  // Between two frames, mix them, so the slow part stays smooth instead of stepping.
  var u=cur*END,slow=u>306&&u<470,mix=best===i&&slow?Math.round((exact-i)*20)/20:0,nx=mix>0?cache.get(i+1):null,key=best+(nx?mix:0);
  if(best<0||key===shown)return;
  put(cache.get(best),1);if(nx)put(nx,mix);shown=key;window.__shown=best;
 }
 function put(b,alpha){
  var s=Math.max(cv.width/b.width,cv.height/b.height),w=b.width*s,h=b.height*s;
  cx.globalAlpha=alpha;cx.imageSmoothingQuality='high';cx.drawImage(b,(cv.width-w)/2,(cv.height-h)/2,w,h);cx.globalAlpha=1;
 }
 var LINE=[[0,0],[306,102],[470,107.5],[728,193],[804,217],[842,229],[1014,290],[1154,343],[1214,368],[1274,372],[1319,386]],END=1319;
 function frameAt(u){for(var i=1;i<LINE.length;i++)if(u<=LINE[i][0]){var a=LINE[i-1],b=LINE[i];return a[1]+(b[1]-a[1])*(u-a[0])/(b[0]-a[0])}return N-1}
 function clamp(v){return v<0?0:v>1?1:v}
 function goal(){return clamp(scrollY/Math.max(1,track.offsetHeight-innerHeight))}
 function show(el,scale,op,mid){
  el.style.transform=(mid?'translateY(-50%) ':'')+'scale('+scale+')';el.style.opacity=op;el.style.visibility=op<=.01?'hidden':'visible';
 }
 function words(u){
  // Every line belongs to the journey: it comes up from the deep and rushes past the lens.
  var a=clamp((u-61)/72);show($('w1'),1+a*a*1.1,clamp(1-a/.75));
  var c=clamp((u-290)/40),o=1-Math.pow(1-c,3),x=clamp((u-378)/26);show($('w2'),.12+.88*o+x*x*1.6,clamp(c*2.2)*(1-x),1);
  var q=clamp((u-392)/30),k=1-Math.pow(1-q,3),z=clamp((u-464)/26),v=clamp(q*2)*(1-z);
  show($('ask'),1+z*z*.9,v);
  $('ask').firstChild.style.transform='scale('+(.3+.7*k)+')';
  var g=clamp((u-312)/16)*(1-clamp((u-378)/18)),s=Math.max(innerWidth/1500,innerHeight/847);
  tags.forEach(function(t){t.style.opacity=g;t.style.left=innerWidth/2+(t.dataset.x-750)*s+'px';t.style.top=innerHeight/2+(t.dataset.y-423)*s+'px'});
  var d=clamp((u-718)/34),e=1-Math.pow(1-d,3),y=clamp((u-780)/24);show($('w3'),.1+.9*e+y*y*1.8,clamp(d*2)*(1-y),1);
  var f=clamp((u-1186)/34),h=1-Math.pow(1-f,3),w=clamp((u-1270)/26);show($('w4'),.3+.7*h+w*w*1.4,clamp(f*1.8)*(1-w),1);
  $('hint').style.opacity=clamp(1-u/26);
 }
 var tags=[].slice.call(document.querySelectorAll('.tag'));
 var last=0;
 function tick(t){
  if(document.body.dataset.page!=='home'){requestAnimationFrame(tick);return}
  var dt=Math.min(60,t-last||16);last=t;var g=goal();
  cur=calm||Math.abs(g-cur)<.0002?g:cur+(g-cur)*(1-Math.exp(-dt/70));
  exact=frameAt(cur*END);var uu=cur*END;pos=Math.min(N-1,uu>306&&uu<470?Math.floor(exact+.001):Math.round(exact));
  var dir=g>=cur?1:-1;
  for(var k=0;k<=8&&busy.size<4;k++){decode(pos+k*dir);if(k<4)decode(pos-k*dir)}
  paint(pos);words(cur*END);requestAnimationFrame(tick);
 }
 function wake(){drop();size();decode(pos)}
 addEventListener('pageshow',wake);
 document.addEventListener('visibilitychange',function(){if(!document.hidden)wake()});
 cv.addEventListener('contextrestored',wake);
 addEventListener('resize',function(){if(pick()){size();load().then(function(ok){if(ok)ready()})}else size()});
 var running=false;
 function ready(){
  cur=goal();exact=frameAt(cur*END);pos=Math.min(N-1,Math.round(exact));
  var need=[];for(var i=0;i<14;i++)need.push(decode(Math.min(N-1,pos+i)));
  Promise.all(need).then(function(){paint(pos);words(cur*END);document.documentElement.classList.remove('loading');window.__ready=true;if(!running){running=true;requestAnimationFrame(tick)}});
 }
 function start(){pick();size();words(0);load().then(function(ok){if(ok)ready()})}
 window.filmWake=function(){pick();wake()};
 start();
})();
