const fs=require('fs'),path=require('path')
process.chdir(path.join(__dirname,'../videos/india20k'))
const words=JSON.parse(fs.readFileSync('transcript.json','utf8'))
const data=[
[15,'vivo','T5 Lite','17,999','4 + 64','6,500 mAh','Strong endurance, limited storage',20,'#9bafff'],
[29,'OnePlus','N6x','18,749','4 + 64','7,000 mAh','Only 15 W charging',34,'#ffa38e'],
[40,'iQOO','Z11 Lite','17,499','4 + 64','44 W charging','₹500 less than the vivo T5 Lite',46,'#9bdcf7'],
[55,'OPPO','A6s','19,999','4 + 128','128 GB storage','Plus 45 W charging',60,'#a6efd0'],
[67,'Motorola','Moto G37 Power','19,999','4 + 64','50 MP camera','Natural colours in daylight',72,'#ffd676'],
[78,'realme','Narzo 100x','19,999','4 + 128','8,000 mAh','Biggest battery on this list',84,'#ffae66'],
[93,'POCO','M8x','18,440','4 + 128','7,900 mAh','₹1,559 less than the Narzo',98,'#ffe45c'],
[108,'Lava','Virat V1 Pro','14,999','6 + 128','6 GB RAM','Lowest price on this list',114,'#f7aeca'],
[122,'Samsung','Galaxy F70e','15,899','4 + 128','6 years of updates','OS and security from launch',128,'#9cbaff'],
[136,'Ai+','Nova 2 Power','17,999','6 + 128','Dimensity 7100','My all-round pick',143,'#c1fa57']]
fs.writeFileSync('phones.json',JSON.stringify(data,null,2))
const at=i=>words[i].start, end=65
const page=(n,body)=>'<section id="p'+n+'">'+body+'</section>'
const pic=(n,cls='phone')=>'<img class="'+cls+'" src="assets/'+n+'.png">'
let panels=page(0,'<div class="intro"><div class="title">Top 10 phones<br>under</div><div class="budget">₹20,000</div><div class="fan">'+pic(4,'left')+pic(5,'right')+pic(2,'center')+'</div><div class="hook">My #1 costs ₹17,999</div></div>')
let js='window.__timelines={};const t=window.__timelines.main=gsap.timeline({paused:true});'
function fx(sel,action,obj,time){js+='t.'+action+'("'+sel+'",'+JSON.stringify(obj)+','+time+');'}
fx('.budget','from',{scale:.7,y:40,duration:.45,ease:'back.out(1.6)'},0)
fx('.fan img','from',{y:250,opacity:0,stagger:.09,duration:.48},0)
fx('.left','to',{rotation:-14,x:-196,duration:.65},.48)
fx('.right','to',{rotation:14,x:196,duration:.65},.48)
fx('.center','to',{y:-35,scale:1.08,duration:3},.65)
fx('.hook','from',{y:60,opacity:0,duration:.28},2.47)
const bar=(n)=>'<div class="bars">'+Array.from({length:10},(_,j)=>'<i class="'+(j<=10-n?'on':'')+'"></i>').join('')+'</div>'
for(let [i,[start,brand,name,price,mem,big,sub,beat,color]] of data.entries()){
 const n=10-i, id='#p'+n, a=at(start)-.06,b=at(data[i+1]?.[0]??160)-.06
 panels+=page(n,`<div class="sheet" style="--accent:${color}">
 <div class="row"><b>#${n}</b><div><div class="brand">${brand}</div><div class="name" style="font-size:${name.length>13?73:91}px">${name}</div></div></div>
 <div class="hero"><div class="disc"></div><div class="orbit"></div>${pic(n)}</div>
 <div class="price"><strong>₹${price}</strong><div class="memory"><small>RAM + STORAGE</small>${mem.replace(' + ',' GB + ')} GB</div></div>
 <div class="details"><div class="big">${big}</div><div class="sub">${sub}</div></div>${bar(n)}</div>`)
 fx(id,'set',{visibility:'visible'},a)
 fx(id+' .disc','from',{scale:.32,opacity:0,duration:.35,ease:'power3.out'},a)
 fx(id+' .phone','from',{x:(n%2?1:-1)*310,rotation:n%2?12:-12,opacity:0,duration:.38,ease:'power3.out'},a)
 fx(id+' .phone','to',{scale:1.075,y:-13,duration:b-a-.4,ease:'sine.inOut'},a+.38)
 fx(id+' .row','from',{x:-90,opacity:0,duration:.25},a)
 fx(id+' .price','from',{y:32,opacity:0,duration:.24},a+.23)
 fx(id+' .details','from',{opacity:0,y:28,duration:.22},a+.55)
 fx(id+' .big','from',{x:-15,duration:.23},at(beat))
 if(n===1){
  for(const [time,value] of [[148,'8 MP ultrawide'],[151,'7,000 mAh'],[155,'₹2,001 under budget']]){
   fx(id+' .big','set',{textContent:value},at(time))
   fx(id+' .big','from',{y:10,duration:.16},at(time))
  }
 }
 fx(id,'set',{visibility:'hidden'},b)
}
fx('#p0','set',{visibility:'hidden'},at(15)-.06)
panels+=page(11,'<div class="closing"><div class="title">Which one?</div><div class="pick">'+pic(1)+'<div>GAMING<h2>Ai+ Nova<br>2 Power</h2><em>₹17,999</em></div></div><div class="pick second">'+pic(2)+'<div>UPDATES<h2>Samsung<br>Galaxy F70e</h2><em>₹15,899</em></div></div><div class="last">Check prices before buying.</div></div>')
fx('#p11','set',{visibility:'visible'},at(160)-.06)
fx('#p11 .pick','from',{opacity:0,x:80,duration:.33,stagger:.75},at(160)-.06)
fx('.progress','from',{scaleX:0,ease:'none',duration:end},0)
const css=`
*{box-sizing:border-box}body{margin:0;font-family:"Segoe UI",Arial,sans-serif;background:#10151b;color:#fafaf3}
main{width:1080px;height:1920px;position:relative;overflow:hidden;background:radial-gradient(ellipse at 50% 40%,#212c3b,#0d1117 73%)}
header,footer{position:absolute;left:76px;width:872px;display:flex;justify-content:space-between;align-items:center;font-weight:700;letter-spacing:3px;font-size:30px;color:#dddfe4}header{top:151px}header span{display:flex;align-items:center;gap:18px}header span:before{content:"";width:13px;height:30px;background:#c1fa57;transform:skew(-16deg)}footer{top:1613px;font-size:27px;letter-spacing:1px;color:#b8c0ca;font-weight:500}
section{position:absolute;inset:0;visibility:hidden}#p0{visibility:visible}
.sheet,.intro,.closing{position:absolute;left:76px;width:872px;top:245px}
.row,.price{display:flex;align-items:center;gap:30px;height:162px}.row b{display:grid;place-items:center;color:#0e141c;background:var(--accent);font:900 76px Arial;letter-spacing:-5px;min-width:167px;height:143px;border-radius:30px}.brand{font-size:44px;font-weight:600;color:var(--accent);line-height:1.12}.name,.title,h2{font-weight:800;letter-spacing:-3px;line-height:1.12}
.hero{position:relative;height:707px;display:grid;place-items:center}.disc,.orbit{position:absolute;border-radius:50%;width:603px;height:603px;background:var(--accent)}.orbit{background:none;width:656px;height:656px;border:2px dashed var(--accent);opacity:.52}
.hero img{width:633px;position:relative;transform:rotate(-5deg)}
.price{justify-content:space-between;height:154px;border-top:2px solid #536070;border-bottom:2px solid #536070}.price strong{font-size:111px;letter-spacing:-4px;line-height:1}.memory{text-align:right;font-size:42px;font-weight:700;letter-spacing:-1px}.memory small{display:block;font-size:25px;color:#c3cdd7;letter-spacing:2px}
.details{padding:34px 0 0}.big{font-size:76px;letter-spacing:-2px;color:var(--accent);font-weight:800;line-height:1.12}.sub{font-size:46px;font-weight:500;margin-top:6px}.bars{display:flex;gap:11px;margin-top:39px}.bars i{height:9px;flex:1;border-radius:6px;background:#38434e}.bars .on{background:var(--accent)}
.title{font-size:121px;line-height:1;letter-spacing:-6px}.budget{font-size:218px;font-weight:900;letter-spacing:-10px;line-height:1.12;color:#c1fa57}.fan{height:685px;position:relative}.fan img{position:absolute;width:546px;left:163px;top:88px}.fan .center{top:50px;width:610px;left:131px}.hook,.last{font-size:56px;font-weight:700;text-align:center;background:#c1fa57;color:#10151b;padding:19px 4px;border-radius:19px}
.pick{background:#c1fa57;height:449px;border-radius:45px;margin:40px 0;display:flex;align-items:center;gap:14px;color:#111821;font-weight:800;font-size:31px;letter-spacing:3px}.second{background:#9cbaff}.pick img{width:365px;transform:rotate(-5deg);margin-left:13px}.pick h2{font-size:70px;margin:15px 0}.pick em{font-style:normal;font-size:57px;letter-spacing:-1px}.last{background:none;color:white;font-size:45px}.progress{height:8px;position:absolute;bottom:0;width:100%;background:#c1fa57;transform-origin:left}
`
fs.writeFileSync('index.html',`<!doctype html><html><head><meta charset="utf-8"><title>Top 10 phones under ₹20,000 in India</title><script src="gsap.min.js"></script><style>${css}</style></head><body><main data-composition-id="main" data-width="1080" data-height="1920" data-duration="${end}" data-start="0"><header><span>INDIA &nbsp; / &nbsp; TOP 10</span>UNDER ₹20,000</header>${panels}<footer><span>15 DEC 2026</span><span>Prices via Beebom Gadgets</span></footer><div class="progress"></div></main><script>${js}</script></body></html>`)

