"""Transcribe tramos del crudo en paralelo, con segundos por palabra. uso: oye.py SALIDA a-b a-b ..."""
import sys,json,base64,subprocess,requests,concurrent.futures as F,pathlib
R=pathlib.Path(__file__).resolve().parent.parent
def uno(ab):
    a,b=map(float,ab.split('-')); mp=subprocess.run(['ffmpeg','-v','error','-ss',str(a),'-t',str(b-a),'-i',str(R/'build/Orus-crudo.mp3'),'-ac','1','-b:a','64k','-f','mp3','-'],capture_output=True,check=True).stdout
    c={"contents":[{"parts":[{"inline_data":{"mime_type":"audio/mp3","data":base64.b64encode(mp).decode()}},{"text":'Transcribe en español exactamente lo que se oye, palabra por palabra. Devuelve SOLO JSON: lista de {"t": palabra, "s": segundo en que empieza, con dos decimales}.'}]}],"generationConfig":{"responseMimeType":"application/json","temperature":0}}
    for m in ("gemini-3.5-flash","gemini-flash-lite-latest","gemini-flash-latest"):
        try:
            r=requests.post(f"https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent",headers={"x-goog-api-key":"clave-la-pone-el-proxy"},json=c,timeout=45,verify="/root/.ccr/ca-bundle.crt"); r.raise_for_status()
            o=json.loads(r.json()["candidates"][0]["content"]["parts"][-1]["text"]); return ab,m,[(w["t"],round(a+float(w["s"]),2)) for w in o]
        except Exception as e: er=str(e)[:90]
    return ab,'FALLO '+er,[]
with F.ThreadPoolExecutor(6) as p: res=list(p.map(uno,sys.argv[2:]))
json.dump(res,open(sys.argv[1],'w'),ensure_ascii=False)
for ab,m,o in res: print('##',ab,m); print(' '.join(f"{t}@{s}" for t,s in o))
