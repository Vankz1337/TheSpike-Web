'use strict'
// Arena coordinates, y measured up from the shoe baseline. Fixed-step simulation.
const NET=197, LOW=-76, HIGH=470, G=425, LIMIT=10
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
const actors=roster.map(([name,size],i)=>({name,size,i,x:0,home:0,side:i<3?0:1}))
const me=actors[0],keys=new Set(),touch=new Map()
let scores=[0,0],energy=[100,100],phase,server,clock,ball,plan,feedback,age,charge=null,axis=0,combo=0,trail=[],camera=NET
const settings={blockTime:.75}
const dir=i=>i===0?1:-1
const input=()=>clamp(axis+Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft')),-1,1)
const near=()=>me.x>=NET-50
function resetInputs(){keys.clear();touch.clear();axis=0;charge=null}
function stage(id){phase=id;clock=0}
function message(str,duration=.85){feedback=str;age=duration}
function act(p,id,start=0,power=1){p.move=id;p.time=start;p.power=power;p.moving=false}
function prepare(side){
 resetInputs();queued=false;me.swing=0;server=side;stage('serve');plan=null;combo=0;trail=[];age=0
 actors.forEach((p,i)=>{p.home=[46,98,165,350,292,229][i];p.x=p.home;act(p,'')})
 const p=actors[side*3];p.x=side?493:-99
 ball={x:p.x+dir(side)*14,y:32,vx:0,vy:0,last:side}
}
function restart(){scores=[0,0];energy=[100,100];camera=NET;prepare(0)}
function point(side,why){
 scores[side]++;server=side;plan=null;charge=null;trail=[]
 message(why,1.55);stage(scores[side]>=LIMIT?'over':'point')
}
function move(p,x,speed,dt){
 const step=clamp(x-p.x,-speed*dt,speed*dt)
 p.moving=Math.abs(step)>.01;p.x+=step
}
function spend(side,n){energy[side]=Math.max(0,energy[side]-n)}
function landX(){return ball.x+ball.vx*(ball.vy+Math.sqrt(ball.vy**2+2*G*Math.max(0,ball.y-4)))/G}
function launch(kind,side,x,y,time,player,source){
 ball.vx=(x-ball.x)/time;ball.vy=(y-ball.y)/time+G*time/2
 ball.last=source
 plan={kind,side,x,y,time,left:time,player}
 trail=[]
}
function send(side,target,seconds,kind){
 queued=false
 const other=1-side
 const catchX=target-(target-ball.x)*.07
 const defender=other===0?(target<80?(me.x>140&&kind==='attack'?1:0):2):(target>322?3:5)
 launch(kind,other,target,4,seconds,defender,side)
 plan.catchX=catchX
}
let queued=false,serveKind=1
function serve(which){
 if(phase!=='serve')return
 serveKind=which;stage('toss')
 const p=actors[server*3];act(p,'serve',.27)
 ball.vy=which===1?204:145;ball.vx=dir(server)*3
}
function serveHit(){
 const target=server?12+Math.random()*48:clamp([319,402,264][serveKind]+input()*46,217,456)
 const flightTime=[1.36,1.04,1.24][serveKind]
 send(server,target,flightTime,'serve')
 stage('play');spend(server,6)
}
function pass(side,p){
 if(!p.move||p.move==='serve')act(p,'receive',.31)
 spend(side,13);combo++
 const setter=p.i===1?2:side*3+1
 launch('pass',side,side?260:134,30,1.03,setter,side)
 if(!side)message('Receive',.45)
}
function setUp(side){
 const setter=actors[plan.player];act(setter,'block',.16,.08)
 launch('set',side,side?241:165,side?68:94,1.17,side*3,side)
 if(!side)age=0
}
function strike(side,manual){
 const target=side?(combo%4===0?118:Math.random()*81-31):clamp(367+input()*84,244,459)
 send(side,target,manual?.55:.57,'attack')
 spend(side,manual?21:13)
 if(manual)message('Spike!',.55)
}
function trigger(i){
 if(panel.open)return
 if(phase==='over'){restart();return}
 if(phase==='serve'){if(!server)serve(i);return}
 if(phase!=='play')return
 if(i===2&&plan.side===0&&['pass','set'].includes(plan.kind)&&me.move!=='spike'){
  queued=true
  if(plan.kind==='pass'||plan.left>.65)return
 }
 if(i===2&&me.move==='spike'){
  if(me.time<.83){me.swing=.24;me.time=Math.max(.47,me.time)}
  return
 }
 if(me.move&&me.time<.81||charge!==null)return
 if(i===0){act(me,'slide');me.slideDir=input()||Math.sign(ball.x-me.x)||1;spend(0,7)}
 if(i===1){
  if(near()){charge=0;act(me,'')}
  else act(me,'receive')
 }
 if(i===2){
  queued=false;act(me,'spike');me.swing=0
  me.goal=clamp((plan?.side===0?(plan.catchX??plan.x):ball.x)-11,LOW,NET-12)
  spend(0,6)
 }
}
function release(){
 if(charge===null)return
 const power=.23+.77*clamp(charge/settings.blockTime,0,1)
 charge=null;act(me,'block',0,power);spend(0,10*power)
}
function updateActors(dt){
 if(queued&&plan.side===0&&plan.kind==='set'&&plan.left<=.65)trigger(2)
 for(const p of actors){
  p.moving=false
  if(p.move){p.time+=dt*1000/times[p.move];if(p.time>=1)act(p,'')}
  if(phase!=='play')continue
  if(p===me){
   if(queued&&me.move!=='spike'&&!input()&&charge===null){
    move(me,154,175,dt);continue
   }
   if(charge!==null){charge=Math.min(settings.blockTime,charge+dt);continue}
   if(me.move==='slide'&&me.time<.47)me.x+=me.slideDir*dt*134
   else if(me.move==='spike'&&me.time<.48)move(me,me.goal,245,dt)
   else if(me.move!=='block')move(me,me.x+input()*200,me.move==='spike'?72:169,dt)
   me.x=clamp(me.x,-115,NET-9)
   me.swing=Math.max(0,(me.swing||0)-dt)
   continue
  }
  let goal=p.home
  if(plan.player===p.i){
   goal=(plan.catchX??plan.x)-dir(p.side)*9
   if(plan.kind==='set'&&plan.left<=.56&&p.move!=='spike')act(p,'spike',0,.63)
   if(plan.catchX!==undefined&&plan.left<.34&&!p.move)act(p,'receive')
  }else if(p.i===5&&plan.kind==='set'&&!plan.side){
   goal=211
   if(plan.left<.28&&!p.move)act(p,'block',0,combo%4===3?1.76:1)
  }
  move(p,goal,148,dt)
 }
}
function advance(dt){
 if(phase==='over')return
 clock+=dt;age-=dt
 if(phase==='point'){if(clock>1.55)prepare(server);return}
 if(phase==='serve'){
  if(server&&clock>1.25)serve(1)
  return
 }
 for(let side=0;side<2;side++)energy[side]=Math.min(100,energy[side]+dt*5)
 updateActors(dt)
 const bx=ball.x
 ball.x+=ball.vx*dt;ball.y+=ball.vy*dt-G*dt*dt/2;ball.vy-=G*dt
 trail.push([ball.x,ball.y]);if(trail.length>16)trail.shift()
 if(phase==='toss'){if(clock>=.56)serveHit();return}
 const {kind,side,player}=plan,p=actors[player]
 plan.left-=dt
 if(kind==='attack'){
  const blocker=side?actors[5]:me
  const height=blocker.move==='block'?sample('block',blocker.time,0)[1]*blocker.power/1.73:0
  if(height>2&&Math.abs(ball.x-(blocker.x+dir(side)*9))<13&&ball.y<=43+height&&ball.y>25&&Math.abs(blocker.x-NET)<49){
   send(side,NET+dir(side)*90,.51,'deflect');message('Block!',.55);return
  }
 }
 if((bx-NET)*(ball.x-NET)<=0&&ball.y<54){point(1-ball.last,'Net');return}
 if(ball.y<=4){
  const out=ball.x<LOW||ball.x>HIGH
  point(out?1-ball.last:ball.x<NET?1:0,out?'Out':'Masuk');return
 }
 if(kind==='pass'&&plan.left<=0){
  if(Math.abs(p.x-ball.x)<30)setUp(side)
  return
 }
 if(kind==='set'){
  if(side&&plan.left<=0){strike(1,false);return}
  if(!side){
   if(me.move==='spike'&&me.swing>0&&me.time>=.48&&me.time<.81&&Math.abs(me.x+13-ball.x)<28){
    const height=sample('spike',me.time,0)[1]/1.73+31
    if(Math.abs(height-ball.y)<24){me.time=.567/1.31;me.swing=0;strike(0,true);return}
   }
   if(plan.left<-.16&&ball.y<61&&ball.y>40){
    act(actors[2],'block',.32);send(0,333,1.01,'free');message('Bola bebas',.5)
   }
  }
  return
 }
 if(ball.vy>=0||ball.y>33)return
 if(!side){
  const slide=me.move==='slide'&&me.time<.72
  if((slide||me.move==='receive'&&me.time<.83)&&Math.abs(me.x+10-ball.x)<(slide?44:32)&&ball.y<(slide?17:31)){
   pass(0,me);return
  }
 }
 if(player!==0&&ball.y<=22&&Math.abs(p.x-ball.x)<25&&ball.y>=7){
  if(plan.solved)return
  plan.solved=true
  const chance=kind==='attack' ? .32+energy[side]*.004 : kind==='deflect' ? .25 : .97
  if(Math.random()<chance)pass(side,p)
 }
}
function paintBall(){
 const {x,y}=ball
 c.save();c.translate(x,36.5);c.scale(1,.33);disc(0,0,5,'#200d0055');c.restore()
 if(phase==='play'&&plan.catchX!==undefined){
  c.beginPath();c.ellipse(landX(),36.5,11,4,0,0,7);c.strokeStyle='#fffc';c.lineWidth=1.6;c.stroke()
 }
 for(let j=1;j<trail.length;j++){
  const [u,v]=trail[j-1],[w,z]=trail[j]
  c.beginPath();c.moveTo(u,36.5-v);c.lineTo(w,36.5-z);c.strokeStyle='rgba(255,98,159,'+(j/23)+')';c.lineWidth=j*.33;c.stroke()
 }
 c.save();c.translate(x,36.5-y);c.rotate(x*.07)
 disc(0,0,4.8,'#fbcb25','#352345')
 c.beginPath();c.arc(0,0,4.6,0,7);c.clip()
 for(let i=0;i<3;i++){
  c.rotate(Math.PI*2/3);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(2,-1,2,-6);c.lineTo(-5,-4);c.quadraticCurveTo(-4,0,0,0)
  c.fillStyle=['#fff','#343a94','#fff'][i];c.fill()
 }
 c.restore()
}
function drawPlayer(p){
 const sign=dir(p.side),size=p.size/1.73
 let t=p.move?p.time:clock*1.9%1;let id=p.move||(p.moving?'run':Math.abs(p.x-NET)<42?'guard':'ready')
 if(phase==='serve'&&p.i===server*3){id='serve';t=.27}
 if(p===me&&charge!==null)id='brace'
 
 const [pose,rise]=sample(id,t,clock*3+p.i)
 let up=rise*p.power
 if(id==='serve'&&serveKind===1)up=83*Math.max(0,1-((t-.58)/.25)**2)
 c.save();c.translate(p.x,36.5)
 c.save();c.scale(10,1.9);disc(0,0,1,'#210e0755');c.restore()
 c.save();c.scale(sign*size,-size);c.translate(0,up);athlete(p.i,pose,id,t);c.restore()
 label(p.name,0,9,5,'#241714')
 if(p===me){
  const y=-(pose[1]+up+30)*size
  poly('#92d8ff',-4,y,0,y+2,4,y,0,y+5)
  if(charge!==null){rect(-15,y-6,30,3,'#0009');rect(-15,y-6,30*charge/settings.blockTime,3,'#ffd557')}
 }
 c.restore()
}
function pill(text,x,y,w){
 c.fillStyle='#16131ddb';c.beginPath();c.roundRect(x-w/2,y-14,w,21,10);c.fill()
 label(text,x,y,10,'#ffe59a')
}
function overlay(){
 scoreboard();rect(418,14,13,8,'#f6ce18');label('10',424,20,6,'#433416')
 for(let side=0;side<2;side++){
  const x=side?456:392
  rect(x-6,31,12,9,'#f4f0ec');label(scores[side],x,38.7,8.5,'#111')
  const w=124*energy[side]/100
  rect(side?476:248,24,124,4,'#302b34')
  rect(side?476:372-w,24,w,4,energy[side]<24?'#ef4747':'#fff5d9')
 }
 disc(783,30,18.5,'#0009','#ffffff44');for(const x of [777,785])rect(x,22,4,16,'white')
 rect(759,51,49,9,'#0009');label('Pause',783,58,7)
 const serving=phase==='serve'&&!server
 const air=me.move==='spike'&&me.time<.82
 c.beginPath();c.roundRect(99,302,138,57,30);c.fillStyle='#10080566';c.fill();c.strokeStyle='#fff5';c.lineWidth=.8;c.stroke()
 disc(168+input()*43,330,24,'#ffffff17','#fff7')
 poly('#fff8',137,330,146,320,144,330,146,340);poly('#fff8',199,330,190,320,192,330,190,340)
 for(let j=0;j<3;j++){
  const x=602+81*j
  const icon=serving?'serve':j===1&&(near()||charge!==null)?'block':j===2&&air?'spike':'wide'
  clipCircle(icon,x,331,37)
  label(serving?j+1:['L','K','J'][j],x,306,8,'#fff')
 }
 if(phase==='serve')pill(server?'Servis lawan':'Pilih servis   •   1  /  2  /  3',424,69,168)
 else if(phase==='over'||phase==='point'){
  const end=phase==='over'
  rect(0,0,848,384,'#0e081a42')
  pill(end?(server?'KALAH':'MENANG'):'Poin  •  '+(server?'SMA Jisan':'Invictus')+'  ·  '+feedback,424,148,212)
  label(scores.join('   –   '),424,201,42)
  if(end)pill('Main lagi   •   Enter / ketuk layar',424,232,210)
 }else if(age>0)pill(feedback,424,69,164)
 else if(phase==='play'&&plan.side&&plan.kind==='set'&&near())pill(charge===null?'Tahan K untuk block':plan.left<.34?'Lepas K!':'Tahan…',424,69,150)
 else if(phase==='play'&&!plan.side){
  if(plan.kind==='set'||plan.kind==='pass')pill(air?(plan.left<.22?'SPIKE   •   J / Spasi':'Bersiap…'):queued?'Mengejar umpan…':'Jump   •   J / Spasi',424,69,160)
  else if(plan.player===0)pill(near()?'Blocking   •   K':'Receive   •   K',424,69,128)
 }
}
function drawMatch(){
 const scale=canvas.width/848
 c.setTransform(scale,0,0,scale,0,0);c.imageSmoothingQuality='high'
 rect(0,0,848,384,'#633324')
 const zoom=1.16
 view=[424,237,zoom,0]
 c.save();c.translate(424,237);c.scale(zoom,zoom);c.translate(-camera,0)
 wall();floor()
 for(const i of [1,4,5,2,3,0])drawPlayer(actors[i])
 net();paintBall();c.restore()
 overlay()
}
function pauseGame(){if(!panel.open){resetInputs();panel.showModal()}}
$('#menu').onclick=pauseGame
$('#ok').onclick=()=>panel.close()
$('#resetGame').onclick=()=>{restart();panel.close()}
window.onkeydown=e=>{
 if(panel.open||e.repeat)return
 if(e.code==='Escape'||e.code==='KeyP'){e.preventDefault();pauseGame();return}
 if(phase==='over'&&e.code==='Enter'){restart();return}
 if(['Space','ArrowRight','ArrowLeft'].includes(e.code))e.preventDefault()
 keys.add(e.code)
 const i={KeyL:0,KeyK:1,KeyJ:2,Space:2,Digit1:0,Digit2:1,Digit3:2}[e.code]
 if(i!==undefined)trigger(i)
}
window.onkeyup=e=>{keys.delete(e.code);if(e.code==='KeyK'||e.code==='Digit2')release()}
function coords(e){
 const r=canvas.getBoundingClientRect()
 return [(e.clientX-r.left)*848/r.width,(e.clientY-r.top)*384/r.height]
}
canvas.onpointerdown=e=>{
 if(panel.open)return
 if(phase==='over'){restart();return}
 const [x,y]=coords(e)
 canvas.setPointerCapture(e.pointerId)
 if(x<285&&y>245){touch.set(e.pointerId,'stick');axis=clamp((x-168)/42,-1,1);return}
 for(let i=0;i<3;i++)if(Math.hypot(x-602-i*81,y-331)<41){touch.set(e.pointerId,i);trigger(i);return}
}
canvas.onpointermove=e=>{if(touch.get(e.pointerId)==='stick')axis=clamp((coords(e)[0]-168)/42,-1,1)}
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
 const k=touch.get(e.pointerId);touch.delete(e.pointerId)
 if(k==='stick')axis=0
 if(k===1)release()
}
window.addEventListener('blur',()=>{resetInputs();if(phase==='play'||phase==='toss')pauseGame()})
let last=0,acc=0
function loop(now){
 const dt=Math.min(.1,Math.max(0,(now-last)*.001));last=now
 if(!panel.open){
  acc+=dt
  while(acc>=1/120){advance(1/120);acc-=1/120}
  camera+=(clamp((ball.x+NET)*.5,118,277)-camera)*(1-Math.exp(-dt*5))
  drawMatch()
 }
 requestAnimationFrame(loop)
}
Promise.all('wide block center serve spike left hurt receive defense attack'.split(' ').map(async id=>{
 const im=new Image();im.src=typeof images==='undefined'?'assets/'+id+'.png':images[id];await im.decode();A[id]=im
})).then(()=>{restart();requestAnimationFrame(loop)})

