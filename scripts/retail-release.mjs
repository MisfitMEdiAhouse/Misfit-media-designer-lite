import fs from 'node:fs';
import path from 'node:path';
// Publication allowlist: source files are not changed or deleted.
// Vite-generated assets remain public browser code; never include protected logic there.
const allowed = new Set([
  "index.html",
  "gaming.html",
  "gta.html",
  ".well-known/ucp",
  "shopify-shopping-agent.json",
  "ai-products.json",
  "offers.json",
  "contact.json",
  "llms.txt",
  "robots.txt",
  "sitemap.xml",
  "auto-edge-demo.html",
  "auto-edge-qr-dealer.svg",
  "auto-edge-qr-partner.svg",
  "auto-edge-qr-ref.svg",
  "auto-edge-qr-vehicle.svg",
  "caj-affiliate.html",
  "caj-live.html",
  "client-launch.html",
  "client-referral.html",
  "coffee-restored.html",
  "facing-5-to-life.html",
  "coffee-assets/drugs-island.webp",
  "coffee-assets/drugs-maker.webp",
  "coffee-assets/drugs-product.webp",
  "coffeeandajoint/assets/authorized-crate-catalog.jpg",
  "coffeeandajoint/assets/drugs-hat-island.png",
  "coffeeandajoint/assets/drugs-hat-maker.png",
  "coffeeandajoint/assets/drugs-hat-product.png",
  "coffeeandjoint/assets/authorized-crate-catalog.jpg",
  "coffeeandjoint/assets/classic-herb-hero-mobile.webp",
  "coffeeandjoint/assets/classic-herb-hero-wide.webp",
  "coffeeandjoint/assets/classic-herb-patch.webp",
  "coffeeandjoint/assets/drugs-hat-catalog.webp",
  "coffeeandjoint/assets/drugs-hat-worn.webp",
  "coffeeandjoint/assets/titties-patch.svg",
  "coffeeandjoint/classic-herb-product.svg",
  "coffeeandjoint/drugs-hat-product.svg",
  "golden-activate-v2.html",
  "golden-activate.html",
  "golden-activation-wizard.js",
  "golden-domain-suggestions.js",
  "golden-mobile-polish.css",
  "golden-preview-runtime.js",
  "golden-wix-bridge.js",
  "misfit-logo.svg",
  "misfit-skull.svg",
  "neon-skull-rose.png",
  "misfit-referral-runtime.js",
  "misfit-road-lab-hero.webp",
  "misfit-road-lab-mark.webp",
  "roads-co-logo.svg",
  "roads-merch.webp",
  "roads-misfit-black-flag-lockup.webp",
  "roads-tuner.webp",
  "roads-wheel-offroad.svg",
  "roads-wheel-street.svg",
  "roads-wheel-track.svg",
  "roads-wheel.webp",
  "misfit-trader-rig-bg.webp",
  "trader-experience-upgrade.js",
  "trader-tour-bottom-sheet-fix.js",
  "trader-tour-dialin.js",
  "trader-tour-intro-restore.js",
  "trader-tour-scroll-sync.js",
  "trader-tour-v4.js",
  "trader-visual-learning.js",
  "trader-gta-agent-offer.json",
  "tyler-crate-catalog-v17.webp"
]);
const dist = path.resolve('dist');
if (!fs.existsSync(path.join(dist,'index.html')) || fs.realpathSync(dist)!==dist) throw new Error('Expected a local Vite dist directory');
const retained=[],withheld=[];
function visit(dir){
 for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
  const full=path.join(dir,entry.name),rel=path.relative(dist,full).split(path.sep).join('/');
  if(entry.isSymbolicLink()) throw new Error('Unexpected symbolic link in release output');
  if(entry.isDirectory()){visit(full);continue;}
  const generated=/^assets\/[\w.-]+\.(?:js|css|png|jpe?g|webp|svg|woff2?|ttf|ico|gif|avif|mp3|mp4)$/.test(rel);
  if(!allowed.has(rel)&&!generated){fs.unlinkSync(full);withheld.push(rel);continue;}
  retained.push(rel);
 }
}
visit(dist);
const required=['index.html','gaming.html','gta.html','auto-edge-demo.html','auto-edge-qr-dealer.svg','auto-edge-qr-partner.svg','auto-edge-qr-ref.svg','auto-edge-qr-vehicle.svg','offers.json','contact.json','ai-products.json','llms.txt','sitemap.xml','misfit-trader-rig-bg.webp','golden-mobile-polish.css','trader-tour-v4.js'];
for(const f of required)if(!retained.includes(f))throw new Error('Missing required storefront artifact: '+f);
const patterns=[/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,/\b(?:sk_live_|rk_live_)[A-Za-z0-9]{16,}/,/\bsb_secret_[A-Za-z0-9_-]{15,}/,/\bsk-(?:proj-)?[A-Za-z0-9_-]{35,}/,/\b(?:ghp_|ghs_|github_pat_)[A-Za-z0-9_]{20,}/];
for(const f of retained.filter(x=>/\.(?:js|json|html|txt|md|css)$/.test(x))){
 const s=fs.readFileSync(path.join(dist,f),'utf8');
 if(patterns.some(p=>p.test(s)))throw new Error('Potential secret pattern in storefront artifact: '+f);
}
console.log('Retail publication boundary: '+retained.length+' allowed artifacts; '+withheld.length+' unapproved artifacts withheld from dist. Original source untouched.');
