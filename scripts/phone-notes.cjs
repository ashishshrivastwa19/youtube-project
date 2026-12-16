const fs=require('fs')
process.chdir(require('path').join(__dirname,'../videos/india20k'))
const read=f=>JSON.parse(fs.readFileSync(f+'.json','utf8'))
const phones=read('phones'),links=read('links'),w=read('transcript')
const info=phones.map(([id,brand,name,price,mem,feature,reason],i)=>{
 const full=brand+' '+name, time=new Date(w[id].start*1000).toISOString().slice(14,19)
 return [time+'  #'+(10-i)+'  '+full+'  |  ₹'+price+'  |  '+mem.replace(' + ',' GB + ')+' GB',full+' — '+feature+'. '+reason+'.\nListing: '+links[i][0]+'\nProduct image: '+links[i][1].replaceAll(' ','%20')]
})
const refs='Prices, specifications and product images via Beebom Gadgets.\nhttps://gadgets.beebom.com/best-phones-under-20000\n\nCamera, battery and gaming review comparisons from 91mobiles\nhttps://www.91mobiles.com/reviews/best-phones-under-rs-20000/\n\nSamsung India on Galaxy F70e software support\nhttps://news.samsung.com/in/samsung-india-unveils-galaxy-f70e-5g-with-showstopper-camera-ultra-smooth-display-premium-leather-finish'
fs.writeFileSync('YouTube-description.txt',`Top 10 Phones Under ₹20,000 in India | December 2026 #Shorts

Would you choose a bigger battery, more storage or longer software support? Here are ten picks under ₹20,000, counting down to my all-round favourite.

India prices listed on 15 December 2026. RAM and storage are shown in that order. Prices and availability can change by colour, seller and delivery location. Check the exact variant at checkout.

00:00  Top 10 under ₹20,000
${info.map(x=>x[0]).join('\n')}
01:00  Gaming or updates?

This editorial ranking weighs price, performance, battery, storage, camera versatility and update support. It draws on published specifications and reviews. No hands-on testing was done for this video.

${refs}

Voice generated with ElevenLabs. Original instrumental backing track.

#PhonesUnder20000 #TechIndia #Smartphones`)
fs.writeFileSync('Sources.txt','India | Listings dated 15 December 2026\n\n'+info.map(x=>x.join('\n')).join('\n\n')+'\n\n'+refs+'\n\nImage credits identify the sources. Reuse rights have not been verified.\n')
