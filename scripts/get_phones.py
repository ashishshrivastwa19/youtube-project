from concurrent.futures import ThreadPoolExecutor
import requests,re,html,pathlib,json
p=pathlib.Path('videos/india20k')
names=["vivo-t5-lite-5g","oneplus-n6x","iqoo-z11-lite-5g","oppo-a6s-5g","moto-g37-power","realme-narzo-100x-5g","poco-m8x-5g","lava-virat-v1-pro-5g","samsung-galaxy-f70e-5g","ai-plus-nova-2-power-5g"]
def get(i):
 url='https://gadgets.beebom.com/mobile/'+names[i]
 r=requests.get(url,timeout=25)
 h=r.text
 m=re.search(r'<meta [^>]*?property="og:image"[^>]*?content="([^"]+)',h)
 img=html.unescape(m[1]) if m else ''
 print(10-i,r.status_code,img,re.search(r'<title>(.*?)</title>',h)[1][:48],flush=True)
 (p/f'{10-i}.html').write_text(h,encoding='utf8')
 if img.startswith('https://cdn.beebom.com/'):
  pic=requests.get(img,timeout=30)
  pic.raise_for_status()
  (p/f'assets/{10-i}.png').write_bytes(pic.content)
 return [url,img]
with ThreadPoolExecutor(5) as ex:
 urls=list(ex.map(get,range(10)))
(p/'links.json').write_text(json.dumps(urls,indent=2))
