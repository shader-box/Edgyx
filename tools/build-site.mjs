// Run node tools/build-site.mjs after building the production userscript.
// Static HTML keeps links, plan prices and help available without JavaScript.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../website/', import.meta.url));
const version = readFileSync(root + 'edgyx.user.js', 'utf8').match(/@version\s+([\d.]+)/)[1];
const invite = 'https://discord.gg/WGvuBQnsE9';
const script = '/edgyx.user.js?v=' + version;
const scriptUrl = 'https://edgyx.net/edgyx.user.js';
const focusStore = 'https://apps.apple.com/us/app/focus-userscripts-player/id1631941898';
const prices = [
  ['24 hours', '2.49', '7.49'], ['7 days', '8.99', '27.99'],
  ['30 days', '18.99', '59.99'], ['90 days', '34.99', '109.99'],
  ['180 days', '54.99', '174.99'], ['365 days', '94.99', '299.99'],
  ['Lifetime', '139.99', '449.99']
];
const browsers = ['Chrome', 'Edge', 'Firefox'];
const icon = name => `<svg class="icon" aria-hidden="true"><use href="/assets/icons.svg#${name}"/></svg>`;
const copyIcons = '<svg class="copy-icon" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M5 2.5h9A2.5 2.5 0 0 1 16.5 5v.5H10A4 4 0 0 0 6 9.5v9H5A2.5 2.5 0 0 1 2.5 16V5A2.5 2.5 0 0 1 5 2.5Z"/><rect x="8.5" y="8" width="13" height="13" rx="2.5"/></svg><svg class="copied-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4.5 4.5L19 7"/></svg>';
const discord = (label, cls='') => `<a class="${cls}" href="${invite}" target="_blank" rel="noopener noreferrer">${icon('discord')}${label}</a>`;
const brand = '<a class="brand" href="/"><img width="43" height="43" src="/assets/brand.webp" alt="">Edgyx</a>';
const browserIcon = name => `<img width="22" height="22" src="/assets/${name.toLowerCase()}.png" alt="">${name}`;
const browserList = `<div class="browsers">${browsers.map(name=>`<span>${browserIcon(name)}</span>`).join('')}</div>`;
const link = (href, label) => `<a class="text-link" href="${href}">${label}${icon('arrow-right')}</a>`;
const nav = [['/', 'Home'], ['/features/', 'Features'], ['/pricing/', 'Pricing'], ['/compatibility/', 'Compatibility'], ['/faq/', 'FAQ'], ['/dashboard/', 'Dashboard']];
const intro = (tag, title, body) => `<div class="intro"><div class="eyebrow">${tag}</div><h1>${title}</h1><p>${body}</p></div>`;
const footer = `<footer><div class="wrap">
  <div class="footer-grid">
    <div>${brand}<p>Edgenuity Bot with desktop and iOS setup guides.</p>${browserList}</div>
    <div><h3>Product</h3><a href="/features/">Features</a><a href="/pricing/">Key pricing</a><a href="/compatibility/">Compatibility</a><a href="/dashboard/">Session dashboard</a></div>
    <div><h3>Support</h3><a href="/download/">Installation guide</a><a href="/download/#installation-help">Troubleshooting</a><a href="/faq/">Help &amp; FAQ</a></div>
    <div><h3>Community</h3>${discord('Join Discord ↗','community')}<a href="/download/">Version ${version}</a></div>
  </div>
  <div class="credits"><span>© Edgyx · Made by Skyme</span><span>Independent software. Unaffiliated with Imagine Learning.</span></div>
</div></footer>`;
function page(path, title, desc, content) {
  const url = 'https://edgyx.net' + path;
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${url}">
<link rel="icon" href="/assets/brand.webp">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Edgyx">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="https://edgyx.net/logo.png">
<meta property="og:image:alt" content="Edgyx logo">
<meta name="theme-color" content="#0a0b0e">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${desc}">
<meta name="twitter:image" content="https://edgyx.net/logo.png">
<link rel="preload" href="/assets/plus-jakarta-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/site.css?v=studio14">
<noscript><style>.demo,.plan-choices,.summary-box,.filters,#menu{display:none}.terms button{display:flex;flex-wrap:wrap}.terms noscript{font-size:12px;color:#bbc9d9}.plan-layout,.hero-inner{display:block}nav{flex-wrap:wrap;height:auto;padding-block:12px}#links{position:static;display:flex;flex-wrap:wrap;order:3;width:100%;gap:12px}</style></noscript>
<script src="/pages.js?v=studio14" defer></script>
</head>
<body>
<a href="#main" class="skip">Skip to content</a>
<header class="mast"><nav class="wrap" aria-label="Main navigation">
  ${brand}
  <div id="links">${nav.map(([href,name])=>`<a href="${href}"${path===href?' aria-current="page"':''}>${name}</a>`).join('')}</div>
  <div class="nav-actions">${discord('<span>Discord</span>','discord')}<a class="button nav-button" href="/download/"${path==='/download/'?' aria-current="page"':''}>${icon('download')} Download</a>
  <button id="menu" aria-expanded="false" aria-controls="links" aria-label="Navigation">${icon('menu')}${icon('x')}</button></div>
</nav></header>
<main id="main">${content}</main>
${footer}
</body>
</html>
`;
  writeFileSync(root + path.slice(1) + 'index.html', html);
}

const questions = [
  ['What do I need to get started?', 'A supported browser, an Edgenuity account and an active Edgyx key. Use Tampermonkey on desktop, or see our <a href="/download/#ios-install">iPhone and iPad guide</a> for Focus Browser setup where eligible. You can try the homepage preview without a key.'],
  ['How do I get a key?', 'Choose a type and duration under <a href="/pricing/">Pricing</a>. Copy your selection and contact the Edgyx team on Discord about availability. Online checkout isn’t open yet.'],
  ['What’s the difference between Normal and Service?', 'A Normal key links to one account. A Service key can link to five different accounts. Using the same linked account on a second device doesn’t take another slot.'],
  ['When does the timer start?', 'Timed keys start when the team issues them. Each linked account shares the same expiry date. A lifetime key has no scheduled expiry.'],
  ['Can I try the panel here?', 'Yes. Drag the logo or title, toggle a feature, or switch to the palette tab to try a color. The demo resets when you refresh and never connects to a course.'],
  ['What information leaves my browser?', 'The Edgyx service stores your license binding and synced course progress. Activity tools can send question content to the service and AI requests may go to OpenRouter. If enabled, Discord logging sends activity details to the webhook you choose.'],
  ['Why is my key rejected?', 'Check for extra spaces, an expired or revoked key, or an account limit. Contact support with the error and the final four characters of your key. Keep the full key private.'],
  ['Why hasn’t my progress changed?', 'Visit your EdgeEX course overview for fresh totals. Open a lesson to record its visible activities. Sync this page reads the active tab. Bypassed activities are tracked separately.'],
  ['How do I update or disable Edgyx?', 'On desktop, open the <a href="/download/">installer</a> and confirm Update in Tampermonkey. On iPhone or iPad, see the <a href="/download/#ios-install">Focus Browser guide</a>. To disable Edgyx, turn it off in your script manager and refresh your course tab.'],
  ['Will every activity work?', 'Some graphs, writing prompts and custom activities need manual input. Check <a href="/compatibility/">platform compatibility</a> for details.']
];
const faqList = items => `<div class="questions">${items.map(([q,a])=>`<details><summary>${q}${icon('chevron-down')}</summary><p>${a}</p></details>`).join('\n')}</div>`;
const faq = (items=questions.slice(0,5)) => `<section class="section wrap faq" id="faq" data-reveal>
 <div><div class="eyebrow">Help center</div><h2>Common questions</h2><p>Need help with a key or installation?</p>${discord('Ask on Discord','text-link')}</div>
 <div>${faqList(items)}${link('/faq/','See all questions')}</div>
</section>`;
const pricing = `<div class="plans" data-plans>
  <div class="plan-choices" role="group" aria-label="Key type">
    <button aria-pressed="true" data-plan="Normal">${icon('user-round')} Normal <span>1 account</span></button>
    <button aria-pressed="false" data-plan="Service">${icon('users-round')} Service <span>Up to 5 accounts</span></button>
  </div>
  <div class="plan-layout">
    <div class="terms" role="group" aria-label="Key duration">
    ${prices.map(([term,normal,service],i)=>`<button data-term="${term}" data-normal="${normal}" data-service="${service}" aria-pressed="${i===2}">
      <span class="choice"></span>${term}<strong>$${normal}</strong><noscript>Service $${service}</noscript></button>`).join('\n')}
    </div>
    <div class="summary-box">
      <div class="ticket">
        <div>${icon('key-round')}<span id="kind">Normal key</span></div>
        <b id="duration">30 days</b>
        <div class="ticket-base"><span>EDGYX</span><span id="slots">1 account</span></div>
      </div>
      <div aria-live="polite" aria-atomic="true"><span class="sr" id="selection">Normal key · 30 days</span><strong id="price">$${prices[2][1]}</strong> <span>USD</span></div>
      <p id="timing">Your 30 days start when we issue the key.</p>
      <div class="order-actions">
        ${discord('Ask in Discord','button primary')}
        <button id="copy" type="button" class="copy-button" title="Copy your plan, duration and price" aria-label="Copy selection for Discord">${copyIcons}<span>Copy</span></button>
      </div>
      <div id="copyStatus" role="status">Copy your selection for Discord. Online checkout isn’t open yet.</div>
      <textarea id="copyText" aria-label="Selected plan details" rows="2" readonly hidden></textarea>
    </div>
  </div>
</div>`;
const setup = `<section class="wrap section setup" data-reveal>
  <div class="eyebrow">Setup</div><h2>From download to dashboard</h2>
  <ol class="how">
    <li>${icon('monitor')}<h3>Prepare your browser</h3><p>Choose your device and browser on the download page. Desktop uses Tampermonkey. The <a href="/download/#ios-install">iPhone and iPad guide</a> covers Focus Browser.</p>${link('/compatibility/','Check compatibility')}</li>
    <li>${icon('arrow-down-to-line')}<h3>Install Edgyx</h3><p>Follow the setup guide for your device and check that you have the latest version.</p>${link('/download/','See installation steps')}</li>
    <li>${icon('key-round')}<h3>Activate your key</h3><p>Sign in to your course, check the account and enter your key. Review the panel settings before you begin.</p>${link('/pricing/','Compare keys')}</li>
  </ol>
</section>`;
const spotlight = `<section class="wrap section" id="features" data-reveal>
  <div class="eyebrow">Features</div>
  <div class="section-head"><h2>One panel. <span>14 controls.</span></h2>${link('/features/','Explore all features')}</div>
  <div class="showcase">
    <article><div class="figure">
      <div class="progress-demo"><div>Course progress <b>68%</b></div><div class="track"><i></i></div><div><span>68 done</span><span>32 remaining</span></div></div>
    </div><h3>Track your course</h3><p>See EdgeEX totals and activity history under About. Bypassed activities get their own count.</p></article>
    <article><div class="figure"><div class="timing-demo">${icon('fast-forward')} Auto Advance <span>${icon('check')}</span></div>
      <div class="ticks" aria-hidden="true"><i></i></div><div class="range"><span>0s</span><span>15s</span><span>30s</span></div>
    </div><h3>Set the pace</h3><p>Choose a delay between activities. Set a different range for assignments and lessons.</p></article>
    <article><div class="figure theme-demo"><div class="theme-label">${icon('palette')} Panel theme <b>Blue</b></div><div id="colors" role="group" aria-label="Preview a panel theme"></div></div>
      <h3>Make it yours</h3><p>Try a swatch to change the demo above. Find all 15 themes in the panel’s Appearance settings.</p></article>
  </div>
</section>`;
const hero = `<section class="hero" aria-label="Edgyx overview">
  <div class="sky" aria-hidden="true"></div>
  <div class="wrap hero-inner">
    <div class="pitch">
      <a href="/download/" class="version"><svg class="layers" viewBox="0 0 24 24" aria-hidden="true"><path d="M1 6.7 12 1.5l11 5.2L12 12z"/><path d="m1 12 3.7-1.8 7.3 3.6 7.3-3.6L23 12l-11 5.4z"/><path d="m1 17.3 3.7-1.8 7.3 3.6 7.3-3.6 3.7 1.8-11 5.3z"/></svg> EDGYX <i>·</i> v${version} <i>·</i> Edgenuity Bot ${icon('chevron-right')}</a>
      <h1>Edgenuity,<br><span>at your pace.</span></h1>
      <p>Set lesson delays, take notes and track your progress with <strong>Edgyx</strong>. One panel built into Edgenuity and EdgeEX.</p>
      <div class="actions"><a class="button primary" href="#pricing">${icon('key-round')} Get a key ${icon('arrow-right')}</a><a class="button secondary" href="/features/">Explore features</a></div>
      <div class="supported"><span>Works with</span>${browserList}</div>
    </div>
    <div class="demo">
      <div class="panel-slot"><iframe title="Interactive Edgyx panel" src="/panel.html?v=9" width="346" height="540"></iframe></div>
      <div class="demo-tools"><span>Live preview</span><i></i>${icon('move')}<label><span class="sr">Panel position</span><select id="panelPosition"><option value="original">Drag to move</option><option value="left">Move left</option><option value="right">Move right</option></select>${icon('chevron-down')}</label>
      <i></i><button id="resetDemo">${icon('rotate-ccw')} Reset</button></div>
    </div>
  </div>
</section>`;
page('/', 'Edgyx | Edgenuity Bot', 'Try the Edgyx panel, compare Normal and Service keys, and get setup instructions for Edgenuity and EdgeEX on Chrome, Edge and Firefox.', `${hero}
${spotlight}
<div class="band"><section class="wrap section" id="pricing" data-reveal>
 <div class="eyebrow">Pricing</div><div class="section-head"><h2>Choose your key</h2>${link('/pricing/','Compare plans')}</div>
 <p>One account or up to five. All prices are in US dollars.</p>${pricing}
</section></div>
${setup}${faq()}`);
page('/pricing/','Edgyx Key Pricing | Normal &amp; Service','Compare Edgyx keys from 24 hours to lifetime. See prices in USD, account limits, when access starts and how to contact the team.', `
 <section class="wrap sub">${intro('Pricing','Choose your <span>Edgyx key.</span>','Normal covers one account. Service covers up to five. All prices are in US dollars.')}${pricing}</section>
 <section class="wrap section comparison" data-reveal>
   <div class="eyebrow">Plan comparison</div><h2>What each key covers</h2>
   <table><thead><tr><th scope="col">License</th><th scope="col">Normal</th><th scope="col">Service</th></tr></thead>
   <tbody>
   <tr><th scope="row">Linked accounts</th><td>1</td><td>Up to 5</td></tr>
   <tr><th scope="row">Duration</th><td>24 hours to lifetime</td><td>24 hours to lifetime</td></tr>
   <tr><th scope="row">Timer starts</th><td>At issue</td><td>At issue, shared across accounts</td></tr>
   <tr><th scope="row">Progress history</th><td>One account</td><td>Separate for each account</td></tr>
   </tbody></table>
   <p>Check the account you’re signed in to before activation. A new sign-in on the same linked account doesn’t use another slot.</p>
 </section>
 ${faq(questions.slice(1,4))}`);

const features = [
  ['Navigation','fast-forward','Auto Advance','Move on after an activity finishes. Set different wait times for lessons and assignments.'],
  ['Navigation','send','Auto Submit','Set a delay before submission. Leave it off when you want to review your work first.'],
  ['Study','book-open','Auto eNotes','Collect notes from supported reading and video activities in your course notebook.'],
  ['Study','notebook-pen','Auto Instruction/Vocab','Manage instruction and vocabulary activities separately from assignments.'],
  ['Study','clipboard-list','Auto Assignment','Choose how to handle an assignment when a question has no available answer.'],
  ['Study','list-checks','Auto Assessment','Manage assessment settings separately. Availability depends on the question format and course restrictions.'],
  ['Study','pencil-line','Auto Write','Configure writing help for supported prompts. AI features need a connected provider.'],
  ['Study','folder-open','Auto Project','Set preferences for project activities. Check individual instructions for uploads and other manual steps.'],
  ['Navigation','languages','Language Activity Skipper','Choose how to handle language and speaking activities where the course allows it.'],
  ['Navigation','video','Video Controls','Change playback speed on supported EdgeEX videos.'],
  ['Privacy','clock-3','Prevent Logout','Manage idle time during study sessions. Your school can still require a new sign-in.'],
  ['Privacy','eye-off','Censor Private Info','Hide personal details on supported course pages before sharing your screen.'],
  ['Connections','monitor','Session Link','Link your panel to the dashboard and check its live connection status from another device.'],
  ['Connections','message-square-text','Discord Alerts','Send activity notifications to your own Discord webhook. Choose whether to mention a recipient for important events.']
];
page('/features/','Edgyx Features | Edgenuity Bot Controls','Explore all 14 Edgyx controls for lesson navigation, notes, privacy and notifications. Search for a feature or filter by category.', `
<section class="wrap sub">
 ${intro('Feature library','Inside the <span>panel.</span>','Search the 14 controls by name or category. Select the gear next to a control in Edgyx to adjust its options.')}
 <div class="filters"><div role="group" aria-label="Filter features">${['All',...new Set(features.map(f=>f[0]))].map(g=>`<button data-filter="${g}" aria-pressed="${g==='All'}">${g}</button>`).join('')}</div>
 <label>${icon('search')}<input type="search" placeholder="Find a feature" aria-label="Search features"></label></div>
 <div class="library">${features.map(([group,symbol,name,info])=>`<article data-group="${group}"><div>${icon(symbol)}${group}</div><h3>${name}</h3><p>${info}</p>${name==='Session Link'?link('/dashboard/','Open dashboard'):''}</article>`).join('\n')}</div>
 <p id="empty" hidden>No matching controls. <button class="text-link">Clear search and filters</button></p>
</section>${faq([questions[4],questions[7],questions[9]])}`);
page('/compatibility/','Edgyx Compatibility | EdgeEX &amp; Classic Edgenuity','Check desktop browser requirements and find iPhone and iPad setup instructions for Edgyx.', `
<section class="wrap sub">
 ${intro('Compatibility','Check your <span>setup.</span>','Choose a browser with userscript support. Desktop browsers use Tampermonkey, and the iOS guide covers Focus Browser.')}
 <div class="platforms">
   <article>${icon('chart-no-axes-column')}<h2>EdgeEX</h2><p>Track course completion, adjust video playback and set lesson delays. Open the course overview for fresh totals and visit lessons for activity details.</p><p>Some custom activities and graphs need manual input.</p></article>
   <article>${icon('book-open')}<h2>Classic Edgenuity</h2><p>Use navigation, notes and writing tools where the course supports them. Some features need the Edgyx AI service.</p><p>Stored answer lookup and the EdgeEX progress tracker aren’t available here.</p></article>
 </div>
 <div class="browser-strip"><h3>Desktop browsers</h3>${browserList}${link('/download/','Installation guide')}</div>
 <div class="browser-strip"><h3>iPhone &amp; iPad</h3><p>Focus Browser · iOS / iPadOS 13 or later · App Store 16+</p>${link('/download/#ios-install','iOS installation guide')}</div>
 <p>Managed device? Check whether your school allows extensions and userscripts before choosing a key.</p>
</section>${faq([questions[0],questions[3],questions[9]])}`);
const troubleshooting = [
 ['The installer downloaded a file instead', 'Open the Tampermonkey dashboard, select Utilities and import the downloaded edgyx.user.js file. Confirm the name and version before installing.'],
 ['The panel doesn’t appear', 'Check that Edgyx is enabled in your browser’s script manager. Confirm that the browser and course site are supported and refresh the course tab. See the <a href="/download/#ios-install">iPhone and iPad guide</a> for Focus Browser.'],
 ['I keep seeing an update prompt', 'Check the version in your script manager. Update the active copy and refresh the original course tab. Close any duplicate course tabs.'],
 ['Does Focus Browser support every feature?', 'Focus supports userscripts, but availability can vary by iOS version and browser implementation. Check the panel after setup and report mobile-specific issues to support.'],
 ['Activation can’t reach Edgyx', 'Check your connection and try again later. If the problem continues, contact support with your browser and the error message. Never send your full key.']
];
page('/download/','Download Edgyx | Desktop, iPhone &amp; iPad','Find Edgyx setup instructions for desktop Chrome, Edge and Firefox, or the Focus Browser guide for iPhone and iPad.', `
<section class="wrap sub install">
 ${intro('Version '+version,'Install <span>Edgyx.</span>','Choose your device to view the setup instructions.')}
 <div class="device-tabs" role="group" aria-label="Choose your device" hidden>
   <button type="button" data-device="desktop-install" aria-controls="desktop-install" aria-pressed="true">${icon('monitor')} Computer</button>
   <button type="button" data-device="ios-install" aria-controls="ios-install" aria-pressed="false">${icon('panels-top-left')} iPhone &amp; iPad</button>
 </div>
 <div class="install-guide" id="desktop-install" data-install-guide>
 <div class="guide-heading"><h2>Computer setup</h2><p>Already have Tampermonkey? Open the installer and confirm Install or Update.</p></div>
 <div class="actions"><a class="button primary" href="${script}">${icon('download')} Install Edgyx ${version}</a><a class="button secondary" href="${script}" download="edgyx.user.js">Save file</a></div>
 <div class="browser-tabs" role="group" aria-label="Your browser">${browsers.map(name=>`<button data-browser="${name}" aria-pressed="${name==='Chrome'}">${browserIcon(name)}</button>`).join('')}</div>
 <ol class="steps">
   <li><h3>Install Tampermonkey</h3><p>Choose <b id="browser">Chrome</b> on the <a href="https://www.tampermonkey.net/" target="_blank" rel="noopener noreferrer">official download page ↗</a> and add the extension.</p></li>
   <li><h3>Allow userscripts</h3><p id="permission">Open your browser’s extensions page, select Tampermonkey and allow userscripts and access to your course site.</p></li>
   <li><h3>Add Edgyx</h3><p>Open the <a href="${script}">userscript installer</a>, check for version ${version} and confirm Install or Update.</p></li>
   <li><h3>Activate your key</h3><p>Refresh the course tab and check the signed-in account before entering a key. Select Activate and review the enabled controls. ${link('/pricing/','See key options')}</p></li>
 </ol>
 </div>
 <div class="install-guide" id="ios-install" data-install-guide>
   <div class="guide-heading"><h2>iPhone &amp; iPad setup</h2><p>Focus Browser supports userscripts on iOS and iPadOS.</p></div>
   <div class="mobile-requirements">
     <div class="requirement-icon">${icon('info')}</div>
     <div><h3>Before you begin</h3><p>Focus requires iOS or iPadOS 13 or later and has a 16+ App Store age rating. Use it only when you meet the age rating and your device allows it. Mobile feature availability can vary.</p></div>
   </div>
   <ol class="steps">
     <li><h3>Get Focus Browser</h3><p>Eligible users can install <b>Focus - Userscripts &amp; Player</b> from the official App Store.</p><a class="button secondary store-link" href="${focusStore}" target="_blank" rel="noopener noreferrer">View on App Store ${icon('arrow-up-right')}</a></li>
     <li><h3>Open the browser menu</h3><p>In Focus, tap the menu icon with three horizontal lines at the bottom right.</p></li>
     <li><h3>Find the script manager</h3><p>Select <b>Script</b> (the code icon) from the menu.</p></li>
     <li><h3>Import Edgyx</h3><p>Tap the options menu in the top right of the script manager, then choose <b>Import from URL</b>. Use the official Edgyx script address below.</p>
       <div class="script-copy"><textarea id="iosScriptUrl" aria-label="Edgyx script URL" rows="1" readonly spellcheck="false">${scriptUrl}</textarea><button type="button" id="copyIosScript" class="button secondary copy-button">${copyIcons}<span>Copy URL</span></button></div>
       <div class="copy-url-status" id="iosCopyStatus" role="status">You can also select the address to copy it manually.</div>
       <p>Paste the address into the import field and save when Focus displays the script. Confirm that its name is Edgyx and the version is ${version}.</p>
     </li>
     <li><h3>Open your dashboard</h3><p>Use Focus to open your Edgenuity dashboard and sign in. If the Edgyx activation screen appears, enter your existing license key. Review the controls before using the panel.</p></li>
   </ol>
   <div class="mobile-requirements"><div class="requirement-icon">${icon('refresh-cw')}</div><div><h3>Updating or disabling Edgyx</h3><p>Return to the script manager to update the existing Edgyx entry or turn it off. Refresh your course tab after any change.</p></div></div>
 </div>
</section>
<section class="wrap section faq" id="installation-help" data-reveal><div><div class="eyebrow">Troubleshooting</div><h2>Installation help</h2>${discord('Ask on Discord','text-link')}</div>${faqList(troubleshooting)}</section>`);
page('/faq/','Edgyx FAQ | Keys, Setup, Progress and Privacy','Find answers about Edgyx activation, account limits, data sharing, course tracking and installing updates.', `
<section class="wrap sub">
 ${intro('Help center','How can we <span>help?</span>','Start with these answers or talk to the Edgyx team in Discord.')}
 <div class="help"><aside>${link('/download/#installation-help','Installation help')}${link('/pricing/','Compare keys')}${discord('Ask on Discord','text-link')}</aside>${faqList(questions)}</div>
</section>`);
mkdirSync(root+'dashboard/',{recursive:true});
page('/dashboard/','Edgyx Session Link | Session Dashboard','View the availability of Edgyx Session Link and manage your session access.', `
<section class="wrap sub session-dashboard">
  <div class="section-head"><div><div class="eyebrow">Session Link</div><h1>Session dashboard</h1><p>Manage your connected devices in one place.</p></div>${link('/download/','Installation guide')}</div>
  <div class="session-status"><div class="session-status-icon">${icon('monitor')}</div><div><h2>Connect your device</h2><p>Enter your six-word phrase, then approve the matching request in your installed Edgyx panel.</p></div></div>
  <div class="session-empty"><h2>Session access</h2><form id="sessionLinkForm" class="session-pair"><label for="pairCode">Private seed phrase</label><input id="pairCode" type="password" required autocomplete="off" placeholder="Paste your seed phrase"><button class="button primary" type="submit">Connect</button></form>
  <div class="session-live-heading"><div><h3 id="linkedTitle">No connected session</h3><p id="linkedStatus" role="status">Enter your phrase to view live device status.</p></div><button id="unlinkDashboard" class="button secondary" type="button" hidden>Disconnect</button></div>
  <div id="sessionMetrics" hidden>
    <section class="course-dashboard">
      <div class="section-head"><div><h2>Course overview</h2><p id="courseAccessStatus" role="status">Approve course access in the installed panel to view your progress here.</p></div></div>
      <button id="requestCourseAccess" class="button primary" type="button">Request course access</button>
      <div class="course-approval" id="courseApproval" hidden><div><strong>Waiting for approval</strong><p>Check the matching number in your Edgyx panel, then select Approve.</p></div><b id="approvalMatch"></b><button id="cancelCourseRequest" type="button" class="button secondary">Cancel</button></div>
      <div id="courseData" hidden>
        <div class="course-current"><div><span>Current class</span><h3 id="activeClass">Waiting for a class</h3></div><div><span>Current activity</span><h3 id="activeActivity">Waiting for an activity</h3></div></div>
        <div class="course-selector"><label for="dashboardCourse">Tracked class</label><select id="dashboardCourse"></select><button class="button secondary" id="lockCourseData" type="button">Lock course details</button></div>
        <div class="course-progress-card"><div><strong id="dashboardPercent">Unknown</strong><span>Course completion</span></div><progress id="dashboardProgress" max="100" value="0" aria-label="Course completion"></progress><p id="courseSyncStatus"></p></div>
        <div class="course-counts"><article><span>Finished</span><strong id="dashboardCompleted">Unknown</strong></article><article><span>Remaining</span><strong id="dashboardRemaining">Unknown</strong></article><article><span>Bypassed · tracked</span><strong id="dashboardBypassed">0</strong></article></div>
        <div class="course-history"><div class="section-head"><h3>Activity history</h3><label>Filter <select id="dashboardActivityFilter"><option value="all">All observed</option><option value="completed">Completed</option><option value="teacher_completed">Teacher marked</option><option value="bypassed">Bypassed</option><option value="current">Current</option></select></label></div><div id="dashboardActivities"></div></div>
        <p class="course-note" id="courseAccessExpiry"></p>
      </div>
    </section>
    <details class="connection-secondary"><summary>Device and connection details</summary>
    <div class="session-metrics">
      <article><span>${icon('monitor')} Device</span><strong id="sessionDevice">Unknown</strong><p id="sessionBrowser">Browser</p></article>
      <article><span>${icon('clock-3')} Session duration</span><strong id="sessionUptime">0m</strong><p id="sessionStarted"></p></article>
      <article><span>${icon('refresh-cw')} Connection updates</span><strong id="sessionHeartbeats">0</strong><p>Expected every 15 seconds</p></article>
      <article><span>${icon('panels-top-left')} Edgyx version</span><strong id="sessionVersion">Unknown</strong><p id="sessionPlatform"></p></article>
    </div>
    <div class="session-detail"><div><h3>Connection details</h3><p>Keep this dashboard open for automatic updates. Stop Session Link in your panel to go offline.</p></div><dl><dt>Last contact</dt><dd id="sessionLastSeen">Unknown</dd><dt>Current state</dt><dd id="sessionState">Offline</dd></dl></div>
    </details>
  </div></div>
  <div class="session-help"><h3>Need help with your session?</h3>${discord('Contact support','button secondary')}</div>
</section>`);
const panel = root + 'panel.html';
writeFileSync(panel, readFileSync(panel, 'utf8').replace(/(Interactive preview · v|class="version-badge">v)[\d.]+/g, (_,prefix)=>prefix+version));
console.log('Built seven Edgyx pages for v'+version);
