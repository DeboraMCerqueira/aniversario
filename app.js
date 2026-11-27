const $=s=>document.querySelector(s);
const scenes=['letter','announcement','messages','final'];
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let effectEnabled=!reduced,typingRun=0,letterReady=false,current=0,scene='letter',advanceTimer;
const videos=['mensagem-1.mp4','mensagem-2.mp4','mensagem-3.mp4'];
const labels=['PRIMEIRA MENSAGEM','SEGUNDA MENSAGEM','TERCEIRA MENSAGEM'];
function show(id){clearTimeout(advanceTimer);scene=id;scenes.forEach(s=>{$('#'+s).hidden=s!==id});window.scrollTo({top:0,behavior:'instant'})}
const pause=ms=>new Promise(r=>setTimeout(r,ms));
async function type(el,text,speed,run){for(const char of text){if(run!==typingRun)return;el.textContent+=char;await pause(reduced?0:speed)}}
async function writeLetter(){const run=++typingRun;letterReady=false;for(const s of ['#name','#love','#wife','#signature'])$(s).textContent='';$('.cursor').hidden=false;
await pause(500);await type($('#name'),'Emilissa',140,run);await pause(400);await type($('#love'),'Com todo amor do mundo,',48,run);await type($('#wife'),'sua esposa pra sempre,',48,run);await type($('#signature'),'Déborrah Cerqueira.',72,run);
if(run!==typingRun)return;letterReady=true;$('.cursor').hidden=true;$('#letter-hint').textContent='E essa surpresa está só começando…';advanceTimer=setTimeout(announce,6500)}
function finishLetter(){typingRun++;$('#name').textContent='Emilissa';$('#love').textContent='Com todo amor do mundo,';$('#wife').textContent='sua esposa pra sempre,';$('#signature').textContent='Déborrah Cerqueira.';$('.cursor').hidden=true;letterReady=true}
function announce(){if(scene!=='letter')return;finishLetter();show('announcement');celebrate(7000);advanceTimer=setTimeout(()=>startVideo(0),8500)}
$('#continue').onclick=announce;
$('#watch').onclick=()=>startVideo(0);
const video=$('#video'),play=$('#play');
function startVideo(index){current=index;show('messages');video.pause();$('#video-label').textContent=labels[index];$('#next').textContent=index===2?'Uma última declaração':'Próxima mensagem';$('.steps').querySelectorAll('button').forEach((b,i)=>{b.classList.toggle('selected',i===index);if(i===index)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});video.src=videos[index];video.load();play.hidden=false;$('#play-label').textContent='Toque para assistir';$('#video-status').textContent='Mensagem '+(index+1)+' de 3. A próxima começa ao terminar esta.';attemptPlay()}
async function attemptPlay(){try{await video.play();play.hidden=true}catch{play.hidden=false}}
play.onclick=attemptPlay;
video.addEventListener('play',()=>play.hidden=true);
video.addEventListener('ended',next);
video.addEventListener('error',()=>{play.hidden=false;$('#play-label').textContent='Tentar carregar novamente';$('#video-status').textContent='Não foi possível carregar o vídeo. Toque para tentar novamente ou avance.';play.onclick=()=>{video.load();attemptPlay()}});
function next(){video.pause();if(current<2)startVideo(current+1);else{show('final');celebrate(7000)}}
$('#next').onclick=next;
document.querySelectorAll('[data-video]').forEach(b=>b.onclick=()=>startVideo(Number(b.dataset.video)));
$('#replay').onclick=()=>{video.pause();show('letter');writeLetter()};
$('#effects').onclick=()=>{effectEnabled=!effectEnabled;updateEffects();if(effectEnabled)celebrate(3000)};
function updateEffects(){$('#effects').textContent=effectEnabled?'Efeitos ligados':'Efeitos pausados';$('#effects').setAttribute('aria-pressed',String(effectEnabled));if(!effectEnabled){particles=[];ctx.clearRect(0,0,width,height);document.body.classList.remove('celebrating')}}
const canvas=$('#fireworks'),ctx=canvas.getContext('2d');let width,height,particles=[],until=0,lastBurst=0,frame=0,lastTime=0;
function resize(){width=innerWidth;height=innerHeight;canvas.width=width*devicePixelRatio;canvas.height=height*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0)}
window.addEventListener('resize',resize);resize();
function burst(){const x=width*(.1+Math.random()*.8),y=height*(.12+Math.random()*.5),colors=['#efb0c4','#f8dcc0','#d8b16a','#fff0e0'];for(let i=0;i<65;i++){const a=Math.PI*2*i/65,s=1+Math.random()*3.4;particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:1,color:colors[Math.floor(Math.random()*colors.length)]})}}
function animate(t){const dt=Math.min((t-lastTime)/16.67||1,2);lastTime=t;ctx.clearRect(0,0,width,height);if(effectEnabled&&t<until&&t-lastBurst>650){burst();lastBurst=t}particles=particles.filter(p=>p.life>0);for(const p of particles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=.024*dt;p.life-=.009*dt;ctx.globalAlpha=Math.max(0,p.life);ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,1.5,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1;if((t<until||particles.length)&&effectEnabled){frame=requestAnimationFrame(animate)}else{frame=0;ctx.clearRect(0,0,width,height)}}
function celebrate(duration){if(!effectEnabled)return;until=performance.now()+duration;document.body.classList.remove('celebrating');void document.body.offsetWidth;document.body.classList.add('celebrating');if(!frame){lastTime=performance.now();frame=requestAnimationFrame(animate)}}
updateEffects();writeLetter();

