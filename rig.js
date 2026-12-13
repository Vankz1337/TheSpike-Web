// Positive Y points up. Track pelvis, trunk angle, ankle targets, upper-arm and
// forearm angles measured clockwise from down towards forward, head tilt.
// The latest reference is 403 x 686. 9.5 source pixels = 1 rig unit.
const poses={
 tall:[0,33.58,.2,4.7,3.3,-6.2,2.4,5,8,-16,17,0],
 ready:[-2,26,56,7.5,2.6,-12,5.5,-4,1,8,12,-8],
 guard:[-4,23,32,6,2.4,-11,2.4,47,146,36,131,13],
 load:[-6,17,54,7,2.4,-10,2.4,-32,-47,-50,-68,5],
 plant:[-4,22,35,7,2.4,-8,2.4,1,53,-5,19,14],
 rise:[0,31,5,5,2.4,-5,2.4,93,139,67,121,21],
 draw:[0,31,-12,1,3,-14,10,80,85,-36,-6,25],
 bow:[0,31,-27,-6,10,-18,15,166,177,-86,-216,34],
 tuck:[0,31,-26,-13,24,-16,32,168,171,-91,-214,27],
 cock:[0,31,-18,-10,10,-16,11,82,79,-108,-221,17],
 hit:[0,31,3,2,6,-8,6,24,44,-192,-191,18],
 sweep:[0,30,36,24,15,4,2.6,-45,22,-269,-288,-11],
 follow:[0,29,47,26,24,-3,3,-60,-75,-319,-355,-16],
 drop:[0,31,22,5,4,-9,6,-36,-38,-386,-395,-7],
 settle:[0,31,26,7,2.4,-17,13,-19,-5,-37,-29,-9],
 land:[-4,20,45,7,2.4,-9,2.4,10,33,-21,-12,-14],
 brace:[-6,17,41,6,2.4,-11,2.4,20,120,16,98,18],
 push:[0,31,7,5,2.4,-6,2.4,139,168,123,159,24],
 block:[0,31,-3,4,2.6,-8,3,165,160,167,159,20],
 press:[0,31,5,6,2.9,-7,3,159,151,157,150,12],
 down:[0,31,7,5,2.4,-6,2.4,133,148,123,135,6],
 sink:[-4,23,59,7.6,2.5,-12,5.5,9,20,17,32,-6],
 dig:[-5,21.5,55,7.5,2.4,-13,5,41,42,41,43,-4],
 extend:[-3,30,35,7.5,2.4,-14,6.5,116,117,116,117,12],
 recover:[-3,26,40,7.5,2.4,-13,5.5,60,60,60,60,8],
 toss:[-1,31,-8,5,2.4,-8,2.4,100,124,-46,-145,24],
 dive:[-5,7,80,-31,14,-32,3,85,89,46,86,1],
 stride:[0,28,24,17,5,-20,12,-72,-119,41,104,3],
 pass:[0,28,19,-5,15,0,2.4,8,65,0,60,4]
}
function swapStride(v){return [...v.slice(0,3),...v.slice(5,7),...v.slice(3,5),...v.slice(9,11),...v.slice(7,9),v[11]]}
const times={run:530,serve:1800,spike:1310,block:920,receive:900,slide:1400}
const flight={spike:[205,1010,115],block:[99,710,53]}
function track(id,keys){return keys.map(([ms,k])=>[ms/times[id],k])}
Object.assign(poses,{
 coil:[-3,28,29,5,2.4,-6,2.4,-16,-34,-35,-55,6],
 launch:[-2,31,16,5,2.5,-6,3,98,116,83,98,18],
 stretch:[0,32,-4,4,4,-7,6,156,167,148,157,21],
 draw:[0,31,-10,3,4,-11,9,167,175,113,132,23],
 bow:[0,31,-22,-4,13,-15,18,160,154,-69,-184,29],
 cock:[0,31,-22,-11,20,-17,22,130,114,-98,-207,21],
 whip:[0,31,-4,-7,14,-14,16,81,77,-150,-204,12],
 hit:[0,31,21,7,10,-6,14,2,35,-235,-266,0],
 sweep:[0,31,26,14,12,-6,9,-28,19,-279,-301,-8],
 follow:[0,31,10,19,18,-12,7,-44,-59,-319,-285,-9],
 float:[0,31,19,22,17,-9,9,-50,-67,-353,-383,-12],
 drop:[0,31,16,11,6,-9,6,-33,-41,-380,-404,-9],
 reachFloor:[0,31,15,6,3,-6,3,-15,-24,-374,-385,-5],
 touch:[0,31,19,6,2.4,-6,2.4,-8,9,-11,-6,0],
 land:[-4,21,48,6,2.4,-6,2.4,5,30,0,19,-6],
 settle:[-2,28,25,6,2.4,-6,2.4,0,11,-13,9,-4],
 drive:[-2,26,23,6,2.4,-9,2.4,89,155,78,143,22],
 push:[0,31,4,4,3,-6,4,148,167,141,155,20],
 block:[0,32.6,-6,3,3.5,-5,4,167,158,165,150,18],
 press:[0,33,2,3,3.8,-4,4.2,158,145,159,142,13],
 lower:[0,31,6,4,3,-7,4,93,143,84,141,14],
 contact:[0,31,13,6,2.4,-9,2.4,56,134,45,129,10],
 sink:[-4,24,54,7.4,2.7,-12,5.8,22,22,22,22,-6],
 dig:[-4,23,48,7.4,2.7,-12,5.8,51,51,51,51,-4],
 platform:[-4,25,44,7.4,2.7,-12,5.8,73,73,73,73,0],
 liftArms:[-3,28,38,7.4,2.7,-13,6.1,97,97,97,97,6],
 returnArms:[-3,28,41,7.4,2.7,-13,6,68,68,68,68,0]
})
// 01-44-16 at 30 fps, origin 02.100. Hip, shoulder and knee centers in rig units.
// Upper arm and forearm angles are independent of bone length.
const receiveFrames=[
 // frame, pelvis XY, shoulder XY, elbow/wrist directions, head, knees XY
 [0,-2,26,9.34,34.63,4,7,-8,9.7,15.2,.4,9],
 [6,-2,26,9.34,34.63,4,7,-8,9.7,15.2,.4,9],
 [7,-4.6,20.3,7.6,28.1,42,40,-6,10,14,0,7.5],
 [8,-4.2,21,7.9,29.4,49,52,-5,10,14,0,7.7],
 [9,-3.6,23,8.1,31.4,57,59,-4,9.8,14.5,.2,8.5],
 [10,-3,24,8.7,32.8,66,66,0,9.6,15,.3,9.6],
 [11,-2.6,25.6,9,34,74,72,1,9.5,15.3,.3,10],
 [12,-2.2,27,9.2,36,83,81,4,9.5,15.8,.4,11],
 [13,-2,27.6,9.3,37,90,90,5,9.4,16,.3,11.5],
 [14,-1.5,28.8,9.4,38.7,99,100,8,9,16.5,0,12],
 [15,-1,30,9.5,40.3,108,109,10,8.5,17,-.6,13.5],
 [16,-.7,31.2,9.5,42,116,118,12,7.9,17.5,-1.3,14.4],
 [17,0,32,9.3,43,119,119,12,7,18,-2,15],
 [21,0,32,9.3,43,119,119,12,7,18,-2,15],
 [22,-2,26,9.34,34.63,4,7,-8,9.7,15.2,.4,9],
 [27,-2,26,9.34,34.63,4,7,-8,9.7,15.2,.4,9]
]
receiveFrames.forEach(([frame,x,y,s,h,b,d,look],i)=>{
 const lean=Math.atan2(s-x,h-y)*180/Math.PI
 poses['receive'+i]=[x,y,lean,7.3,4,-11.5,5.5,b,d,b,d,look]
})
const sequences={
 run:[[0,poses.stride],[.25,poses.pass],[.5,swapStride(poses.stride)],[.75,swapStride(poses.pass)],[1,poses.stride]],
 // Seconds relative to 15.90 in 22-46-24. The blocker leaves the ground first.
 spike:track('spike',[[0,'tall'],[80,'coil'],[157,'load'],[195,'plant'],[223,'launch'],[274,'stretch'],[331,'draw'],[405,'bow'],[467,'tuck'],[500,'cock'],[534,'whip'],[567,'hit'],[603,'sweep'],[665,'follow'],[765,'float'],[870,'drop'],[974,'reachFloor'],[1010,'touch'],[1078,'land'],[1160,'settle'],[1310,'tall']]),
 block:track('block',[[0,'guard'],[57,'brace'],[92,'drive'],[123,'push'],[177,'block'],[246,'press'],[395,'press'],[498,'block'],[572,'down'],[651,'lower'],[710,'contact'],[791,'brace'],[920,'guard']]),
 receive:receiveFrames.map(([frame],i)=>[frame/27,'receive'+i]),
 serve:[[0,'tall'],[.27,'toss'],[.49,'bow'],[.58,'hit'],[.73,'sweep'],[.9,'tall'],[1,'tall']],
 slide:[[0,'ready'],[.24,'sink'],[.41,'dive'],[.7,'dive'],[.85,'sink'],[1,'ready']]
}
const rad=Math.PI/180
function sample(id,t,phase){
 const key=sequences[id]
 if(!key){
  const a=poses[id].slice(),b=.22*Math.sin(phase)
  a[1]+=b;a[2]+=b*2;a[11]-=b*3
  a.keys=[[id,1]];return [a,0]
 }
 let j=1;while(j<key.length-1&&t>key[j][0])j++
 const [l,v]=key[j-1],[r,w]=key[j],u=(t-l)/(r-l)
 const a=poses[v]||v,b=poses[w]||w
 const smooth=u*u*(3-2*u)
 const f=flight[id]||id==='receive'?smooth*.32+u*.68:smooth
 const values=a.map((n,i)=>{
  let delta=b[i]-n
  if(i>=7&&i<=10)delta=((delta+900)%360)-180
    return n+delta*f
 })
 values.keys=[[v,1-f],[w,f]]
 const [start,end,height]=flight[id]||[0,1,0]
 const g=Math.max(0,Math.min(1,(t*times[id]-start)/(end-start)))
 return [values,4*g*(1-g)*height]
}
// Master model in the 403 x 686 coordinate system of the profile reference.
// Only this file describes contours. Each part is rigidly anchored to two joints.
const appearances=[
 {hair:'fringe',kit:'gold',shoes:'black'},
 {hair:'tail',kit:'ruby',shoes:'white'},
 {hair:'crop',kit:'ruby',shoes:'black'},
 {hair:'fringe',kit:'violet',shoes:'plum',number:15},
 {hair:'crop',kit:'violet',shoes:'green'},
 {hair:'fringe',kit:'violet',shoes:'green'}
]
const kits={
 violet:{body:['#272025','#44363a','#2c2427'],edge:'#993477',light:'#c95b9f',sleeve:'#362a30'},
 gold:{body:['#26242a','#514945','#29282d'],edge:'#f9be2a',light:'#ffdc6f',sleeve:'#ffc436'},
 ruby:{body:['#6e0c31','#e00849','#a00033'],edge:'#292029',light:'#fd4567',sleeve:null}
}
const shoeColors={black:['#222329','#ebebeb','#3d3d42'],white:['#eee7df','#bbac98','#fff'],plum:['#682551','#55878a','#ac5083'],green:['#424933','#acbb6d','#748854']}
const cachedPaths=new Map()
// Cache each articulated vector layer separately at 4× design resolution.
const layerCache=new Map()
const bounds={
 hair:[95,82,150,116,.77],head:[166,100,72,84,.55],
 body:[142,175,110,170,.96],upper:[120,175,75,138,.87],
 fore:[119,276,94,142,.58],thigh:[135,308,85,235,.86],
 calf:[118,490,78,144,.65],shoe:[108,590,110,75,.88]
}
function modelArt(ctx,style){
 if(typeof document==='undefined'||!ctx.drawImage)return pathsFor(ctx,style)
 const result={}
 for(const [name,[x,y,w,h,r]] of Object.entries(bounds)){
  result[name]=(...args)=>{
   const variant=name==='hair'?style.hair:name==='shoe'?style.shoes:style.kit+'-'+style.number
   const key=[name,variant,...args].join(':')
   let layer=layerCache.get(key)
   if(!layer){
    const make=()=>{let el=document.createElement('canvas');el.width=w*4;el.height=h*4;return el}
    const src=make(),pen=src.getContext('2d')
    pen.scale(4,4);pen.translate(-x,-y)
    pathsFor(pen,style)[name](...args)
    layer=make()
    const out=layer.getContext('2d')
    if('filter' in out){out.filter='blur('+4*r+'px)';out.drawImage(src,0,0)}
    else {
     for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){
      out.globalCompositeOperation='lighter';out.globalAlpha=.04;out.drawImage(src,i*2*r,j*2*r)
     }
    }
    layerCache.set(key,layer)
   }
   ctx.drawImage(layer,x,y,w,h)
  }
 }
 return result
}
function pathsFor(ctx,style){
 const k=kits[style.kit],skin='#ffe1ca',dark='#292829'
 function G(x,y,X,Y,...colors){
  const g=ctx.createLinearGradient(x,y,X,Y)
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g
 }
 function p(d,fill){
  if(!cachedPaths.has(d))cachedPaths.set(d,new Path2D(d))
  ctx.fillStyle=fill;ctx.fill(cachedPaths.get(d))
 }
 function head(){
  p('M187 162 C181 161 175 149 180 144 L177 130 L203 111 Q220 113 222 139 L222 146 Q223 149 228.2 154 Q229 155 225 157 Q223.5 159 224.4 162 L222 171 Q221.5 175 217.5 174 L205 173 Q195 170 187 162Z',G(183,147,223,147,'#f7c9aa',skin,'#ffe6d0'))
  p('M180 146 C176 151 183 161 188 161 L192 155 Q186 143 180 146Z',G(179,148,187,157,'#ffead3','#ffdfc4','#f5c6a2'))
  p('M181 154 Q178 145 184 150 L187 155 Q182 151 184 157Z','#dfab8935')
  p('M181 151 Q181 147 185 151 L190 158 Q184 157 181 151Z','#fcd8ba')
  p('M202 170 Q205 173 215 173 L205 174Z','#cf8f6910')
  p('M219 145 Q221 146 222.7 145 L221.3 148Z','#9d7560')
  p('M206 169 Q210 172 218 174 L204 174Z','#da987d16')
 }
 function hair(){
  const ink='#211d20'
  if(style.hair==='tail')p('M164 122 C140 119 147 170 103 189 Q139 192 163 154 L181 134Z',ink)
  // Nape, temple and the curved outer mass.
  p('M189 171 Q184 166 180 165 L181 169 Q177 168 174 164 L174 168 Q167 165 165 157 L165 163 Q159 158 158 149 L157 154 Q154 150 154 144 L152 146 Q152 132 158 124 L153 126 Q158 113 176 104 C189 100 198 94 213 103 L225 111 L229 112 L227 114 Q229 121 234 123 L230 124 Q233 134 228 144 Q231 133 227 128 Q227 138 220 143 Q224 135 218 124 Q213 125 210 123 C209 131 211 139 217 143 Q211 142 207 136 Q207 145 213 150 Q206 149 201 140 Q201 149 208 155 Q202 154 197 147 Q197 154 202 161 Q194 158 190 149 L192 156 Q187 151 184 147 C180 143 176 149 182 156 Q186 161 192 162 L189 164 L191 169Z',G(190,99,182,167,'#30292a','#42383a','#524447','#30292c','#201d20','#1a181a'))
  p('M155 151 Q154 134 171 125 Q166 131 165 139 L177 131 Q167 144 166 154 L171 149 Q167 156 170 163 Q160 154 162 144Z M170 159 Q171 147 180 139 Q174 153 184 164 L178 160 L179 166Z',G(163,132,179,162,'#52474a','#30292d','#1e1a1d'))
  p('M154 128 Q164 108 182 105 Q169 110 166 120 Q175 107 190 103 Q183 110 181 124 L179 118 Q169 130 159 131 L163 125 L153 141 Q155 133 160 126Z',G(175,106,170,133,'#272124','#574649','#584e51','#352c2f'))
  p('M181 140 C172 124 180 106 194 101 C185 109 184 119 186 127 Q187 113 198 102 Q192 118 197 131 Q197 109 206 103 L214 108 Q202 116 203 130 Q196 139 194 126 Q190 134 194 146 Q186 139 185 130 Q182 134 181 140Z',G(194,100,190,145,'#272427','#41373a','#58494c','#473d40','#292427'))
  p('M205 104 C216 105 224 113 226 118 Q223 115 218 115 Q222 118 223 126 Q220 122 218 123 L210 123 Q207 127 208 134 Q203 123 205 116 L202 120 Q201 111 205 104Z',G(206,109,220,127,'#443a3c','#211c1f','#151416','#352d30'))
  p('M173 114 Q162 127 160 136 Q162 124 173 114ZM181 107 Q174 115 173 125 Q172 114 181 107ZM192 102 Q179 114 185 135 Q176 116 192 102ZM200 101 Q190 114 197 139 Q187 116 200 101ZM206 105 Q199 116 202 138 Q195 114 206 105Z','#19161b73')
  // Fine irregular highlight along the change in direction of the hair.
  p('M157 123 Q161 118 167 117 L163 122 L166 121 L161 126Z M169 120 Q175 117 179 121 L176 125 L174 123 L172 125Z M179 121 L182 120 L181 128 L179 125Z M185 120 Q186 120 190 122 L191 128 L187 126Z M193 120 L196 119 L195 126 L194 124Z M197 122 L202 119 L201 125 L198 127Z M205 118 L208 114 L208 121 L206 123Z M218 112 L224 115 L224 118Z',G(181,116,180,128,'#bca1a322','#b09fa879','#e0c8c946','#90767710'))
  p('M179 140 Q175 149 181 157 Q174 153 179 140ZM184 131 Q184 144 192 154 Q181 146 184 131ZM191 135 Q194 150 201 157 Q191 151 191 135ZM199 132 Q202 147 207 154 Q198 147 199 132ZM204 126 Q206 142 212 149 Q203 141 204 126ZM215 110 Q230 116 227 139 Q226 119 215 110Z','#18161988')
  p('M154 137 C158 125 167 121 175 117 Q168 123 166 129 L171 126 Q160 139 157 147 Q156 143 159 134Z M169 141 Q178 134 179 121 Q181 136 169 141Z M186 112 C181 122 187 138 189 143 Q179 132 186 112Z M201 106 C196 116 195 131 200 140 Q193 132 194 122 Q194 113 201 106Z',G(174,111,175,145,'#e5d1cf10','#dacdcc2f','#a3909508'))
  p('M159 141 Q153 140 153 151 Q156 145 159 144Z M163 149 Q160 153 165 164 Q165 158 168 155Z M171 152 Q170 163 180 169 L175 157Z M182 158 Q186 163 192 164 L188 166 L188 173 Q184 166 182 158Z M220 112 Q226 118 231 115 L228 117 L233 122 L227 120Z M224 131 Q225 142 220 148 L223 141Z','#211e21cc')
  p('M157 130 Q165 117 175 114 Q163 123 157 130Z M174 134 Q178 118 185 112 Q180 118 174 134Z M181 121 Q178 128 181 138 Q176 129 181 121Z M189 110 Q183 120 190 139 Q181 119 189 110Z M197 113 Q194 120 198 130 Q192 121 197 113Z M210 106 Q216 109 220 117 Q214 110 210 106Z','#eedfdb38')
  p('M183 138 Q186 152 194 157 Q188 155 184 146Z M200 139 Q203 150 210 154 Q202 152 200 139Z M194 145 Q197 154 201 161 Q195 157 194 145Z M157 135 Q151 141 154 152 L156 146Z M223 112 Q228 118 230 127 L226 122Z','#201b1fc0')
  p('M154 135 Q156 131 157 126 Q152 132 154 138Z M159 147 Q157 152 161 155 L160 148Z M167 157 Q167 162 171 166 L169 158Z M185 146 Q184 153 188 156 L187 150Z M192 147 Q191 154 197 157 Q194 154 192 147Z M202 141 Q204 149 210 150 Q204 147 202 141Z M213 125 Q211 134 217 139 Q212 133 213 125Z M225 122 Q232 132 227 144 Q231 129 225 122Z','#242022af')
  p('M220 119 C224 127 221 131 218 137 Q225 131 225 123Z M222 141 Q227 135 226 128 Q229 136 222 145Z M186 144 Q188 153 195 156 Q189 155 185 149Z M197 146 Q200 154 206 156 Q201 155 197 151Z','#292426')
  if(style.hair==='crop')p('M157 122 Q160 100 181 101 L195 90 L194 98 Q212 96 225 111 Q208 106 191 114 Q181 107 157 122Z',ink)
 }
 function body(){
  const purple=style.kit==='violet'
  const silhouette='M164 331 Q163 328 167 320 L169 309 L170 296 Q172 275 165 247 L153 219 C149 199 161 186 179 184 Q192 184 214 184 C241 187 244 214 235 248 Q234 268 235 287 L236 304 Q236 326 238 331 C220 337 195 335 183 332 Q171 329 164 331Z'
  p(silhouette,G(164,272,239,268,...(purple?['#1a1619','#31282b','#3a3132','#393131','#382f30','#20191e']:k.body)))
  p('M164 237 Q166 196 175 188 L179 184 Q201 182 214 184 Q239 190 238 213 C233 224 227 245 208 242 Q182 240 164 237Z',G(185,183,185,246,'#bba1a01a','#eed1cd22','#fff3d612','#0a05091b','#05040584'))
  p('M227 197 C238 209 234 227 222 235 L206 237 Q220 232 224 226 Q232 218 227 197Z',G(222,206,230,237,'#16101500','#24191a37','#0f0a0ca4'))
  p('M166 244 Q179 231 193 236 T231 233 Q229 241 230 247 Q192 241 185 245 L170 260Z',G(187,232,185,250,'#0d080a00','#0c080a56','#0d080a00'))
  p('M166 242 Q175 264 170 303 L164 330 L182 325 C169 304 189 268 184 246Z',G(169,265,189,265,'#0b080b88','#130d114a','#21181d00'))
  p('M171 265 Q200 268 225 265 Q192 269 171 265Z','#1e151675')
  p('M170 296 Q197 299 227 288 Q226 290 220 299 Q198 305 170 296Z',G(193,290,195,304,'#130f1300','#1b14174e','#ffe3db0e'))
  if(style.kit==='gold')p('M166 253 L214 277 L175 251 L208 254 L235 238 L229 290 L210 282 L196 319 L172 284 L193 292Z','#ffffff1d')
  p('M182 239 C190 252 194 284 194 304 L195 334 L185 332 C192 289 186 256 182 239Z',G(185,270,194,269,k.edge,k.light,k.edge))
  p('M232 232 Q231 270 238 332 L232 333 C226 286 225 253 232 232Z',G(227,267,235,266,k.edge,k.light,k.edge))
  p('M166 320 Q180 302 203 303 C194 313 211 309 227 306 C209 320 181 319 166 326Z',G(183,302,188,323,'#00000000','#24191e26','#07050787','#06030600'))
  p('M168 310 Q179 301 201 308 Q172 305 168 317Z M166 325 Q183 319 198 322 Q178 322 167 333Z M196 328 Q220 317 236 315 L236 319 Q210 323 196 328Z',G(182,303,190,330,'#110a0c6e','#190f1299','#190f1230'))
  p('M176 322 Q204 319 212 314 Q209 320 197 323 Q184 321 176 322Z M197 328 Q213 319 231 322 L235 326 Q216 324 197 328Z M177 307 Q186 305 200 310 Q185 308 177 307Z','#fae2d710')
  p('M169 312 Q189 299 210 309 L233 300 L235 331 Q208 337 166 333Z',G(197,302,200,335,'#160b1100','#10081024','#120b112e','#f7c4bd08'))
  p('M165 333 Q172 321 184 323 L190 306 Q203 316 233 311 L236 330 Q214 335 165 333Z',G(186,312,187,333,'#170a1000','#1d101452','#180c1000'))
  p('M166 323 Q189 329 212 323 Q225 322 238 317 L238 330 Q219 337 187 332 Q175 329 165 332Z',G(206,320,207,335,'#1a0f1600','#24191f33','#130f1569'))
  p('M177 184 C178 200 192 204 200 203 Q217 203 217 185Z',G(185,184,184,205,k.edge,k.light,k.edge,'#271920'))
  p('M183 184 L212 184 Q212 200 194 196 Q183 194 183 184Z',skin)
  if(style.kit==='gold')p('M179 184 L184 184 L195 196 L187 207Z M212 184 L217 185 L211 205 L201 197Z',G(181,184,192,207,k.light,k.edge))
  if(style.number===15){
   p('M175 226 L182 222 H184 L185 243 L181 244 L180 228 L176 230Z M188 222 L199 223 L199 226 L191 225 L191 230 C204 226 204 249 187 243 L187 239 C199 245 200 230 187 235Z',G(178,222,180,244,'#fff6ed','#e8e2dc','#fff9ef','#ae9c9c'))
  }
 }
 function sleeve(far){
  if(!k.sleeve)return
  const gold=style.kit==='gold'
  const shape='M135 244 C143 220 143 202 159 193 Q174 184 180 203 Q181 224 167 253Z'
  p(shape,G(141,213,179,223,gold?'#d59823':'#231e21',k.sleeve,gold?k.sleeve:'#4d4142',k.sleeve))
  p(shape,G(160,195,153,246,'#24191c00','#edbfc008','#27151c18','#130910a8'))
  p('M138 236 Q155 246 171 245 L169 249 Q152 249 138 236Z','#0602086e')
  p('M137 239 Q156 245 170 246 L168 252 L135 244Z',gold?dark:G(138,239,167,249,k.edge,k.light,k.edge))
 }

 function upper(far){
  p('M130 295 C130 270 139 239 148 210 Q158 192 176 208 C184 216 168 258 151 295 Q145 305 130 295Z',G(132,277,157,281,far?'#edc09f':'#efbc9d',far?'#ffd9b4':skin,far?'#ffd9b4':skin))
  sleeve(far)
 }
 function fore(far,open){
  p('M130 294 Q141 290 151 294 C160 316 165 346 176 373 L162 379 C153 354 136 317 130 301Z',G(131,301,151,294,far?'#edc09f':'#f6ceaf',far?'#ffd9b4':skin,far?'#ffd9b4':skin))
  if(open==='platform'){
   p('M162 374 Q163 384 169 390 L176 393 Q182 392 183 387 L181 380 L175 370Z',far?'#ffd9b4':skin)
   return
  }
  if(far&&!open){p('M162 373 L175 370 Q184 391 181 415 L172 398 L164 388Z','#ffdbb6');return}
  if(open){
   p('M162 375 Q161 383 171 394 L189 386 L176 370Z M169 391 L179 404 Q182 406 181 401 L175 390 L187 402 Q191 403 189 399 L180 387 L195 397 Q199 396 195 393 L185 383 L197 388 Q201 387 198 384 L183 377Z',skin)
  }else p('M162 374 Q162 390 171 400 Q173 401 174 396 Q181 402 190 404 Q195 405 192 399 Q185 384 175 370Z',far?'#ffd9b4':skin)
 }
 function thigh(far){
  p('M156 393 Q180 376 206 390 C207 410 198 442 183 510 Q172 531 145 507 Q156 456 156 393Z',G(166,410,164,488,far?'#d29c7c':'#e5ae94',far?'#f5caa5':skin,far?'#ffdab4':skin,far?'#ffe1c4':skin))
  p('M153 415 C152 392 152 347 168 329 C183 322 210 330 207 368 L201 424Z',G(152,372,206,372,far?'#181519':'#30262c',far?'#211d20':'#483a3c',far?'#191618':'#413638'))
  p('M161 354 Q163 335 170 330 Q199 319 206 352 L202 393 Q189 376 184 361Z',G(182,331,177,373,'#120e12aa','#281e2031','#24181900'))
  p('M154 399 Q167 396 179 400 L202 396 L202 412 L153 407Z',G(173,396,173,412,'#1c121400','#0d090b44','#19141800'))
  p('M165 338 Q176 331 189 337 Q168 339 165 352Z M157 379 Q162 357 171 352 L157 397Z',G(156,336,175,360,'#140e12a0','#34293018'))
  if(style.kit==='gold')p('M153 389 L204 396 L203 402 L153 396Z M153 400 L203 407 L202 421 L153 414Z',k.edge)
  else if(!far)p('M166 331 Q177 329 187 333 C179 347 174 382 176 417 L160 415 Q157 366 166 331Z',G(160,365,186,368,'#742353',k.edge,k.light))
  if(!far)p('M165 332 Q174 329 187 333 L180 358 L160 357Z',G(177,330,176,357,'#1a1014a0','#14081100'))
  p('M153 408 L202 416 L201 425 L153 418Z',G(176,411,175,421,'#120f1210','#16131588','#171517'))
  p('M149 484 Q163 489 186 492 L182 511 Q164 536 145 510Z',dark)
 }
 function calf(far){
  p(far?'M148 502 L183 508 C181 543 156 572 151 616 L130 616 Q137 566 148 502Z':'M146 503 Q161 518 181 511 Q172 542 157 583 L152 619 L130 616 C135 580 126 546 146 503Z',G(131,560,162,563,far?'#edbc99':'#e9b49b',far?'#fdd4af':skin,far?'#ffe0bb':skin,far?'#e0ad89':'#ffdfc8'))
  p(far?'M146 503 L183 504 Q184 517 177 538 Q158 535 142 529Z':'M145 503 Q163 507 182 507 Q181 518 176 534 Q158 533 138 526Z',dark)
  p('M131 602 L155 606 L152 621 L130 622Z','#eededb')
 }
 function shoe(){
  const [base,accent,lite]=shoeColors[style.shoes]
  p('M121 648 Q118 618 131 614 Q140 623 154 612 Q158 611 164 622 L190 632 Q206 635 204 650Z',G(146,615,145,648,base,lite,base))
  p('M121 641 Q181 647 204 645 Q206 652 199 652 L125 652 Q120 652 121 641Z',style.shoes==='black'?accent:'#161319')
  p('M123 630 Q145 640 159 624 L153 634 L183 638 L199 636 Q195 644 170 641 L148 636 L137 642 L141 636 L125 637Z',accent)
  p('M127 623 L139 633 L131 634Z M150 635 Q170 636 180 643 L152 639Z M183 631 L200 639 L177 637Z','#fff4e235')
  p('M124 644 L136 645 L136 649 L124 648Z','#a25876a6')
  p('M149 625 L157 618 L160 621 L153 627Z M157 627 L164 622 L166 624 L162 630Z M166 630 L171 625 L175 627 L171 633Z','#241c22')
 }
 return {head,hair,body,upper,fore,thigh,calf,shoe}
}


