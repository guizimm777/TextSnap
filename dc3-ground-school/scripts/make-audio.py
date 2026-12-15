import sys,json,os,wave,subprocess,time
from piper import PiperVoice
voice_name,limit=sys.argv[1],int(sys.argv[2]) if len(sys.argv)>2 else 0
v=PiperVoice.load(f'voices/{voice_name}.onnx')
T=json.load(open('narration-texts.json'))
out=f'audio/{voice_name}';os.makedirs(out,exist_ok=True)
keys=list(T)
if limit: keys=keys[:limit]
t0=time.time();dur=0
for i,k in enumerate(keys):
    fn=out+'/'+k.replace(':','_')+'.mp3'
    if os.path.exists(fn): continue
    tmp=out+'/tmp.wav'
    with wave.open(tmp,'wb') as w: v.synthesize_wav(T[k],w)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',tmp,'-ac','1','-b:a','24k','-ar','22050',fn],check=True)
    if i%20==0: print(i,len(keys),round(time.time()-t0),flush=True)
print('done',round(time.time()-t0))
