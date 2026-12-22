const mods=["architectury-13.0.12-neoforge.jar", "azimuth-1.4.10.jar", "bellsandwhistles-0.4.7-1.21.1.jar", "better-advanced-tooltips-2101.1.0-build.5.jar", "bits_n_bobs-2.3.5.jar", "copycats-3.0.11+mc.1.21.1-neoforge.jar", "Create Encased-1.21.1-1.10.1-fix1.jar", "create-1.21.1-6.0.10.jar", "create-aeronautics-bundled-1.21.1-1.3.3.jar", "create-central-kitchen-2.6.2b.jar", "create-enchantment-industry-2.4.2.jar", "create-new-age-1.2.0+neoforge-mc1.21.1.jar", "Create-Structures-Arise-1.21.1-NeoForge-176.49.49.jar", "create-stuff-additions_neoforge-1.21.1_v2.1.5a.jar", "create_compatible_storage-2.14.0-mc1.21.1-neoforge.jar", "create_connected-1.3.4-mc1.21.1.jar", "create_copper_and_zinc-2.0.0-neoforge-1.21.1.jar", "create_factory-0.7b-1.21.1.jar", "create_hypertube-0.6.1-NEOFORGE.jar", "create_jetpack-forge-5.2.1.jar", "create_ltab-4.1.1.jar", "create_oxidized-0.1.3.jar", "create_pattern_schematics-2.0.10.jar", "create_power_loader-2.0.5-mc1.21.1.jar", "create_radar-5.1.3-1.21.1.jar", "create_things_and_misc-4.1.1-neoforge-1.21.1.jar", "create_tweaked_controllers-1.21.1-1.2.7.jar", "create_ultimate_factory-2.2.4-neoforge-1.21.1.jar", "createaddition-1.7.2.jar", "createbetterfps-1.21.1-1.1.6.jar", "createbigcannons-5.11.7+mc.1.21.1.jar", "createcontraptionterminals-1.21-1.4.0.jar", "createdeco-2.1.3.jar", "createdieselgenerators-1.21.1-1.3.16.jar", "CreateDragonsPlus-1.11.9.jar", "createframed-1.21.1-1.8.2.jar", "creategoggles-1.21.1-6.1.1-[NEOFORGE].jar", "createliquidfuel-3.0.0-1.21.1.jar", "createnuclear-2.0.2-neoforge.jar", "CreateNumismatics-1.1.0+neoforge-mc1.21.1.jar", "createoreexcavation-1.21-1.6.8.jar", "createpropulsion-2.1.jar", "createrailwaysnavigator-0.10.1-beta+mc1.21.1-neoforge.jar", "createultimine-1.21.1-neoforge-1.4.0.jar", "dashpanels-2.1+neoforge1.21.1.jar", "Design-n-Decor-1.21.1-2.2b.jar", "DnDesires-1.21.1-2.3a-BETA.jar", "fusion-1.3.17-neoforge-mc1.21.1.jar", "interiors-1.21.1-neoforge-0.6.1.jar", "kotlinforforge-5.13.0-all.jar", "kubejs-create-neoforge-2101.3.1-build.18.jar", "kubejs-neoforge-2101.7.2-build.381.jar", "let_it_walk-1.0.0-1.21.1-neoforge.jar", "powergrid-mc1.21.1-0.6.2.jar", "rechiseled-1.3.0-neoforge-mc1.21.jar", "rechiseledcreate-1.1.1-neoforge-mc1.21.jar", "rhino-2101.2.7-build.85.jar", "ritchiesprojectilelib-2.1.2+mc.1.21.1-neoforge.jar", "sable-neoforge-1.21.1-2.0.6.jar", "SimpleLogin-Universal-NeoForge-1.17.0.jar", "sliceanddice-4.3.4-neoforge.jar", "sodium-neoforge-0.8.15+mc1.21.1.jar", "struts-1.3.1.jar", "supermartijn642configlib-1.1.8-neoforge-mc1.21.jar", "supermartijn642corelib-1.1.28.1-neoforge-mc1.21.jar", "tfmg-1.2.0.jar", "toms_storage-1.21-2.4.2.jar", "trading_floor-3.0.16.jar"];
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const menu=$('.menu'),nav=$('nav')
function toggle(on){nav.classList.toggle('open',on);menu.setAttribute('aria-expanded',on);menu.textContent=on?'×':'☰'}
menu.onclick=()=>toggle(!nav.classList.contains('open'));nav.onclick=()=>toggle(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
const palettes={sunset:['Закат','#ffba53'],aurora:['Сияние','#80ebbf'],sakura:['Сакура','#ffadd7']}
function theme(t){
 if(!Object.hasOwn(palettes,t))return
 $('.land').style.backgroundImage='url('+t+'.webp)'
 document.documentElement.style.setProperty('--gold',palettes[t][1])
 $('#themeName').textContent=palettes[t][0]
 all('[data-theme]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.theme===t))
 try{localStorage.setItem('kef-theme',t)}catch{}
}
try{theme(localStorage.getItem('kef-theme'))}catch{}
all('[data-theme]').forEach(b=>b.onclick=()=>theme(b.dataset.theme))
for(let i=0;i<34;i++){const p=document.createElement('i');p.style.cssText='left:'+Math.random()*98+'%;animation-delay:-'+Math.random()*14+'s;animation-duration:'+(9+Math.random()*10)+'s';$('.dust').append(p)}
all('[data-page]').forEach(b=>b.onclick=()=>{
 all('[data-page]').forEach(a=>a.setAttribute('aria-pressed',a===b))
 $('#preview').src=b.dataset.page+'.png';$('#preview').alt=b.querySelector('span').textContent
})
$('.screen').onclick=()=>{$('#gallery img').src=$('#preview').src;$('#gallery').showModal()}
all('dialog').forEach(d=>{d.querySelector('.close').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d&& !d.getBoundingClientRect().toJSON)return;if(e.target===d){let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})})
const field=$('#files input')
function filter(){let found=mods.filter(n=>n.toLowerCase().includes(field.value.trim().toLowerCase()));$('#count').textContent='Найдено файлов — '+found.length;$('#files ul').replaceChildren(...found.map(n=>{let li=document.createElement('li');li.textContent=n;return li}))}
field.oninput=filter;$('#listBtn').onclick=()=>{field.value='';filter();$('#files').showModal();field.focus()}
all('.download').forEach(b=>b.onclick=()=>location.assign('https://github.com/baranovkirill041-art/launcherkefnay89/releases/download/v3.1/Kef-Launcher-3.1.exe'))