// Artist landmarks in the coordinate systems of the supplied posture frames.
// Anchor, shoulders, neck, front knee/ankle, rear knee/ankle,
// distant shoulder/elbow/wrist, visible shoulder/elbow/wrist, shoe angles.
const marks={
 tall:[198,652,197,205,195,187,243,493,244,603,165,507,140,616,226,212,242,296,254,367,163,212,141,295,169,373,0,0],
 ready:[169,233,193,144,201,144, 194,194,188,226,170,210,139,218, 198,147,198,171,197,191, 189,145,192,170,197,192, -.095,-.41],
 tuck:[293,350,273,236,266,237, 296,314,267,292,288,310,264,288, 276,233,280,207,284,184, 269,244,245,262,267,259,-1.46,-2.95],
 extend:[1395,824,1410,699,1413,693, 1412,777,1412,815,1383,781,1358,807, 1413,699,1438,686,1461,674,1407,702,1434,688,1461,674,-.19,-.54]
}
receiveFrames.forEach(([,x,y,s,h,b,d,look,k,v,j,z],i)=>{
 const joint=(x,y)=>[x*2.57,-y*2.57]
 marks['receive'+i]=[0,0,...joint(s,h),...joint(s+2.5,h+1.2+Math.max(0,h-35)*.16),...joint(k,v),...joint(7.3,4),...joint(j,z),...joint(-11.5,5.5)]
})
function landmarks(a,idx,u,v){
 if(!a.keys)return [u,v]
 let x=u,y=v
 for(const [key,f] of a.keys){
  const m=marks[key];if(!m||idx>=m.length)continue;const unit=key==="tall"?9.5:2.57
  x+=f*((m[idx]-m[0])/unit-u);y+=f*((m[1]-m[idx+1])/unit-v)
 }
 return [x,y]
}

