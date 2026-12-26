// Builds the pages in public/ from this folder. Run: node source/site/build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), out = path.join(here, '../../public');
const read = f => fs.readFileSync(path.join(here, f), 'utf8');

const TEL = '<a href="tel:+15862757525">(586) 275-7525</a>', MAIL = '<a href="mailto:xprsnetwork@gmail.com">xprsnetwork@gmail.com</a>';
const PAGES = [['/', 'Home'], ['/what-we-do', 'What We Do'], ['/our-work', 'Our Work'], ['/about', 'About Us'], ['/contact', 'Contact']];

// Drawings for the three services
const DRAW = {
web: `<svg viewBox="0 0 400 230" aria-hidden="true"><rect x="52" y="34" width="296" height="230" rx="10" fill="#182a54"/><rect x="60" y="58" width="280" height="200" fill="#fff"/><circle cx="68" cy="46" r="4" fill="#a9d4ff"/><circle cx="82" cy="46" r="4" fill="#a9d4ff"/><rect x="60" y="58" width="280" height="86" fill="#253b6e"/><rect x="78" y="78" width="118" height="12" rx="3" fill="#fff"/><rect x="78" y="97" width="86" height="12" rx="3" fill="#fff"/><rect x="78" y="119" width="58" height="15" rx="4" fill="#f6cf93"/><circle cx="276" cy="112" r="38" fill="#a9d4ff"/><path d="M60 144h280v0z"/><g fill="#d3e8fc"><rect x="78" y="162" width="74" height="80" rx="5"/><rect x="163" y="162" width="74" height="80" rx="5"/><rect x="248" y="162" width="74" height="80" rx="5"/></g></svg>`,
app: `<svg viewBox="0 0 400 230" aria-hidden="true"><rect x="196" y="58" width="118" height="220" rx="18" fill="#253b6e"/><rect x="204" y="68" width="102" height="200" rx="11" fill="#a9d4ff"/><rect x="104" y="28" width="132" height="250" rx="20" fill="#182a54"/><rect x="112" y="38" width="116" height="230" rx="13" fill="#fff"/><rect x="124" y="54" width="60" height="10" rx="3" fill="#253b6e"/><rect x="124" y="76" width="92" height="54" rx="7" fill="#253b6e"/><path d="M152 103l12 12 24-24" fill="none" stroke="#f6cf93" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><rect x="124" y="140" width="92" height="26" rx="6" fill="#d3e8fc"/><rect x="124" y="173" width="92" height="26" rx="6" fill="#d3e8fc"/><rect x="124" y="208" width="92" height="30" rx="6" fill="#f6cf93"/></svg>`,
tool: `<svg viewBox="0 0 400 230" aria-hidden="true"><rect x="40" y="38" width="320" height="220" rx="10" fill="#fff"/><path d="M50 38h60v192H40V48a10 10 0 0 1 10-10z" fill="#182a54"/><g fill="#a9d4ff"><rect x="54" y="60" width="42" height="8" rx="3"/><rect x="54" y="82" width="42" height="8" rx="3"/><rect x="54" y="104" width="42" height="8" rx="3"/></g><rect x="128" y="58" width="92" height="12" rx="3" fill="#182a54"/><g fill="#d3e8fc"><rect x="128" y="86" width="214" height="28" rx="5"/><rect x="128" y="154" width="214" height="28" rx="5"/><rect x="128" y="188" width="214" height="28" rx="5"/></g><rect x="128" y="120" width="214" height="28" rx="5" fill="#f6cf93"/><g fill="#253b6e"><rect x="138" y="96" width="70" height="8" rx="3"/><rect x="138" y="130" width="92" height="8" rx="3"/><rect x="138" y="164" width="58" height="8" rx="3"/><rect x="138" y="198" width="80" height="8" rx="3"/><circle cx="326" cy="100" r="6"/><circle cx="326" cy="134" r="6"/><circle cx="326" cy="168" r="6"/><circle cx="326" cy="202" r="6"/></g></svg>`,
};
const SERV = [
 { id: 'website-design', name: 'Website Design', art: 'web', text: 'A website that looks like your business, reads clearly on any phone and makes it easy for customers to reach you.',
   fit: ['Your site is hard to use on a phone', 'Customers call to ask what the site should tell them', 'You have no website yet, or one you have outgrown'],
   make: ['New websites and redesigns', 'Online ordering and scheduling', 'Request and contact forms', 'Calendars and social links'] },
 { id: 'app-development', name: 'App Development', art: 'app', text: 'Apps for your customers or your team, planned around the way you already work.',
   fit: ['Customers come back often and want a quicker way in', 'Your team works away from a desk', 'You are juggling several apps that do not talk to each other'],
   make: ['Customer apps', 'Team apps', 'Booking and ordering apps', 'Apps that work with your website'] },
 { id: 'business-tools', name: 'Internal and Customer Facing Tools', art: 'tool', text: 'Orders, bookings, messages and customer details in one place, for the people who run the business and the people who buy from it.',
   fit: ['The same details get typed into more than one place', 'Orders or bookings get lost in calls, texts and paper', 'Only one person knows where everything is'],
   make: ['Client and staff management', 'Databases to replace scattered spreadsheets', 'Automations for repeat work', 'Customer portals'] },
];
const FIX = [
 ['Our website looks dated or is hard to use on a phone', 'We redesign it so people can read it, trust it and reach you from any screen.', 'Website Design'],
 ['We take orders or bookings by phone and lose track', 'Customers order or book online. Each request lands on one list that your whole team can see.', 'Internal and Customer Facing Tools'],
 ['We type the same information into three places', 'We put it in one database and automate the copying, so each detail is entered once.', 'Internal and Customer Facing Tools'],
 ['Our regular customers want something quicker', 'An app gives them your business in a tap, with ordering, booking or messages built in.', 'App Development'],
 ['We know something is slow, but not how to fix it', 'Tell us how a normal day runs. We will find the slow part with you and suggest a plan.', 'Not Sure Yet'],
];
// Facts taken from the projects section of the current xprsnetwork.com
const WORK = [
 { name: 'Zorbas Family Dining', sub: 'Family-run restaurant in Clinton Township, Michigan, since 1974', did: ['New website', 'Online ordering', 'Social media management', 'Third-party app management'] },
 { name: 'Drive with Luca', sub: 'Private driving service in Metro Detroit', url: 'https://www.lucarides.com/', did: ['New website', 'Online scheduling', 'Client and driver management', 'Personalized mobile app', 'Social media management'] },
 { name: 'Drita Soccer Club', sub: 'Men’s amateur soccer club in Michigan', url: 'https://www.dritasoccer.com/', did: ['New website', 'Schedule integration', 'Social media management'] },
];
const STEPS = [['We Listen', 'You tell us what is slowing you down and how things work today.'], ['We Plan', 'You get a clear plan for the website, app or tool that fixes it.'], ['We Build', 'Nicholas leads the work himself, so you always have one person to call.'], ['We Train', 'When it is ready, your team learns how to use it.']];
const EXP = [['XPRS Network', 'Founder and Business Consultant', '2024 to Present', 'Websites, apps, databases and automations for client businesses, from first conversation to training the team.'], ['KODE Labs', 'Senior Project Manager', '2021 to 2024', 'Ran a portfolio of more than 50 smart building software projects.'], ['General Motors', 'Project Manager', '2013 to 2021', 'Delivered technology projects for customer care, aftersales, purchasing and supply chain teams.']];

