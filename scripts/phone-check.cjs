const sharp=require('sharp')
;(async()=>{const b=await require('puppeteer-core').launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true})
try{
const p=await b.newPage()
await p.setViewport({width:1080,height:1920,deviceScaleFactor:.25})
await p.goto(require('url').pathToFileURL(require('path').resolve('videos/india20k/index.html')).href)
let arr=[]
for(let sec of [3,6,13,17,24,28,32,38,43,49,54,60,63]){
await p.evaluate(t=>{ window.__timelines.main.seek(t) },sec)
const i=arr.length
arr.push({input:await p.screenshot(),left:i%5*270,top:Math.floor(i/5)*480})}
await sharp({create:{width:1350,height:1440,channels:3,background:'#111'}}).composite(arr).png().toFile('videos/india20k/check.png')
}finally{await b.close()}})()

