const ISSUER='GBDGYE4ANVQH445JLAEC3EHQW2CGU4XLVQ35XYUZ26LI7TMYLERQ5JTS';
const TOKENS=['AIR', 'AIRCANADA', 'AIRLINES', 'ALASKA', 'ALLEGIANT', 'BOEING', 'CESSNA', 'DELTA', 'DHL', 'EMIRATES', 'ENVOY', 'FEDEX', 'FRONTIER', 'GULFSTREAM', 'JETBLUE', 'MARTIN', 'SOUTHWEST', 'SPIRIT', 'UNITED', 'UPS'];
const grid=document.getElementById('tokenGrid');
function tradeUrl(code){return `https://stellarterm.com/exchange/${encodeURIComponent(code)}-${ISSUER}/XLM-native`;}
function render(filter=''){const list=TOKENS.filter(t=>t.toLowerCase().includes(filter.toLowerCase()));document.getElementById('count').textContent=`${list.length} ASSET${list.length===1?'':'S'}`;grid.innerHTML=list.map(t=>`<article class="token-card"><img src="assets/${t.toLowerCase()}.svg" alt="${t} token emblem" loading="lazy"><div class="token-info"><b>${t}</b><small>STELLAR ASSET · ${t}</small></div><a class="trade" href="${tradeUrl(t)}" target="_blank" rel="noopener" aria-label="Trade ${t} on StellarTerm">Trade ↗</a></article>`).join('')||'<p class="disclaimer">No matching assets found.</p>';}
document.getElementById('search').addEventListener('input',e=>render(e.target.value));
document.getElementById('copyIssuer').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(ISSUER);document.getElementById('copyIssuer').textContent='Copied ✓';setTimeout(()=>document.getElementById('copyIssuer').textContent='Copy address',1800)}catch{document.getElementById('copyIssuer').textContent='Select address to copy'}});
document.querySelector('.menu').addEventListener('click',()=>document.querySelector('.topbar nav').classList.toggle('open'));
render();
