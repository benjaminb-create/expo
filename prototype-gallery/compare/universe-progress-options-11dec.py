import math
GOLD="#e9c97a"
def star(x,y,lit,r=7,born=False):
    if not lit: return f'<circle cx="{x}" cy="{y}" r="2" fill="rgba(255,255,255,.28)"/>'
    s=r; 
    path=f"M{x},{y-s} Q{x+s*0.18},{y-s*0.18} {x+s},{y} Q{x+s*0.18},{y+s*0.18} {x},{y+s} Q{x-s*0.18},{y+s*0.18} {x-s},{y} Q{x-s*0.18},{y-s*0.18} {x},{y-s}Z"
    glow=f'<circle cx="{x}" cy="{y}" r="{s*1.6}" fill="url(#g)"/>'
    return glow+f'<path d="{path}" fill="{GOLD}"/>'
def constellation(n,done,w,h,pad=16,r=7,offset=0):
    step=(w-2*pad)/max(1,n-1)
    pts=[(pad+i*step,h/2+(-1 if (i+offset)%2 else 1)*h*0.22*(1 if (i+offset)%3 else 0.6)) for i in range(n)]
    lines="".join(f'<line x1="{pts[i][0]}" y1="{pts[i][1]}" x2="{pts[i+1][0]}" y2="{pts[i+1][1]}" stroke="rgba(233,201,122,.55)" stroke-width="1.2"/>' for i in range(max(0,done-1)))
    return f'<svg width="{w}" height="{h}" viewBox="0 0 {w} {h}"><defs><radialGradient id="g"><stop offset="0" stop-color="rgba(233,201,122,.45)"/><stop offset="1" stop-color="rgba(233,201,122,0)"/></radialGradient></defs>{lines}'+"".join(star(x,y,i<done,r) for i,(x,y) in enumerate(pts))+'</svg>'
ring='''<div class="ring"><svg width="96" height="96"><circle cx="48" cy="48" r="40" stroke="rgba(255,255,255,.12)" stroke-width="7" fill="none"/><circle cx="48" cy="48" r="40" stroke="#c9a85a" stroke-width="7" fill="none" stroke-dasharray="251" stroke-dashoffset="188" transform="rotate(-90 48 48)" stroke-linecap="round"/></svg><span>9/36</span></div>'''
def cont(left,label=""):
    return f'''<div class="card cont">{left}<div><div class="small">Continue · Stage 1 · Week 2</div><b class="title">Name it</b><div class="row"><span class="small">Lesson 4</span><span class="btn">Continue</span></div>{label}</div></div>'''
weekstars=f'<div class="wk">{constellation(6,3,120,60,r=8)}</div>'
weeks="".join(f'<div class="w{" cur" if i==1 else ""}"><div class="wl">Week {i+1}</div>{constellation(6,[6,3,0,0,0,0][i],90,40,pad=10,r=5,offset=i)}</div>' for i in range(6))
all36=constellation(36,9,320,50,pad=8,r=4)
stage=lambda inner:f'<div class="card stage"><h3>Stage 1 · Arrive</h3><p class="small2">Learn to arrive: notice what is happening in you, name it, come back, and take small steps.</p>{inner}<div class="meta"><span>6 weeks</span><span>9 of 36 done</span></div></div>'
panels=[
 ("A · I dag (prototypen)","Ringen viser 9/36. Ingen stjerner.",cont(ring)+stage("")),
 ("B · Denne uges stjernebillede (anbefalet)","6 stjerner for ugen du er i. 3 tændte = 3 af ugens 6 lektioner. Skærmlæser: \"Week 2: 3 of 6 lessons done. 9 of 36 in Stage 1.\"",cont(weekstars,'<div class="small">Week 2 · 3 of 6</div>')+stage("")),
 ("C · Seks uger, seks små stjernebilleder","Ringen bliver. Stage 1-kortet får ét lille stjernebillede pr. uge; ugen du er i lyser mest.",cont(ring)+stage(f'<div class="weeks">{weeks}</div>')),
 ("D · Alle 36 på én linje (ikke anbefalet)","Viser problemet: stjernerne bliver for små til at glæde nogen.",cont(ring)+stage(f'<div class="all">{all36}</div>')),
]
css='''body{margin:0;background:#070a12;font-family:-apple-system,Inter,Helvetica,sans-serif;color:#f1ece3}
.grid{display:grid;grid-template-columns:repeat(4,390px);gap:28px;padding:28px}
.p{background:radial-gradient(ellipse at 50% 0%,#141a26,#070a12 70%);border-radius:28px;padding:22px 18px 26px;border:1px solid rgba(255,255,255,.08)}
.ph{font-weight:600;font-size:17px;color:#e9c97a;margin:0 0 6px}.pd{font-size:13px;color:#c3c6cf;margin:0 0 16px;min-height:52px;line-height:1.35}
.card{border-radius:24px;border:1px solid rgba(233,201,122,.35);background:rgba(24,28,38,.62);padding:18px;margin-bottom:16px}
.cont{display:flex;gap:16px;align-items:center}.ring{position:relative;width:96px;height:96px;flex:none}.ring span{position:absolute;inset:0;display:grid;place-items:center;font-weight:600}
.small{font-size:13px;color:#c3c6cf;margin-top:4px}.small2{font-size:14px;color:#c3c6cf;line-height:1.4}.title{font-family:Georgia,serif;font-weight:400;font-size:21px;display:block;margin:4px 0}
.row{display:flex;justify-content:space-between;align-items:center;gap:8px}.btn{border-radius:999px;background:#4a4232;border:1px solid #c9a85a;padding:8px 16px;font-weight:600}
.wk{flex:none;width:120px}.stage h3{font-family:Georgia,serif;font-weight:400;font-size:22px;margin:0 0 6px}.meta{display:flex;justify-content:space-between;font-size:14px;color:#c3c6cf;margin-top:10px}
.weeks{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px}.w{opacity:.55;text-align:center}.w.cur{opacity:1}.wl{font-size:11px;color:#c3c6cf}
.all{margin-top:8px}'''
html=f'<html><head><style>{css}</style></head><body><div class="grid">'+"".join(f'<div class="p"><p class="ph">{t}</p><p class="pd">{d}</p>{b}</div>' for t,d,b in panels)+'</div></body></html>'
open('progress-options.html','w').write(html)
