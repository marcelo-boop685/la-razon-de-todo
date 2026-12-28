import json,collections,glob,os,sys
f=sorted(glob.glob('.hyperframes/artifacts/checks/*.json'),key=os.path.getmtime)[-1]
d=json.load(open(f))
print('ok', d.get('ok'))
seen=set();c=collections.Counter()
for k,v in d.items():
    if isinstance(v,dict) and 'findings' in v:
        for x in v['findings']:
            if x.get('severity') in ('error','warning'):
                code=x.get('code') or x.get('rule'); c[(k,x['severity'],code)]+=1
                key=(code,(x.get('selector') or x.get('elementId') or ''))
                if key in seen: continue
                seen.add(key)
                print(k,x['severity'],code,'|',(x.get('message') or '')[:240].replace('\n',' '),'|',x.get('selector') or x.get('elementId') or '',x.get('time',''))
for k,n in c.items(): print(n,k)
