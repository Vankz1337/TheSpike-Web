let previous=0,elapsed=0
poseMenu.onchange=()=>showMove(poseMenu.value)
cast.onchange=()=>{if(!cast.checked)detail.checked=false;paint()}
detail.onchange=()=>{if(detail.checked)cast.checked=true;paint()}
$('#hold').onclick=pausePose
$('#slow').onclick=()=>{rate=rate===1?.5:rate===.5?.25:1;$('#slow').textContent=rate+'×'}
seek.oninput=()=>{cursor=+seek.value/1000;still=true;paint()}
// The supplied recordings use 30 frames per second. Keep the final partial interval accessible.
function stepFrame(dir){
 const count=(times[motion]||2000)*.03
 const frame=dir>0?Math.floor(cursor*count+1e-7)+1:Math.ceil(cursor*count-1e-7)-1
 cursor=Math.min(1,Math.max(0,frame/count))
 still=true;paint()
}
$('#prevFrame').onclick=()=>stepFrame(-1)
$('#nextFrame').onclick=()=>stepFrame(1)
window.addEventListener('keydown',e=>{
 if(panel.open||!detail.checked||!['ArrowLeft','ArrowRight'].includes(e.key))return
 e.preventDefault();stepFrame(e.key==='ArrowRight'?1:-1)
})
function tick(now){
 const dt=Math.max(0,Math.min(now-lastTime,90));lastTime=now
 $('#transport').hidden=!detail.checked;$('#focusPose').hidden=!flight[motion]
 if(!panel.open&&!document.hidden){
  if(!still){elapsed+=dt*rate;cursor=(cursor+dt*rate/(times[motion]||2000))%1}
  if(detail.checked){
   const ms=cursor*(times[motion]||2000)
   $('#stamp').textContent='F'+String(Math.round(ms*.03)).padStart(2,'0')+' · '+Math.round(ms)+' ms'
   seek.value=cursor*1000;$('#hold').textContent=still?'Putar':'Jeda'}
  if(now-previous>=15&&((cast.checked&&!still)||bar.selectedIndex>=4)){paint();previous=now}
 }
 requestAnimationFrame(tick)
}
Promise.all('wide block center serve spike left hurt receive defense attack'.split(' ').map(async id=>{let im=new Image();im.src='assets/'+id+'.png';await im.decode();A[id]=im})).then(()=>{paint();requestAnimationFrame(tick);$('aside').className='show';setTimeout(()=>$('aside').className='',2600)})

$('#model').onchange=()=>{detail.checked=true;cast.checked=true;paint()}
