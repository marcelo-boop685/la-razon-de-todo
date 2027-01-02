"""Junta el dibujo de las partes 1 a 3 y del capítulo del sótano en build/1-base.js y build/2-capitulos.js.
Cada capítulo queda como lista de tomas (C1..C4) con sus tiempos originales; 4-plan.js dice cuándo se usa cada una."""
import re,pathlib
R=pathlib.Path(__file__).resolve().parent; V=pathlib.Path('/home/user/videos'); H=R.parent.parent
def cap(f,n,cambios=()):
    s=open(f).read(); cte=s[s.index('  const T = {"f"'):s.index('  const FONT =')]; i=s.index('  const SH = ['); sh=s[i:s.index('\n  ];',i)+5]
    for a,b in cambios:
        assert a in sh,(n,a); sh=sh.replace(a,b)
    return f'  const C{n} = (() => {{\n{cte}{sh}\n  return SH; }})();\n'
o=cap(V/'torre-hf/compositions/s1.html',1)+cap(V/'torre2-hf/compositions/s1.html',2,[('"PISO 279"','"PISO 400"')])
o+=cap(H/'2026-12-28-torre3/compositions/s1.html',3,[('tagBox("PARTE 3", 540, 1600, 60, GOLD, INK, { k: pop(0.1, t), rot: -0.04 });',''),('DEJARON DE PUBLICAR','SIN SEGUIDORES')])
p=(H/'2027-01-03-torre-clasica/build/2-tomas.js').read_text(); p=p.replace('const SH = [','const C4 = [').replace('CIENTOS DE NOMBRES','MILES DE NOMBRES'); o+=p
(R/'2-capitulos.js').write_text(o)
b=(H/'2027-01-03-torre-clasica/build/1-base.js').read_text()
for x,y in (('TX("279", 0, 30','TX("400", 0, 30'),('TX("278", 340','TX("399", 340'),('TX("279", 740','TX("400", 740'),('TX("280", 340','TX("401", 340'),('TX("281", 740','TX("402", 740'),('PLANO · PISO 279','PLANO · PISO 400')):
    assert x in b,x; b=b.replace(x,y)
(R/'1-base.js').write_text(b); print(len(o),len(b))
# ajustes sobre la base
b=(R/'1-base.js').read_text()
for x,y in (('  let TT = 0;','  let TT = 0; const PLANO7 = 48.083; '+'const Lk = (t0, t1, t) => eio(t0, t1, t);'),('RT(-800, 1330, 2700, 800, LG(0, 1330','RT(-800, 1330, 2700, 2400, LG(0, 1330')):
    assert x in b,x; b=b.replace(x,y)
(R/'1-base.js').write_text(b)
o=(R/'2-capitulos.js').read_text(); x='cam(540, 1050, mix(1.25, 1.45, u / 1.6)); pentBG(t);'; assert x in o; o=o.replace(x,'cam(540, 1260, mix(1.25, 1.45, u / 1.6)); pentBG(t);'); (R/'2-capitulos.js').write_text(o)