function drawRig(c,style,a,state,t){
 const disc=(x,y,r,color)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
 const [x,y,lean]=a,look=a[11]
 const art=modelArt(c,style)
 function mount(ax,ay,bx,by,X,Y,U,V,draw,width=1){
  const scale=Math.hypot(bx-ax,by-ay)/Math.hypot(U-X,V-Y)
  c.save();c.translate(ax,ay)
  c.rotate(Math.atan2(by-ay,bx-ax));c.scale(scale,-width/9.5)
  c.rotate(-Math.atan2(V-Y,U-X));c.translate(-X,-Y);draw();c.restore()
 }
 const [s,h]=landmarks(a,2,x+15.6*Math.sin(lean*rad),y+15.6*Math.cos(lean*rad)),theta=Math.atan2(s-x,h-y)
 const air=flight[state],ms=t*times[state]
 const airborne=air&&ms>air[0]&&ms<air[1]
 function leg(far){
  let n=far?3:5
  const hx=x+(far?1.75:-1.75),hy=y-.6+(far?Math.max(0,y-30)*.55:0)
  let px=a[n],py=a[n+1],dx=px-hx,dy=py-hy
  const L=14.9,B=14.45,len=Math.hypot(dx,dy),d=Math.min(len,L+B-.001)
  const base=Math.atan2(dy,dx),bend=Math.acos(Math.min(1,(d*d+L*L-B*B)/(2*d*L)))
  let k=hx+L*Math.cos(base+bend),v=hy+L*Math.sin(base+bend);if(!airborne&&v<2.9){v=2.9;k=hx+Math.sqrt(Math.max(0,L*L-(hy-v)**2))}
  px=hx+dx*d/len;py=hy+dy*d/len;[k,v]=landmarks(a,far?6:10,k,v);[px,py]=landmarks(a,far?8:12,px,py)
  const hipWeight=a.keys.reduce((r,[key,w])=>r+(key==='tall'?w:0),0)
  // Plant the toe of the trailing shoe through the transfer of weight.
  if(state==='receive'){
   const tilt=far?-.095:-.41
   const footX=far?13.25:-4.9
   px=footX-5.65*Math.cos(tilt)+3.5*Math.sin(tilt)
   py=3.5*Math.cos(tilt)-5.65*Math.sin(tilt)
  }
  const H=hx+(far? .35:-.145)*hipWeight,J=hy+((far?32.9:32.42)-hy)*hipWeight
  mount(k,v,px,py,165,507,140,616,()=>art.calf(far),far?1.04:1)
  c.save();c.translate(px,py)
  const turn=(airborne?-.38*Math.sin(Math.PI*(ms-air[0])/(air[1]-air[0])):0)-Math.min(1,Math.max(0,(py-3.6)/6))*(py>y-6?1.35:.91)
  let angle=turn;for(const [key,w] of a.keys){if(marks[key]?.length===28)angle+=w*(marks[key][far?26:27]-turn)}
  if(state==="receive")angle=far?-.095:-.41
  c.rotate(angle);c.scale(1/9.5,-1/9.5);c.translate(-140,-616);art.shoe();c.restore()
  mount(H,J+far*.32,k,v,180,344,165,507,()=>art.thigh(far),far?.982:1)
  disc(k,v,1.83,'#292829')
 }
 function arm(far){
  const q=far?7:9
  const joined=state==='receive'?Math.max(0,Math.min(1,(ms-200)/(100/3),(2200/3-ms)/(100/3))):0
  const offset=(far?2.9:-2.9)*(1-joined*.96)
  let ax=s+offset*Math.cos(theta),ay=h-offset*Math.sin(theta)
  const b=a[q]*rad,d=a[q+1]*rad
  let ex=ax+9.6*Math.sin(b),ey=ay-9.6*Math.cos(b),wx=ex+9.2*Math.sin(d),wy=ey-9.2*Math.cos(d)

  const start=far?14:20;[ax,ay]=landmarks(a,start,ax,ay);[ex,ey]=landmarks(a,start+2,ex,ey);[wx,wy]=landmarks(a,start+4,wx,wy)
  // Keep both bones at their standing lengths. Blend landmark angles, not endpoint distances.
  const upper=Math.hypot(22,83)/9.5,lower=Math.hypot(28,78)/9.5
  if(air){
   let armAngle=b,foreAngle=d
   for(const [key,weight] of a.keys){
    const m=marks[key]
    if(!m||m.length<26)continue
    function angle(i,base){
     const target=Math.atan2(m[i+2]-m[i],m[i+3]-m[i+1])
     return Math.atan2(Math.sin(target-base),Math.cos(target-base))
    }
    armAngle+=weight*angle(start,b)
    foreAngle+=weight*angle(start+2,d)
   }
   ex=ax+upper*Math.sin(armAngle);ey=ay-upper*Math.cos(armAngle)
   wx=ex+lower*Math.sin(foreAngle);wy=ey-lower*Math.cos(foreAngle)
  }
  if(state==='receive'){

   const shoulder=(far?1.8:-1.8)*(1-joined)
   ax=s+shoulder*Math.cos(theta);ay=h-shoulder*Math.sin(theta)
   ex=ax+upper*Math.sin(b);ey=ay-upper*Math.cos(b)
   wx=ex+lower*Math.sin(d);wy=ey-lower*Math.cos(d)
  }
  mount(ax,ay,ex,ey,163,212,141,295,()=>art.upper(far),far?.82:1)
  disc(ex,ey,1.05,far?'#ffd9b4':'#ffe1ca')
  const open=(state==='block'&&a[q]>110)||(state==='spike'&&!far&&ms>475&&ms<615)
  mount(ex,ey,wx,wy,141,295,169,373,()=>art.fore(far,state==="receive"?"platform":open),far?.87:1)
 }
 arm(true)
 disc(x,y-1.3,4.15,'#231e22')
 if(lean>44){leg(false);leg(true)}else{leg(true);leg(false)}
 mount(x,y,s,h,198,333,197,205,art.body)
 const high=state==='spike'&&ms>340&&ms<550||state==='block'&&a[9]>105

 const [dx,dy]=landmarks(a,4,s+Math.sin(theta)*2,h+1.25)
 c.save();c.lineCap='round';c.strokeStyle='#ffe1ca';c.lineWidth=2.19;c.beginPath();c.moveTo(s+1.97*Math.sin(theta)+.09*Math.cos(theta),h+1.97*Math.cos(theta)-.09*Math.sin(theta))
 c.lineTo(dx-2.65*Math.sin(look*rad),dy+2.65*Math.cos(look*rad));c.stroke()
 c.restore()
 if(high)arm(false)
 c.save()
 c.translate(dx,dy);c.rotate(look*rad);c.scale(1/9.5,-1/9.5);c.translate(-195,-187)
 art.head();c.save();art.hair();c.restore();c.restore()
 if(!high)arm(false)
}

