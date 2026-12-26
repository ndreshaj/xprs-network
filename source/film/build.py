import base64,json,glob,io,os,shutil,html
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
R=lambda p:open('src/'+p).read().strip()
def pan(i):
    # upright screens arrive on the applauding crew, then swing to the handover
    t=min(1,max(0,(i-226)/34)); return .175+.32*t*t*(3-2*t) if i<345 else .495
def one(a):
    i,f=a; im=Image.open(f).convert('RGB'); w,h=im.size
    d=io.BytesIO(); im.resize((1600,900),Image.LANCZOS).save(d,'WEBP',quality=76,method=4)
    cw=round(h*.5625); c=.545 if i<92 else .5 if i<218 else pan(i); x=round(w*c-cw/2)
    m=io.BytesIO(); im.crop((x,0,x+cw,h)).resize((576,1024),Image.LANCZOS).save(m,'WEBP',quality=76,method=4)
    return d.getvalue(),m.getvalue()
PAGES=[('home','/','Home'),('what-we-do','/what-we-do','What We Do'),('about','/about','About Us'),('contact','/contact','Contact')]
SERV=[('Website Design',1,'A website that looks like your business, reads clearly on any phone and makes it easy for customers to reach you.'),
('App Development',108,'Apps for your customers or your team, planned around the way you already work.'),
('Internal and Customer Facing Tools',166,'Orders, bookings, messages and customer details in one place, for the people who run the business and the people who buy from it.')]
if __name__=='__main__':
    fs=sorted(glob.glob('j/*.png'))
    with ProcessPoolExecutor() as p: F=list(p.map(one,enumerate(fs),chunksize=8))
    b=lambda q:base64.b64encode(q).decode()
    css=R('site.css').replace('__FONT__',b(open('npm/package/files/archivo-latin-standard-normal.woff2','rb').read()))
    logo,icon=R('logo.txt'),R('icon.txt')
    def make(preview,cur):
        def link(k,cls='',label=None,job=None):
            pg=next(p for p in PAGES if p[0]==k); q='?service='+job.replace(' ','%20') if job else ''
            c=f' class="{cls}"' if cls else ''; cu=' aria-current="page"' if k==cur and 'cta' not in cls else ''
            j=f' data-job="{job}"' if job else ''
            return f'<a href="{"#" if preview else pg[1]+q}" data-page-link="{k}"{j}{c}{cu}>{label or pg[2]}</a>'
        def pic(n,alt=''):
            u=(lambda kind:'data:image/webp;base64,'+b(F[n-1][kind=='phone'])) if preview else (lambda kind:f'/film/{kind}/{n:03d}.webp')
            return f'<picture><source media="(max-width:600px)" srcset="{u("phone")}"><img src="{u("wide")}" alt="{alt}" width="1600" height="900"{"" if n in(200,272,322) else " loading=lazy"}></picture>'
        img=f'<img src="{logo}" alt="XPRS Network" width="124" height="52">'
        head=f'''<a class="skip" href="#main">Skip to Content</a>
<header class="bar">{link('home','brand',img)}
<nav class="links" aria-label="Main">{''.join(link(p[0]) for p in PAGES)}</nav>
{link('contact','cta','Let&rsquo;s Build')}
<button class="burger" aria-label="Open Menu" aria-expanded="false" aria-controls="sheet"><i></i><i></i></button></header>
<nav class="sheet" id="sheet" aria-label="Menu">{''.join(link(p[0],'big') for p in PAGES)}<div><a href="tel:+15862757525">(586) 275-7525</a><a href="mailto:xprsnetwork@gmail.com">xprsnetwork@gmail.com</a><span>Washington Township, Michigan</span></div></nav>'''
        foot=f'''<footer>{link('home','',img)}<nav aria-label="Footer">{''.join(link(p[0]) for p in PAGES)}</nav><a href="tel:+15862757525">(586) 275-7525</a><a href="mailto:xprsnetwork@gmail.com">xprsnetwork@gmail.com</a><small><span>&copy; 2026 XPRS Network LLC. Washington Township, Michigan.</span><span>Built with AI</span></small></footer>'''
        form=f'''<form novalidate>
<label>Service<select name="job" required><option value="">Choose a Service</option>{''.join(f'<option>{s[0]}</option>' for s in SERV)}</select></label>
<label>Your Name<input name="name" autocomplete="name" autocapitalize="words" required></label>
<label>Phone Number<input name="phone" type="tel" autocomplete="tel" required></label>
<label>Project Details<textarea name="message"></textarea></label>
<input class="trap" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<button class="cta">Send Request</button><p class="state" role="status"></p></form>'''
        V={}
        V['home']=f'''<canvas id="film" aria-hidden="true"></canvas>
<div id="track"><div class="words">
<h1 class="line" id="w1">It starts with one tap.</h1><p class="line" id="w2">Look inside.</p>
<span class="tag" data-x="277" data-y="540">Bookings</span><span class="tag" data-x="625" data-y="566">Orders</span><span class="tag" data-x="1205" data-y="566">Messages</span>
<div id="ask"><h2>What&rsquo;s the problem?</h2></div>
<p class="line" id="w3">We build the fix.</p><p class="line" id="w4">Yours is next.</p>
<p id="hint"><i></i><span>Scroll</span></p></div></div>
<section id="enquiry" class="ask-form" aria-labelledby="eh"><h2 id="eh">What Do You Need Built?</h2>{form}</section>'''
        V['what-we-do']='<section class="scene">'+pic(200)+f'<div class="copy"><h1>What We Do</h1><p>We design websites, develop apps and build the tools a business runs on.</p></div></section>'+''.join(
            f'<section class="scene{" flip" if i%2==0 else ""}">{pic(SERV[i][1])}<div class="copy"><h2>{n}</h2><p>{t}</p>{link("contact","cta","Let&rsquo;s Build",n)}</div></section>' for i,(n,_,t) in enumerate(SERV))
        jobs=[('XPRS Network','Founder and Business Consultant','2024 to Present','Websites, apps, databases and automations for client businesses, from first conversation to training the team.'),
        ('KODE Labs','Senior Project Manager','2021 to 2024','Ran a portfolio of more than 50 smart building software projects.'),
        ('General Motors','Project Manager','2013 to 2021','Delivered technology projects for customer care, aftersales, purchasing and supply chain teams.')]
        V['about']=f'''<section class="scene who">{pic(272,'Nicholas Dreshaj, founder of XPRS Network, holding out a finished box')}<div class="copy"><h1>About Us</h1>
<p>XPRS Network is a digital solutions provider in Washington Township, Michigan. We design websites, develop apps and build the tools businesses use every day.</p>{link('contact','cta','Let&rsquo;s Build')}</div></section>
<section class="split"><div><h2>Nicholas Dreshaj</h2><p class="role">Founder and Business Consultant</p></div>
<div class="text"><p class="lead">Nicholas has spent more than 14 years leading technology projects, including at General Motors and KODE Labs. He started XPRS Network to bring that same discipline to businesses of every size.</p>
<p>He leads your project himself. He listens to what is slowing you down, turns it into a clear plan, and builds the website, app or tool that fixes it. You have one person to call, from the first conversation to launch.</p>
<p>He designs and builds with AI and modern app platforms, so less of the work is done by hand. When it is ready, he trains your team to use it.</p></div></section>
<section class="split"><div><h2>Experience</h2></div><ol class="jobs">{''.join(f'<li><h3>{c}</h3><p class="role">{t}, {y}</p><p>{d}</p></li>' for c,t,y,d in jobs)}</ol></section>
<section class="split"><div><h2>Training</h2></div><div class="text"><p class="lead">Certified in ClickUp and Glide.</p><p>Nicholas also builds with Airtable, Bubble, Webflow, FlutterFlow, Adalo, Zapier and n8n. He holds a Bachelor of Business Administration from the University of Detroit Mercy.</p>{link('contact','cta','Let&rsquo;s Build')}</div></section>'''
        V['contact']=f'''<section class="ask-form contact">{pic(322)}<div><h1>Contact Us</h1><dl class="facts"><div><dt>Phone</dt><dd><a href="tel:+15862757525">(586) 275-7525</a></dd></div><div><dt>Email</dt><dd><a href="mailto:xprsnetwork@gmail.com">xprsnetwork@gmail.com</a></dd></div><div><dt>Location</dt><dd>Washington Township, Michigan</dd></div></dl></div>{form}</section>'''
        film=cur=='home'
        T={'home':'XPRS Network | Digital Solutions Provider in Washington Township, Michigan','what-we-do':'What We Do | XPRS Network','about':'About Us | XPRS Network','contact':'Contact | XPRS Network'}[cur]
        D={'home':'Website design, app development, and internal and customer facing tools.','what-we-do':'Website design, app development, and internal and customer facing tools for businesses.','about':'Meet Nicholas Dreshaj, founder of XPRS Network in Washington Township, Michigan, with more than 14 years leading technology projects.','contact':'Contact XPRS Network about a website, an app or a business tool.'}[cur]
        keys=[p[0] for p in PAGES] if preview else [cur]
        main=''.join(f'<div data-view="{k}"{" class=view" if k!="home" else ""}{" hidden" if k!=cur else ""}>{V[k]}</div>' for k in keys)
        data=json.dumps({'d':[b(r[0]) for r in F],'m':[b(r[1]) for r in F]}) if preview else json.dumps({'base':'/film/','count':len(F)})
        fj=f'<script id="frames" type="application/json">{data}</script>\n<script>{R("film.js")}</script>' if film else ''
        return f'''<!DOCTYPE html>
<html lang="en"{' class="loading"' if film else ''}>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{T}</title><meta name="description" content="{D}"><link rel="icon" href="{icon}"><meta name="theme-color" content="#050a14">
<style>{css}{R('film.css') if film else ''}</style></head>
<body data-page="{cur}">{head}
<main id="main">{main}</main>
{foot}
{fj}
<script>{R('site.js')}</script></body></html>'''
    open('xprs-film.html','w').write(make(True,'home'))
    shutil.rmtree('site/public',ignore_errors=True)
    for k in('wide','phone'): os.makedirs('site/public/film/'+k)
    for i,r in enumerate(F):
        for k,q in zip(('wide','phone'),r): open(f'site/public/film/{k}/{i+1:03d}.webp','wb').write(q)
    for k,u,_ in PAGES: open('site/public/'+('index' if k=='home' else u[1:])+'.html','w').write(make(False,k))
    print(len(F),'frames; laptop',round(sum(len(r[0]) for r in F)/1e6,1),'phone',round(sum(len(r[1]) for r in F)/1e6,1),'preview',round(os.path.getsize('xprs-film.html')/1e6,1))
