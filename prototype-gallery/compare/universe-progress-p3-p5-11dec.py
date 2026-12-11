G="#ecc47a"
STAR="M0,-6 Q1.1,-1.1 6,0 Q1.1,1.1 0,6 Q-1.1,1.1 -6,0 Q-1.1,-1.1 0,-6Z"
def stars(n,done,w=None,cur=None):
    step=14;w=w or 16+step*(n-1)
    pts=[(8+i*step,(22 if i%2 else 34)) for i in range(n)]
    line=f'<polyline points="{" ".join(f"{x},{y}" for x,y in pts[:done])}" fill="none" stroke="rgba(236,196,122,.55)" stroke-width="1.2"/>' if done>1 else ""
    s=""
    for i,(x,y) in enumerate(pts):
        if i<done: s+=f'<path transform="translate({x} {y})" d="{STAR}" fill="{G}" style="filter:drop-shadow(0 0 4px rgba(236,196,122,.75))"/>'
        elif i==cur: s+=f'<circle cx="{x}" cy="{y}" r="4" fill="none" stroke="{G}" stroke-width="1.2"/><circle cx="{x}" cy="{y}" r="1.6" fill="{G}"/>'
        else: s+=f'<circle cx="{x}" cy="{y}" r="2" fill="rgba(255,255,255,.35)"/>'
    return f'<svg width="{w+4}" height="50" viewBox="0 0 {w+4} 50" style="overflow:visible">{line}{s}</svg>'
bar=lambda v,m:f'<div class="bar"><i style="width:{v/m*100:.0f}%"></i></div>'
def chap(n,cur):
    return '<div class="chaps">'+"".join(f'<span class="{"d" if i<cur else "now" if i==cur else ""}"></span>' for i in range(n))+'</div>'
P=[
("P3 Profil · I dag","Grå bjælke for alle 41 spørgsmål.",'<small>WHO YOU ARE · 14 OF 41</small>'+bar(14,41)+'<h2>What gives you energy?</h2>'),
("P3 Profil · Forslag (anbefalet)","Stjerner for kapitlet du er i (3–10). Prikkerne over viser de 7 kapitler. Kort tilstand: 6 stjerner.",'<small>WHO YOU ARE · CHAPTER 3 OF 7</small>'+chap(7,2)+stars(6,1,cur=1)+'<div class="lab">Question 2 of 6 in this chapter</div><h2>What gives you energy?</h2>'),
("P5 Læring · I dag","Tekst + grå bjælke over sessionerne.",'<p class="t">3 of 8 sessions read · 1 real-life attempt reviewed</p>'+bar(3,8)),
("P5 Læring · Forslag (anbefalet)","Én stjerne pr. session når der er højst 12. Flere end 12: bjælken bliver. Teksten bliver.",'<p class="t">3 of 8 sessions read · 1 real-life attempt reviewed</p>'+stars(8,3)),
("P4 Quest-verden · I dag (bliver)","Er allerede en sti med ét sted pr. session, delt op i områder. Jeg foreslår ingen ændring.",'<div class="path"><span class="v">01 ✓</span><span class="v">02 ✓</span><span class="h">03 ●</span><span>04</span><span>05</span></div><p class="t">2 of 8 clearings visited</p>'),
]
css='''body{margin:0;background:#070a12;font-family:-apple-system,Inter,Helvetica,sans-serif;color:#f1ece3}
.g{display:grid;grid-template-columns:repeat(5,330px);gap:22px;padding:26px}
.p{background:radial-gradient(ellipse at 50% 0%,#141a26,#070a12 70%);border-radius:24px;padding:20px 16px;border:1px solid rgba(255,255,255,.08)}
.ph{font-weight:600;font-size:16px;color:#ecc47a;margin:0 0 6px}.pd{font-size:13px;color:#c3c6cf;margin:0 0 14px;min-height:70px;line-height:1.35}
.c{border-radius:22px;border:1px solid rgba(236,196,122,.35);background:rgba(24,28,38,.62);padding:18px}
small{font-size:11px;letter-spacing:.08em;color:#ecc47a}h2{font:400 22px Georgia,serif;margin:10px 0 0}
.bar{height:6px;border-radius:3px;background:rgba(255,255,255,.14);margin:10px 0}.bar i{display:block;height:100%;border-radius:3px;background:#9aa0aa}
.lab{font-size:13px;color:#c3c6cf}.t{font-size:14px;color:#c3c6cf;margin:0 0 6px}
.chaps{display:flex;gap:6px;margin:10px 0 2px}.chaps span{width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.22)}.chaps .d{background:#ecc47a}.chaps .now{background:none;border:1px solid #ecc47a}
.path{display:flex;gap:6px;margin-bottom:8px}.path span{flex:1;text-align:center;font-size:12px;padding:8px 0;border-radius:12px;background:rgba(255,255,255,.08)}.path .v{background:rgba(196,219,173,.25)}.path .h{border:1px solid #ecc47a}'''
open('progress-p3-p5.html','w').write(f'<html><head><style>{css}</style></head><body><div class="g">'+"".join(f'<div class="p"><p class="ph">{t}</p><p class="pd">{d}</p><div class="c">{b}</div></div>' for t,d,b in P)+'</div></body></html>')
