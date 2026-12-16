import os, sys, subprocess, json, wave
from pathlib import Path
from dotenv import load_dotenv
os.chdir(Path(__file__).resolve().parents[1])
for pkg in ['ffmpeg','ffprobe']:
    os.environ[f'HYPERFRAMES_{pkg.upper()}_PATH']=str(Path(f'node_modules/@{pkg}-installer/win32-x64/{pkg}.exe').resolve())
    os.environ['PATH']=str(Path(f'node_modules/@{pkg}-installer/win32-x64').resolve())+';'+os.environ['PATH']
p=Path('videos/demo')
(p/'audio').mkdir(parents=True,exist_ok=True)
import shutil
shutil.copyfile('shared/gsap.min.js',p/'gsap.min.js')
chrome = Path('C:/Program Files/Google/Chrome/Application/chrome.exe')
if chrome.exists(): os.environ.setdefault('HYPERFRAMES_BROWSER_PATH',str(chrome))
lines=['How long is a single frame?', 'At thirty frames per second, each frame lasts about thirty-three milliseconds.', 'Double the frame rate, and each frame lasts half as long.']
script='\n\n'.join(lines)
audio=''
times=[0,2,6,10]
if '--silent' not in sys.argv:
    wav=p/'audio/narration.wav'
    src=p/'script.txt'
    if not (wav.exists() and (p/'transcript.json').exists() and src.exists() and src.read_text()==script):
        load_dotenv('.archon/.env')
        if not os.getenv('ELEVENLABS_API_KEY'): sys.exit('Set ELEVENLABS_API_KEY in .archon/.env first.')
        src.write_text(script)
        subprocess.run([sys.executable,'scripts/elevenlabs-tts.py',str(p),'--shorts','--no-chunk'],check=True)
    from captions import write_captions
    write_captions(p)
    words=json.loads((p/'transcript.json').read_text(encoding='utf8'))
    with wave.open(str(wav)) as f: duration=f.getnframes()/f.getframerate()
    times=[0]+[next(w['start'] for w in words if w['word'].lower()==key) for key in ['at','double']]+[duration+.35]
    audio=f'<audio id="voice" data-start="0" data-track-index="1" data-duration="{duration}" src="audio/narration.wav"></audio>'
end=times[-1]
html=f"""<!doctype html><html><head><meta charset="utf-8"><title>Frame time</title>
<script src="gsap.min.js"></script><style>
body{{margin:0;color:#fff;font: bold 54px Arial;background:#101322}}
main{{width:1080px;height:1920px;overflow:hidden;position:relative;background:radial-gradient(ellipse at 80% 35%,#283269,transparent 64%)}}
header,section,footer{{position:absolute;left:90px;width:900px}}
header,footer{{top:230px;font: bold 32px monospace;letter-spacing:6px;color:#91aaff}}
section{{top:590px}} strong{{display:block;font-size:205px;letter-spacing:-11px;color:#c3fc63;margin:36px 0}}
aside{{display:flex;gap:8px;margin:100px 0 55px}} i{{background:#c3fc63;height:122px;flex:1;border-radius:6px}}
footer{{top:1580px;height:8px;background:#91aaff;transform-origin:left}}
</style></head><body><main data-composition-id="main" data-start="0" data-width="1080" data-height="1920" data-duration="{end}">
<header>EDITING BASICS  /  01</header>{audio}<footer></footer>"""
js='const t=gsap.timeline({paused:true});window.__timelines={main:t};'
for n,(title,value,label,count) in enumerate([('How long is','1 frame','of video?',1),('30 frames per second','33.3 ms','per frame',15),('60 frames per second','16.7 ms','Half the time per frame',30)]):
    html+=f'<section id="s{n}">{title}<strong>{value}</strong><aside>{"<i></i>"*count}</aside>{label}</section>'
    js+=f't.from("#s{n}",{{opacity:0,y:55,duration:.3}},{times[n]}).from("#s{n} i",{{scaleY:0,stagger:.023,duration:.35}},{times[n]+.2});'
    if n<2: js+=f't.to("#s{n}",{{opacity:0,duration:.18}},{times[n+1]-.18});'
(p/'index.html').write_text(html+f'</main><script>{js}t.from("footer",{{scaleX:0,ease:"none",duration:{end}}},0);</script></body></html>',encoding='utf8')
subprocess.run([str(Path('node_modules/.bin/hyperframes.cmd')),'render',str(p),'-o','videos/demo/preview.mp4' if not audio else 'videos/demo/voiced.mp4','-w','2'],check=True)




