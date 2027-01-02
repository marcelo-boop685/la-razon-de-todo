import os,json
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'); TW=json.load(open(R+'/assets/tiempos.json')); D=TW['D']
js='const TIEMPO='+json.dumps(TW)+';\nconst GUION='+json.dumps(json.load(open(R+'/assets/words.json')),ensure_ascii=False)+';\n'+''.join(open(R+'/build/'+f).read() for f in ('1-base.js','2-sotano.js','3-maximo.js','4-final.js'))
open(R+'/compositions/s1.html','w').write(f"""<template>
  <style>#root{{position:absolute;inset:0;background:#000}}#cv{{position:absolute;left:0;top:0;width:1080px;height:1920px}}</style>
  <div id="root" data-composition-id="s1" data-width="1080" data-height="1920" data-duration="{D}">
    <canvas id="cv" width="1080" height="1920"></canvas>
    <div style="position:absolute;left:0;top:0;opacity:0.01;font-family:Montserrat;font-weight:700;font-size:20px">áéíóú¿¡</div>
  </div>
  <script>
{js}
    window.__timelines = window.__timelines || {{}};
    const tl = gsap.timeline({{ paused: true }}); tl.set({{}}, {{}}, {D}); window.__timelines["s1"] = tl;
  </script>
</template>
""")
open(R+'/index.html','w').write(f"""<!doctype html>
<html lang="es" data-resolution="portrait"><head><meta charset="UTF-8" /><meta name="viewport" content="width=1080, height=1920" /><script src="assets/vendor/gsap.min.js"></script>
<style>*{{margin:0;padding:0;box-sizing:border-box}}html,body{{width:1080px;height:1920px;overflow:hidden;background:#000}}</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{D}" data-width="1080" data-height="1920">
<div id="s1" data-composition-id="s1" data-composition-src="compositions/s1.html" data-start="0" data-duration="{D}" data-track-index="1" data-track-kind="graphics" data-width="1080" data-height="1920"></div>
<audio id="mezcla" src="assets/mezcla.wav" data-start="0" data-duration="{D}" data-track-index="5" data-volume="1"></audio>
</div><script>window.__timelines=window.__timelines||{{}};const tl=gsap.timeline({{paused:true}});tl.set({{}},{{}},{D});window.__timelines["main"]=tl;</script></body></html>
""")
