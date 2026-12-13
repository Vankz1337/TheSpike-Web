const roster=[
 ['Vankz',1,'#79bed9'],['Ahyeon',.94,'#fff5e7'],['Yamadera',1.06,'#24353d'],
 ['Young Sup',.97,'#493551'],['Jeongbin',1,'#83a45a'],['Kim Jisan',1.04,'#678441']
]
const layouts=[
 [74,-8,162,231,318,407],[-186,46,126,239,329,405],[94,16,43,238,306,624],
 [149,42,185,223,305,392],[146,63,14,217,288,401]
]
function athlete(i,a,state,t){drawRig(c,appearances[i],a,state,t)}
let cursor=0,lastTime=performance.now(),rate=1,still=false,motion=''
const cast=$('#cast'),poseMenu=$('#pose'),detail=$('#detail'),seek=$('#seek')
function showMove(id){
 cast.checked=true
 if(!detail.checked&&(cam.selectedIndex===2||cam.selectedIndex===1&&id!=='serve'))preset(3)
 motion=id;cursor=0;still=false;poseMenu.value=id;lastTime=performance.now();paint()
}
function pausePose(){still=!still;lastTime=performance.now();paint()}
function team(){
 if(!cast.checked)return
 const m=cam.selectedIndex
 for(let i of [1,2,3,4,5,0]){
  const [name,size]=roster[i]
  const active=i===0,blocking=motion==='block'&&m===3
  const pos=layouts[m][blocking&&i===0?2:blocking&&i===2?0:i]
  const idle=m===1&&active||m===2&&i===5?'tall':(i===2&&m===3&&!blocking||active&&m===4)?'guard':'ready'
  const state=active&&motion?motion:idle
  let [a,lift]=sample(state,cursor,elapsed*.003+i*1.4)
  c.save();c.translate(pos,36.5)
  c.save();c.scale(10-lift*.025,1.7);disc(0,0,1,'rgba(40,18,11,'+(.35-lift*.002)+')');c.restore()
  const scale=size/1.73
  c.save();c.scale(i<3?scale:-scale,-scale);c.translate(0,lift);athlete(i,a,state,cursor);c.restore()
  if(hud.checked){
   label(name,0,7.4,4.8,'#32170e')
   if(active){
    const y=-scale*(a[1]+15.6*Math.cos(a[2]*rad)+lift+24)
    poly('#96ccff',-4,y-1,0,y+1,4,y-1,0,y+3.5)
   }
  }
  c.restore()
 }
}
let followPose=false
$('#focusPose').onclick=()=>{
 followPose=!followPose
 $('#focusPose').setAttribute('aria-pressed',String(followPose))
 $('#focusPose').textContent=followPose?'Penuh':'Dekat'
 paint()
}
function inspect(){
 const state=motion||'tall',[a,lift]=sample(state,cursor,elapsed*.003)
 const jumping=state==='block'||state==='spike',zoom=followPose&&jumping?4.18:state==='spike'?1.34:jumping?1.88:4.15
 rect(0,0,848,384,grad(0,384,'#26262a','#5b5550','#8e7157'))
 c.save();c.translate(424,319+(followPose&&jumping?zoom*lift:0));c.scale(zoom,-zoom)
 c.save();c.scale(14,1.05);disc(0,0,1,'#17131d42');c.restore()
 c.translate(0,lift);athlete(+$('#model').value,a,state,cursor);c.restore()
 label(roster[+$('#model').value][0].toUpperCase(),104,32,14,'#ffe4a2')
 label(poseMenu.selectedOptions[0].text,104,49,9)
 disc(783,30,18,'#0006','#fff6');for(let x of [777,785])rect(x,22,4,16,'white')
}