const ask = job => '/contact' + (job ? '?service=' + encodeURIComponent(job) : '');
const pic = (n, alt, lazy = true) => `<picture><source media="(max-width:600px)" srcset="/film/phone/${n}.webp"><img src="/film/wide/${n}.webp" alt="${alt}" width="1600" height="900"${lazy ? ' loading="lazy"' : ''}></picture>`;
const wide = (n, alt) => `<picture><img src="/film/wide/${n}.webp" alt="${alt}" width="1600" height="900" loading="lazy"></picture>`;
const list = (c, a) => `<ul class="${c}">${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const facts = `<dl class="facts"><div><dt>Phone</dt><dd>${TEL}</dd></div><div><dt>Email</dt><dd>${MAIL}</dd></div><div><dt>Location</dt><dd>Washington Township, Michigan</dd></div></dl>`;
const form = `<form id="request" method="post" action="/api/enquiry" novalidate>
<label for="job">What Do You Need?<select id="job" name="job" required><option value="">Choose a Service</option>${[...SERV.map(s => s.name), 'Not Sure Yet'].map(n => `<option>${n}</option>`).join('')}</select></label>
<label class="half" for="name">Your Name<input id="name" name="name" autocomplete="name" autocapitalize="words" required></label>
<label class="half" for="phone">Phone Number<input id="phone" name="phone" type="tel" autocomplete="tel" required></label>
<label for="email"><b>Email <span>(Optional)</span></b><input id="email" name="email" type="email" autocomplete="email"></label>
<label for="message"><b>Project Details <span>(Optional)</span></b><textarea id="message" name="message"></textarea></label>
<input class="trap" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<button class="cta navy">Send Request</button><p class="state" role="status"></p></form>`;
const jobs = `<ul class="jobs">${WORK.map(w => `<li><div><h3>${w.name}</h3><p class="sub">${w.sub}</p>${w.url ? `<a class="more" href="${w.url}" target="_blank" rel="noopener">Visit the Site</a>` : ''}</div>${list('did', w.did)}</li>`).join('')}</ul>`;
const steps = `<ol class="steps">${STEPS.map(s => `<li><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join('')}</ol>`;
const closing = `<section class="band sky"><div class="ask"><div><h2>Tell Us What You Need Built</h2><p class="lede">A few lines is enough to start. If you would rather talk it through, call.</p>${facts}</div>${form}</div></section>`;
const nudge = `<section class="band dark"><h2>Have a Project in Mind?</h2><div class="acts"><a class="cta" href="/contact">Let&rsquo;s Build</a><span>or call ${TEL.replace('<a', '<a class="more"')}</span></div></section>`;

const demo = `<div class="demo"><div class="pair">
<div class="phone"><div class="screen"><div class="book"><b>Book a Visit</b>
<fieldset><legend>Service</legend><div class="pick job" data-kind="job">${['Oil Change', 'Brakes', 'New Tires'].map((x, i) => `<button type="button" aria-pressed="${!i}">${x}</button>`).join('')}</div></fieldset>
<fieldset><legend>Time today</legend><div class="pick time" data-kind="time">${['10:30', '1:00', '3:30'].map((x, i) => `<button type="button" aria-pressed="${!i}">${x}</button>`).join('')}</div></fieldset>
<button type="button" class="cta go">Book It</button></div>
<div class="done" hidden><svg class="tick" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="28" fill="#253b6e"/><path d="M16 29l8 8 16-17" fill="none" stroke="#f6cf93" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg><b tabindex="-1">You&rsquo;re Booked</b><p class="said"></p><p class="now" role="status"></p><button type="button" class="cta navy again">Start Over</button></div>
</div></div>
<div class="board"><b>Today at the Shop</b><ul>
<li><time>9:00</time><div>Brakes<small>By phone</small></div><span class="stat">Ready</span></li>
<li><time>11:15</time><div>New Tires<small>Walk-in</small></div><span class="stat">In progress</span></li>
<li><time>2:00</time><div>Oil Change<small>From the website</small></div><span class="stat">Booked</span></li>
</ul></div></div>
<p class="note">Try it: book on the phone, then work the job from the shop&rsquo;s list. The auto shop is a made-up example.</p></div>`;

const V = {
'/': { title: 'XPRS Network | Websites, Apps and Business Tools in Michigan', desc: 'XPRS Network in Washington Township, Michigan designs websites, develops apps and builds the internal and customer facing tools a business runs on.', body: `
<section class="band dark hero"><div><h1>Websites, Apps and Tools Built Around Your Business</h1><p class="lede">Your customers get an easy way to order, book and reach you. Your team gets one place to run it all.</p><div class="acts"><a class="cta" href="/contact">Let&rsquo;s Build</a><a class="more" href="/our-work">See Our Work</a></div></div>${demo}</section>
<section class="band"><div class="head"><h2>What We Do</h2></div><ul class="three">${SERV.map(s => `<li>${DRAW[s.art]}<h3>${s.name}</h3><p>${s.text}</p><a class="more" href="/what-we-do#${s.id}">More About ${s.name === SERV[2].name ? 'Tools' : s.name}</a></li>`).join('')}</ul></section>
<section class="band sky"><div class="split"><div><h2>What&rsquo;s Slowing You Down?</h2><p class="lede">Pick the one that sounds familiar and see how we would fix it.</p></div><div class="fix">${FIX.map((f, i) => `<details name="fix"${i ? '' : ' open'}><summary>${f[0]}</summary><div><p>${f[1]}</p><a class="more" href="${ask(f[2])}">Ask About This</a></div></details>`).join('')}</div></div></section>
<section class="band"><div class="head"><h2>Our Work</h2></div>${jobs}</section>
<section class="owner dark">${wide('255', 'Nicholas Dreshaj, founder of XPRS Network, holding an XPRS Network box, in a scene from our film')}<div><h2>Work Directly With the Owner</h2><p class="lede">Nicholas Dreshaj has spent more than 14 years leading technology projects, including at General Motors and KODE Labs. He leads your project himself, from the first conversation to launch.</p><div class="acts"><a class="cta" href="/about">Meet Nicholas</a></div></div></section>
<section class="band"><div class="head"><h2>How a Project Works</h2></div>${steps}</section>
<section class="film dark">${pic('108', '')}<div class="band"><h2>See It as a Film</h2><p class="lede">Scroll from one tap on a phone to a finished build.</p><div class="acts"><a class="cta" href="/our-film">Watch Our Film</a></div></div></section>
${closing}` },
'/what-we-do': { title: 'What We Do | XPRS Network', desc: 'Website design, app development, and internal and customer facing tools for businesses.', body: `
<section class="band dark top"><h1>What We Do</h1><p class="lede">We design websites, develop apps and build the tools a business runs on.</p></section>
${SERV.map(s => `<section class="band service" id="${s.id}">${DRAW[s.art]}<div><h2>${s.name}</h2><p class="lede">${s.text}</p><h3>A Good Fit If</h3>${list('did', s.fit)}<h3>What We Can Build</h3>${list('did', s.make)}<div class="acts"><a class="cta navy" href="${ask(s.name)}">Ask About ${s.art === 'web' ? 'a Website' : s.art === 'app' ? 'an App' : 'a Tool'}</a></div></div></section>`).join('')}
<section class="band sky"><div class="head"><h2>How a Project Works</h2></div>${steps}</section>${nudge}` },
'/our-work': { title: 'Our Work | XPRS Network', desc: 'Websites, scheduling, ordering and apps XPRS Network has built for Michigan businesses and clubs.', body: `
<section class="band dark top"><h1>Our Work</h1><p class="lede">A restaurant, a driving service and a soccer club, all here in Michigan.</p></section>
<section class="band">${jobs}</section>${nudge}` },
'/about': { title: 'About Us | XPRS Network', desc: 'Meet Nicholas Dreshaj, founder of XPRS Network in Washington Township, Michigan, with more than 14 years leading technology projects.', body: `
<section class="owner dark">${wide('255', 'Nicholas Dreshaj, founder of XPRS Network, holding an XPRS Network box, in a scene from our film').replace(' loading="lazy"', '')}<div><h1>About Us</h1><p class="lede">XPRS Network is a digital solutions provider in Washington Township, Michigan. We design websites, develop apps and build the tools businesses use every day.</p><div class="acts"><a class="cta" href="/contact">Let&rsquo;s Build</a><a class="more" href="/our-film">Watch Our Film</a></div></div></section>
<section class="band"><div class="split"><div><h2>Nicholas Dreshaj</h2><p class="lede">Founder and Business Consultant</p></div><div class="text"><p>Nicholas has spent more than 14 years leading technology projects, including at General Motors and KODE Labs. He started XPRS Network to bring that same discipline to businesses of every size.</p><p>He leads your project himself. He listens to what is slowing you down, turns it into a clear plan, and builds the website, app or tool that fixes it. You have one person to call, from the first conversation to launch.</p><p>He designs and builds with AI and modern app platforms, so less of the work is done by hand. When it is ready, he trains your team to use it.</p></div></div></section>
<section class="band sky"><div class="split"><h2>Experience</h2><ol class="exp">${EXP.map(e => `<li><h3>${e[0]}</h3><p class="when">${e[1]}, ${e[2]}</p><p>${e[3]}</p></li>`).join('')}</ol></div></section>
<section class="band"><div class="split"><h2>Training and Tools</h2><div class="text"><p>Certified in ClickUp and Glide.</p><p>Nicholas also builds with Airtable, Bubble, Webflow, FlutterFlow, Adalo, Zapier and n8n.</p><p>He holds a Bachelor of Business Administration from the University of Detroit Mercy.</p></div></div></section>${nudge}` },
'/contact': { title: 'Contact | XPRS Network', desc: 'Contact XPRS Network about a website, an app or a business tool. Call (586) 275-7525.', body: `
<section class="band sky"><div class="ask"><div><h1>Contact Us</h1><p class="lede">Tell us what you need built, or what is slowing you down. If you are not sure what you need, say that and we will work it out together.</p>${facts}</div>${form}</div></section>` },
'/404': { title: 'Page Not Found | XPRS Network', desc: 'This page is not here.', body: `<section class="band dark top"><h1>This Page Is Not Here</h1><p class="lede">The link may be old or mistyped.</p><div class="acts"><a class="cta" href="/">Go to Home</a><a class="more" href="/contact">Contact Us</a></div></section>` },
};
const logo = '<img src="/assets/logo.webp" alt="XPRS Network" width="420" height="175">';
const nav = (cur, cls = '') => PAGES.map(([u, n]) => `<a href="${u}"${cls}${u === cur ? ' aria-current="page"' : ''}>${n}</a>`).join('');
function page(u, { title, desc, body }) {
 return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title><meta name="description" content="${desc}"><link rel="icon" href="/assets/icon.png"><meta name="theme-color" content="#253b6e">
<link rel="preload" href="/assets/archivo.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/assets/site.css"></head>
<body><a class="skip" href="#main">Skip to Content</a>
<header class="bar"><a href="/" class="brand">${logo}</a><nav class="links" aria-label="Main">${nav(u)}</nav><a href="/contact" class="cta">Let&rsquo;s Build</a>
<button class="burger" aria-label="Open Menu" aria-expanded="false" aria-controls="sheet"><i></i><i></i></button></header>
<nav class="sheet" id="sheet" aria-label="Menu">${nav(u, ' class="big"')}<div>${TEL}${MAIL}<span>Washington Township, Michigan</span></div></nav>
<main id="main">${body}</main>
<footer><a href="/">${logo}</a><nav aria-label="Footer">${nav(u)}<a href="/our-film">Our Film</a></nav><div>${TEL}${MAIL}</div><small><span>&copy; 2026 XPRS Network LLC. Washington Township, Michigan.</span><span>Built with AI</span></small></footer>
<script src="/assets/site.js"></script></body></html>
`;
}
for (const [u, v] of Object.entries(V)) fs.writeFileSync(path.join(out, u === '/' ? 'index.html' : u.slice(1) + '.html'), page(u, v));
for (const f of ['site.css', 'site.js']) fs.copyFileSync(path.join(here, f), path.join(out, 'assets', f));

// The scroll film keeps its own look. Only its menu, title and page address change.
let film = read('../film/page.html');
const swap = (a, b) => { if (!film.includes(a)) throw new Error('Film page changed: ' + a.slice(0, 80)); film = film.split(a).join(b); };
swap(' aria-current="page"', '');
for (const c of ['', ' class="big"']) swap(`<a href="/about" data-page-link="about"${c}>`, `<a href="/our-work"${c}>Our Work</a><a href="/about" data-page-link="about"${c}>`);
film = film.replace(/<title>.*?<\/title>/, '<title>Our Film | XPRS Network</title>');
fs.writeFileSync(path.join(out, 'our-film.html'), film);
console.log('Built', Object.keys(V).length + 1, 'pages');
