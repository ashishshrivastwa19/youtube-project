const fs=require('fs')
process.chdir(require('path').join(__dirname,'../videos/india20k'))
const w=JSON.parse(fs.readFileSync('transcript.json','utf8')),data=JSON.parse(fs.readFileSync('phones.json','utf8'))
let cues=[
[0,'Ten phones under ₹20,000 in India.'],[8,'My top pick saves you ₹2,000.'],
[15,'10. vivo T5 Lite'],[20,'Strong battery life,'],[23,'but just 64 GB of storage.'],
[29,'9. OnePlus N6x'],[34,'Huge battery,'],[36,'slow 15 W charging.'],
[40,'8. iQOO Z11 Lite'],[46,'Similar specs to the vivo,'],[51,'₹500 cheaper.'],
[55,'7. OPPO A6s'],[60,'Double the storage,'],[63,'plus 45 W charging.'],
[67,'6. Moto G37 Power'],[72,'My pick for natural daylight photos.'],
[78,'5. realme Narzo 100x'],[84,'The biggest battery here,'],[88,'at 8,000 mAh.'],
[93,'4. POCO M8x'],[98,'Almost the same capacity'],[102,'for over ₹1,500 less.'],
[108,'3. Lava Virat V1 Pro'],[114,'6 GB of RAM for under ₹15,000.'],
[122,'2. Samsung Galaxy F70e'],[128,'Six years of updates make it a keeper.'],
[136,'1. Ai+ Nova 2 Power'],[143,'The Dimensity 7100 chip,'],[148,'an ultrawide camera,'],[151,'and a huge battery'],[155,'make this my all-round pick.'],
[160,'For gaming, go Nova.'],[164,'For long-term support, go Samsung.']]
const stamp=t=>new Date(Math.round(t*1000)).toISOString().slice(11,23).replace('.',',')
fs.writeFileSync('Top-10-India.srt',cues.map(([idx,c],j)=>(j+1)+'\n'+stamp(w[idx].start)+' --> '+stamp((w[cues[j+1]?.[0]]?.start??64.56)-.025)+'\n'+c+'\n').join('\n'))
const rate=44100,A=new Float32Array(rate*65),tau=2*Math.PI
function play(start,len,fn){
 let k=Math.round(start*rate)
 for(let i=0;i<len*rate&&k+i<A.length;i++)A[k+i]+=fn(i/rate)*Math.min(1,(len-i/rate)*55)
}
function note(at,midi,d,v,decay){
 const f=tau*440*Math.pow(2,(midi-69)/12)
 play(at,d,t=>v*Math.min(1,t*105)*Math.exp(-decay*t)*(Math.sin(f*t)+.22*Math.sin(2*f*t)+.09*Math.sin(3*f*t)))
}
let seed=456
function noise(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/2147483648-1}
const chords=[[38,57,60,65,69],[34,53,57,62,65],[41,57,60,64,67],[36,55,60,64,67]]
for(let i=0;i<128;i++){
 const a=.5*i,ch=chords[Math.floor(i/4)%4]
 if(i%4===0||i%4===2)note(a,ch[0],.85,.27,3.4)
 if(i%4===0||i%4===3)ch.slice(1).forEach((m,j)=>note(a+.04*j,m,.85,.046,3.4))
 if(i%4!==3)play(a,.32,t=>.38*Math.sin(tau*(52*t+2.5*(1-Math.exp(-38*t))))*Math.exp(-14*t))
 if(i%2===1)play(a,.16,t=>(.19*noise()+.12*Math.sin(1200*t))*Math.exp(-28*t))
 play(a+.25,.09,t=>.1*noise()*Math.exp(-52*t))
 if(i%4===1||i%4===2)note(a+.25,ch[3+i%2]+12,.32,.049,10)
}
data.forEach(([id],j)=>{
 let a=w[id].start
 play(a-.19,.27,t=>.14*noise()*Math.pow(Math.sin(Math.PI*t/.27),4))
 note(a,69+j%3*2,.33,.12,10)
 note(a+.075,76+j%3*2,.32,.1,9)
})
;[50,57,62,65,69,76].forEach((m,i)=>note(63.9+.037*i,m,1,.114,3))
let buf=Buffer.alloc(A.length*2)
A.forEach((x,i)=>buf.writeInt16LE(Math.round(29000*Math.tanh(x)*Math.min(1,(A.length-i)/rate/.35)),2*i))
fs.writeFileSync('audio/music.pcm',buf)
