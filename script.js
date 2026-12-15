
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var STORAGE_KEY='kenavo_plastik_demo_v1';

/* ---------- data ---------- */
var TYPES={
  ramassage:{label:'Ramassage',letter:'R',color:'#0F5F7E',text:'#fff'},
  runmix:{label:'Run & mix',letter:'M',color:'#D6402A',text:'#fff'},
  aube:{label:'Lever du soleil',letter:'A',color:'#F2B93B',text:'#0B2545'},
  fest:{label:'Fest-Déch',letter:'F',color:'#0B2545',text:'#fff'}
};
var BASE_SESSIONS=[
  {id:'minou',nom:'Fort du Petit Minou',commune:'Plouzané',q:'plouzane',type:'aube',jour:'sam.',date:'21 nov.',heure:'08:00',duree:'2 h',places:24,inscrits:17,pts:70,
   desc:"On part à l\u2019aube sur le sentier côtier, face à l\u2019entrée du Goulet. Petit-déjeuner breton offert par un partenaire après la collecte."},
  {id:'moulinblanc',nom:'Plage du Moulin Blanc',commune:'Brest',q:'brest-est',type:'ramassage',jour:'dim.',date:'22 nov.',heure:'10:00',duree:'2 h',places:40,inscrits:31,pts:50,
   desc:"Ramassage de la laisse de mer après le coup de vent. Gants, sacs et pinces prêtés sur place, tri en trois bacs à la fin."},
  {id:'recouvrance',nom:'Quais de Recouvrance',commune:'Brest',q:'brest-ouest',type:'runmix',jour:'sam.',date:'28 nov.',heure:'15:00',duree:'2 h',places:60,inscrits:44,pts:80,
   desc:"Run & mix : on court ou on marche le long des quais avec un DJ aux platines, un sac et des gants. Chacun avance à son rythme."},
  {id:'elorn',nom:'Estuaire de l\u2019Elorn',commune:'Le Relecq-Kerhuon',q:'elorn',type:'ramassage',jour:'dim.',date:'29 nov.',heure:'10:00',duree:'2 h',places:30,inscrits:12,pts:50,
   desc:"Berges et vasières côté pont Albert-Louppe. Bottes conseillées, café chaud à l\u2019arrivée."},
  {id:'plougastel',nom:'Anse de Lauberlac\u2019h',commune:'Plougastel-Daoulas',q:'plougastel',type:'ramassage',jour:'sam.',date:'5 déc.',heure:'14:00',duree:'2 h',places:30,inscrits:9,pts:50,
   desc:"Ramassage sur les rives de la presqu\u2019île, avec vue sur Brest. Gants et sacs fournis."},
  {id:'roscanvel',nom:'Anse de Roscanvel',commune:'Roscanvel',q:'crozon',type:'aube',jour:'dim.',date:'6 déc.',heure:'08:30',duree:'2 h',places:20,inscrits:6,pts:70,
   desc:"Lever de soleil face à Brest, puis ramassage de l\u2019anse. Prévoyez une veste coupe-vent."},
  {id:'capucins',nom:'Ateliers des Capucins',commune:'Brest',q:'brest-ouest',type:'fest',jour:'sam.',date:'12 déc.',heure:'18:00',duree:'4 h',places:120,inscrits:63,pts:100,
   desc:"Fest-noz de fin de saison : on fête les résultats de la Coupe de la Rade et on remet le trophée en plastique recyclé."},
  {id:'daoulas',nom:'Anse de Daoulas',commune:'Daoulas',q:'daoulas',type:'ramassage',jour:'dim.',date:'13 déc.',heure:'10:00',duree:'2 h',places:25,inscrits:4,pts:50,
   desc:"Vasières et sentier de l\u2019anse, à marée basse. Bottes obligatoires."}
];
var OFFERS=[
  {id:'galette',code:'GAL',titre:'Une galette complète offerte',par:'Crêperie partenaire',cout:300},
  {id:'bolee',code:'BOL',titre:'Une bolée de cidre ou une bière artisanale',par:'Bar partenaire',cout:250},
  {id:'biscuit',code:'BIS',titre:'10 % de réduction en biscuiterie',par:'Biscuiterie partenaire',cout:150},
  {id:'surf',code:'SRF',titre:'Une initiation surf ou paddle',par:'Club nautique partenaire',cout:500},
  {id:'homard',code:'HOM',titre:'Porte-clés Homard en bouchons recyclés',par:'Atelier de plastique recyclé',cout:200}
];
var LEVELS=[
  {nom:'Crevette',seuil:0,c:'#F2B93B',d:'#C98E10'},
  {nom:'Tourteau',seuil:200,c:'#2FA3A6',d:'#1F7F82'},
  {nom:'Araignée',seuil:500,c:'#E8472F',d:'#C2321E'},
  {nom:'Homard bleu',seuil:1000,c:'#2F6FD1',d:'#1E4C9B'}
];
var BASE_COMMUNES=[{n:'Brest',kg:1840},{n:'Plouzané',kg:1120},{n:'Plougastel-Daoulas',kg:960},{n:'Le Relecq-Kerhuon',kg:610},{n:'Roscanvel',kg:380}];
var BASE_REPS=[
  {id:'r1',nom:'Plage du Moulin Blanc',lat:48.3955,lng:-4.4350,n:2,kind:'Bouteilles et canettes',txt:'Laisse de mer pleine de bouteilles après le coup de vent.',ex:true},
  {id:'r2',nom:'Anse de Kerhuon',lat:48.3985,lng:-4.4055,n:1,kind:'Filets et cordages',txt:'Cordages et bouts de filet pris dans les algues.',ex:true},
  {id:'r3',nom:'Sainte-Anne du Portzic',lat:48.3585,lng:-4.5385,n:3,kind:'Polystyrène et mousse',txt:'Billes de polystyrène sur toute la grève.',ex:true},
  {id:'r4',nom:'Anse de Lauberlac’h',lat:48.3515,lng:-4.3570,n:1,kind:'Plastiques fragmentés',txt:'Petits fragments en haut de plage.',ex:true}
];

var BASE_ACCOUNTS=[
  {id:'admin',pass:'admin',role:'admin',name:'Camille'},
  {id:'lucas',pass:'lucas',role:'user',name:'Lucas'}
];

function clone(v){return JSON.parse(JSON.stringify(v))}
function freshState(){
  return {points:120,lifetime:120,filter:'tous',sel:null,q:null,reg:null,regs:{},codes:[],prenom:'',user:null,accounts:[],customSessions:[],communeBonus:{},route:'accueil',ref:{bilans:{},checks:{},presents:{}}};
}
var SESSIONS=clone(BASE_SESSIONS);
var COMMUNES=clone(BASE_COMMUNES);
var REPS=clone(BASE_REPS);
var state=freshState();

function computeCommunes(){
  var map={};
  BASE_COMMUNES.forEach(function(c){map[c.n]=c.kg});
  for(var k in state.communeBonus){
    if(Object.prototype.hasOwnProperty.call(state.communeBonus,k)){
      map[k]=(map[k]||0)+state.communeBonus[k];
    }
  }
  COMMUNES=Object.keys(map).map(function(n){return {n:n,kg:map[n]}}).sort(function(a,b){return b.kg-a.kg});
}

var NAME_PREFIX='KP_DEMO:';
function storageRead(){
  try{
    var raw=localStorage.getItem(STORAGE_KEY);
    if(raw)return raw;
  }catch(e){}
  try{
    if(window.name&&window.name.indexOf(NAME_PREFIX)===0)return window.name.slice(NAME_PREFIX.length);
  }catch(e){}
  return null;
}
function storageWrite(json){
  var ok=false;
  try{localStorage.setItem(STORAGE_KEY,json);ok=true}catch(e){
    if(e&&e.name==='QuotaExceededError')toast('Espace local plein : retirez une photo pour enregistrer.');
  }
  try{window.name=NAME_PREFIX+json;ok=true}catch(e){}
  return ok;
}
function storageClear(){
  try{localStorage.removeItem(STORAGE_KEY)}catch(e){}
  try{if(window.name&&window.name.indexOf(NAME_PREFIX)===0)window.name=''}catch(e){}
}

function saveState(){
  storageWrite(JSON.stringify({
    points:state.points,
    lifetime:state.lifetime,
    filter:state.filter,
    sel:state.sel,
    q:state.q,
    reg:state.reg,
    regs:state.regs,
    codes:state.codes,
    prenom:state.prenom,
    user:state.user,
    accounts:state.accounts,
    customSessions:state.customSessions,
    reports:REPS,
    communeBonus:state.communeBonus,
    ref:state.ref
  }));
}

function loadState(){
  state=freshState();
  var saved=null;
  try{
    var raw=storageRead();
    if(raw)saved=JSON.parse(raw);
  }catch(e){saved=null}
  if(saved&&typeof saved==='object'){
    if(typeof saved.points==='number'&&saved.points>=0)state.points=saved.points;
    if(typeof saved.lifetime==='number'&&saved.lifetime>=0)state.lifetime=saved.lifetime;
    if(typeof saved.filter==='string')state.filter=saved.filter;
    if(typeof saved.sel==='string'||saved.sel===null)state.sel=saved.sel;
    if(typeof saved.q==='string'||saved.q===null)state.q=saved.q;
    if(typeof saved.reg==='string'||saved.reg===null)state.reg=saved.reg;
    if(saved.regs&&typeof saved.regs==='object')state.regs=saved.regs;
    if(Array.isArray(saved.codes))state.codes=saved.codes;
    if(typeof saved.prenom==='string')state.prenom=saved.prenom;
    if(saved.user&&typeof saved.user==='object'&&(saved.user.role==='user'||saved.user.role==='admin')){
      state.user={id:String(saved.user.id||''),role:saved.user.role,name:String(saved.user.name||'').slice(0,40)};
    }
    if(Array.isArray(saved.accounts))state.accounts=saved.accounts;
    if(Array.isArray(saved.customSessions))state.customSessions=saved.customSessions;
    if(saved.communeBonus&&typeof saved.communeBonus==='object')state.communeBonus=saved.communeBonus;
    if(saved.ref&&typeof saved.ref==='object'){state.ref={bilans:saved.ref.bilans||{},checks:saved.ref.checks||{},presents:saved.ref.presents||{}}}
    REPS=Array.isArray(saved.reports)&&saved.reports.length?saved.reports:clone(BASE_REPS);
  }else{
    REPS=clone(BASE_REPS);
  }
  if(state.reg&&!state.regs[state.reg])state.regs[state.reg]={stage:0};
  SESSIONS=clone(BASE_SESSIONS).concat(clone(state.customSessions));
  if(state.sel&&!sessById(state.sel))state.sel=null;
  if(state.reg&&!sessById(state.reg))state.reg=null;
  computeCommunes();
}

/* ---------- helpers ---------- */
var toastT;
function toast(msg){var t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove('show')},3200)}
function go(id){var t=document.getElementById(id);if(!t)return;t.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}
function sessById(id){return SESSIONS.filter(function(s){return s.id===id})[0]}
function levelFor(pts){var l=LEVELS[0];LEVELS.forEach(function(x){if(pts>=x.seuil)l=x});return l}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function isRegistered(id){return !!state.regs[id]}
function regStage(id){return state.regs[id]?state.regs[id].stage:0}
function isAdmin(){return !!(state.user&&state.user.role==='admin')}
function initHero2(){
  var tr=$('#track'),st=$('#stage'),box=$('#debris');
  if(!tr||!st||!box)return;
  var NS='http://www.w3.org/2000/svg';
  function clampv(v,a,b){return Math.min(b,Math.max(a,v))}
  /* --- déchets : posés sur l'eau, à moitié immergés --- */
  function wrap(inner){
    return '<svg viewBox="0 0 100 56"><ellipse cx="50" cy="38" rx="47" ry="7.5" fill="none" stroke="rgba(255,255,255,.28)" stroke-width=".8"/><ellipse cx="50" cy="38" rx="36" ry="5" fill="none" stroke="rgba(255,255,255,.2)" stroke-width=".7"/>'+
     '<g transform="translate(0 76) scale(1 -1)" opacity=".28" filter="url(#fB)"><g clip-path="url(#cw)">'+inner+'</g></g>'+
     '<g clip-path="url(#cw)">'+inner+'</g>'+
     '<path d="M6 38 Q20 36.6 34 38 T62 38 T94 38" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="1.1" stroke-linecap="round"/></svg>';
  }
  function art(k){
    var s='';
    if(k==='bottle')s='<g transform="rotate(-6 50 34)"><rect x="12" y="22" width="60" height="24" rx="11" fill="url(#gP)" stroke="rgba(255,255,255,.85)" stroke-width=".9"/><path d="M72 28 L83 31 L83 38 L72 41Z" fill="url(#gP)" stroke="rgba(255,255,255,.7)" stroke-width=".8"/><rect x="83" y="29.5" width="7" height="10" rx="2" fill="#F0F4F5" stroke="#B9C6CB" stroke-width=".6"/><path d="M85 30 V39 M87 30 V39" stroke="#C5D0D4" stroke-width=".5"/><rect x="26" y="24" width="26" height="20" fill="#E9EFF1" opacity=".85"/><path d="M26 31 H52 M26 37 H44" stroke="#2F78B8" stroke-width="2.4" opacity=".75"/><path d="M16 27 Q42 22 68 26" stroke="#fff" stroke-width="2.6" fill="none" opacity=".9" stroke-linecap="round"/><path d="M18 42 Q40 45 66 42" stroke="rgba(30,90,120,.35)" stroke-width="1.6" fill="none"/></g>';
    else if(k==='bag')s='<g filter="url(#fR)"><path d="M8 40 C4 24 26 14 40 20 C52 10 80 16 86 32 C96 36 90 48 70 48 C50 54 16 52 8 40Z" fill="url(#gB)" stroke="rgba(255,255,255,.85)" stroke-width=".9"/><path d="M22 30 Q36 24 46 32 M52 22 Q68 24 76 34 M28 42 Q50 36 70 44" stroke="rgba(120,140,150,.55)" stroke-width="1.2" fill="none"/><path d="M18 26 Q32 18 46 22" stroke="#fff" stroke-width="2.4" fill="none" opacity=".95" stroke-linecap="round"/><path d="M62 24 Q74 24 82 32" stroke="#fff" stroke-width="1.6" fill="none" opacity=".7"/></g>';
    else if(k==='bag2')s='<g filter="url(#fR)"><path d="M12 42 C8 26 28 18 42 24 C56 14 78 20 84 34 C90 44 70 50 50 50 C30 52 16 50 12 42Z" fill="#23282B"/><path d="M24 32 Q40 26 52 34 M56 26 Q70 28 76 36" stroke="#4A5459" stroke-width="1.2" fill="none"/><path d="M20 30 Q34 22 48 26" stroke="#8C979C" stroke-width="2" fill="none" opacity=".8" stroke-linecap="round"/></g>';
    else if(k==='can')s='<g transform="rotate(8 50 34)"><rect x="24" y="24" width="48" height="22" rx="3" fill="url(#gA)"/><rect x="24" y="31" width="48" height="7" fill="#2D6CB5"/><path d="M28 34.5 H66" stroke="#DCE8F4" stroke-width="1.4" opacity=".85"/><ellipse cx="72" cy="35" rx="3" ry="11" fill="#98A1A6"/><ellipse cx="72" cy="35" rx="1.6" ry="7" fill="#C9D0D3"/><ellipse cx="24" cy="35" rx="3" ry="11" fill="#B9C1C5"/><path d="M28 26 H68" stroke="#fff" stroke-width="1.8" opacity=".85"/></g>';
    else if(k==='foam')s='<g filter="url(#fR)"><path d="M10 40 L18 24 L48 20 L76 24 L90 40 L82 46 L16 46Z" fill="url(#gF)" stroke="rgba(170,160,130,.8)" stroke-width="1"/><path d="M22 28 H70" stroke="#fff" stroke-width="2" opacity=".9"/><path d="M30 38 L38 34 L46 39 L58 35" stroke="rgba(150,140,110,.55)" stroke-width="1.2" fill="none"/></g>';
    else if(k==='net')s='<g><path d="M6 40 C20 22 38 52 52 30 S86 20 94 42" fill="none" stroke="#2E6B4A" stroke-width="3.2" stroke-linecap="round"/><path d="M12 44 C30 26 46 50 66 28 S84 36 90 34" fill="none" stroke="#3E8F5C" stroke-width="2.4" stroke-linecap="round"/><path d="M18 34 C34 44 50 22 78 40" fill="none" stroke="#1F4D37" stroke-width="1.8"/><path d="M20 30 L30 42 M40 28 L48 40 M62 30 L72 42" stroke="#2E6B4A" stroke-width="1.2"/><circle cx="30" cy="31" r="4.6" fill="#E0702B"/><circle cx="70" cy="27" r="4.6" fill="#E0702B"/></g>';
    else if(k==='jerry')s='<g transform="rotate(-10 50 34)"><rect x="26" y="16" width="46" height="32" rx="5" fill="#2F78B8"/><rect x="32" y="9" width="20" height="10" rx="3" fill="none" stroke="#2F78B8" stroke-width="3.4"/><rect x="58" y="11" width="8" height="8" rx="1.5" fill="#E8EEF0"/><path d="M30 22 H68" stroke="#A8CDEC" stroke-width="2.2" opacity=".85" stroke-linecap="round"/><path d="M30 44 H68" stroke="#1C527F" stroke-width="2" opacity=".6"/></g>';
    else s='<circle cx="30" cy="38" r="7.5" fill="#E8B22F"/><circle cx="48" cy="40" r="7" fill="#D8372B"/><circle cx="66" cy="37" r="7.5" fill="#2F78B8"/><circle cx="46" cy="29" r="6" fill="#F4F6F6" stroke="#B8C0C3" stroke-width=".8"/><path d="M26 33 Q30 30 35 33 M61 32 Q66 29 71 32" stroke="#fff" stroke-width="1.6" opacity=".85" fill="none"/>';
    return wrap(s);
  }
  /* --- homard européen vu de dessus, tourné vers la droite --- */
  function lobsterSvg(){
    var seed=5;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
    var spk='',i,x,y;
    for(i=0;i<60;i++){x=176+rnd()*150;y=150+(rnd()-.5)*2*Math.min(46,(x<300?40:(372-x)*.55));spk+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(.8+rnd()*2).toFixed(1)+'" fill="#E8782F" opacity="'+(.25+rnd()*.35).toFixed(2)+'"/>'}
    var cs='';for(i=0;i<34;i++){x=96+rnd()*120;y=(rnd()-.5)*50;cs+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(.8+rnd()*2.2).toFixed(1)+'" fill="#E8782F" opacity="'+(.2+rnd()*.3).toFixed(2)+'"/>'}
    function claw(tf,big,anim){
      return '<g transform="'+tf+'">'+
       '<rect x="0" y="-10" width="60" height="20" rx="9" fill="url(#lbClaw)"/><rect x="54" y="-12" width="40" height="24" rx="10" fill="url(#lbClaw)"/>'+
       '<path d="M88 0 C98 -32 150 -44 192 -32 C218 -24 236 -10 240 0 C236 12 218 28 192 36 C150 46 98 32 88 0Z" fill="url(#lbClaw)" stroke="#0B0F30" stroke-width="1.2"/>'+
       '<g clip-path="url(#lbPalm)">'+cs+'</g>'+
       '<path d="M100 -18 C130 -34 176 -36 206 -28" stroke="#fff" stroke-width="3" fill="none" opacity=".22" stroke-linecap="round"/>'+
       '<path d="M96 10 C130 30 180 34 214 26" stroke="#0B0F30" stroke-width="2" fill="none" opacity=".35"/>'+
       '<g><path d="M216 16 C250 32 300 30 338 12 C304 12 264 4 230 -2Z" fill="url(#lbFinger)" stroke="#0B0F30" stroke-width="1"/>'+
       '<circle cx="252" cy="14" r="3" fill="#F1E3C4"/><circle cx="276" cy="14" r="3" fill="#F1E3C4"/><circle cx="300" cy="11" r="2.8" fill="#F1E3C4"/></g>'+
       '<g><animateTransform attributeName="transform" type="rotate" values="-5 214 -4;4 214 -4;-5 214 -4" dur="'+(anim||3.4)+'s" repeatCount="indefinite"/>'+
       '<path d="M214 -20 C248 -38 302 -36 340 -12 C304 -16 264 -6 228 4Z" fill="url(#lbFinger)" stroke="#0B0F30" stroke-width="1"/>'+
       '<circle cx="252" cy="-18" r="3" fill="#F1E3C4"/><circle cx="276" cy="-17" r="3" fill="#F1E3C4"/><circle cx="300" cy="-14" r="2.8" fill="#F1E3C4"/></g></g>';
    }
    function leg(x0,y0,x1,y1,x2,y2,cls,ox,oy){
      var p='M'+x0+','+y0+' L'+x1+','+y1+' L'+x2+','+y2;
      return '<g class="lbleg '+cls+'" style="transform-origin:'+ox+'px '+oy+'px"><path d="'+p+'" fill="none" stroke="#0B0F30" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="'+p+'" fill="none" stroke="#2E3A82" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/><path d="'+p+'" fill="none" stroke="#6B7AC6" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" opacity=".55" transform="translate(-1.2 -1.2)"/><circle cx="'+x1+'" cy="'+y1+'" r="4.4" fill="#C8642B" opacity=".85"/></g>';
    }
    var legs='';
    [[200,108,194,64,214,30,'a'],[236,104,240,58,266,26,'b'],[270,108,286,70,314,44,'a']].forEach(function(l){
      legs+=leg(l[0],l[1],l[2],l[3],l[4],l[5],'u'+l[6],l[0],l[1]);
      legs+=leg(l[0],300-l[1],l[2],300-l[3],l[4],300-l[5],'d'+(l[6]==='a'?'b':'a'),l[0],300-l[1]);
    });
    var tail='',cx=[72,94,116,138,160],hw=[30,35,39,42,44];
    for(i=0;i<5;i++){tail+='<rect x="'+(cx[i]-14)+'" y="'+(150-hw[i])+'" width="30" height="'+(hw[i]*2)+'" rx="12" fill="url(#lbTail)" stroke="#0B0F30" stroke-width="1.3"/><path d="M'+(cx[i]-6)+','+(150-hw[i]+6)+' Q'+(cx[i]+4)+',150 '+(cx[i]-6)+','+(150+hw[i]-6)+'" stroke="#fff" stroke-width="1.6" fill="none" opacity=".16"/><circle cx="'+(cx[i]+2)+'" cy="'+(150-hw[i]+9)+'" r="2.2" fill="#E8782F" opacity=".55"/><circle cx="'+(cx[i]+2)+'" cy="'+(150+hw[i]-9)+'" r="2.2" fill="#E8782F" opacity=".55"/>'}
    var fan='<ellipse cx="38" cy="124" rx="24" ry="10.5" transform="rotate(-20 38 124)" fill="url(#lbTail)" stroke="#0B0F30" stroke-width="1.2"/><ellipse cx="32" cy="108" rx="21" ry="9.5" transform="rotate(-42 32 108)" fill="url(#lbTail)" stroke="#0B0F30" stroke-width="1.2"/><ellipse cx="38" cy="176" rx="24" ry="10.5" transform="rotate(20 38 176)" fill="url(#lbTail)" stroke="#0B0F30" stroke-width="1.2"/><ellipse cx="32" cy="192" rx="21" ry="9.5" transform="rotate(42 32 192)" fill="url(#lbTail)" stroke="#0B0F30" stroke-width="1.2"/><path d="M58 138 C36 132 16 138 10 150 C16 162 36 168 58 162Z" fill="url(#lbTail)" stroke="#0B0F30" stroke-width="1.2"/><path d="M52 150 H16 M50 142 L20 144 M50 158 L20 156" stroke="#0B0F30" stroke-width="1" opacity=".5"/>';
    return '<svg viewBox="0 0 520 300" aria-hidden="true" focusable="false"><defs>'+
     '<radialGradient id="lbBody" cx=".45" cy=".3" r=".85"><stop offset="0" stop-color="#5563AE"/><stop offset=".45" stop-color="#2A3573"/><stop offset="1" stop-color="#0E1338"/></radialGradient>'+
     '<linearGradient id="lbTail" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#101640"/><stop offset=".5" stop-color="#3D4C98"/><stop offset="1" stop-color="#101640"/></linearGradient>'+
     '<radialGradient id="lbClaw" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#5C69B4"/><stop offset=".5" stop-color="#2B3678"/><stop offset="1" stop-color="#121843"/></radialGradient>'+
     '<linearGradient id="lbFinger" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2B3678"/><stop offset=".55" stop-color="#7A6A86"/><stop offset="1" stop-color="#EBD9B6"/></linearGradient>'+
     '<pattern id="lbMesh" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0H13M0 0V13" stroke="#C9A24A" stroke-width="1.5" opacity=".85"/></pattern><clipPath id="lbSack"><path d="M-16 -9 C-44 -40 -126 -64 -158 -32 C-186 -4 -186 4 -158 32 C-126 64 -44 40 -16 9 Z"/></clipPath><clipPath id="lbPalm"><path d="M88 0 C98 -32 150 -44 192 -32 C218 -24 236 -10 240 0 C236 12 218 28 192 36 C150 46 98 32 88 0Z"/></clipPath>'+
     '<filter id="lbBlur"><feGaussianBlur stdDeviation="9"/></filter></defs>'+
     '<ellipse cx="262" cy="172" rx="232" ry="64" fill="#00141f" opacity=".3" filter="url(#lbBlur)"/>'+
     '<g id="lbBagG" transform="translate(10,150) scale(.42)"><path d="M0 0 L-20 0" stroke="#7A5A28" stroke-width="3.2"/><path d="M-16 -9 C-44 -40 -126 -64 -158 -32 C-186 -4 -186 4 -158 32 C-126 64 -44 40 -16 9 Z" fill="rgba(8,18,40,.42)" stroke="#8A6A2A" stroke-width="2"/><g id="lbBagItems" clip-path="url(#lbSack)"><rect x="-120" y="-22" width="50" height="17" rx="8" fill="#E9F1F4" opacity="0" transform="rotate(-18 -95 -14)"/><rect x="-92" y="6" width="46" height="16" rx="7" fill="#9FC4D6" opacity="0" transform="rotate(12 -70 14)"/><rect x="-150" y="-6" width="44" height="18" rx="4" fill="#C0C7CB" opacity="0" transform="rotate(-8 -128 3)"/><ellipse cx="-60" cy="-12" rx="26" ry="13" fill="#F4F6F7" opacity="0"/><path d="M-110 24 q18 -22 40 -4 q-6 18 -40 4z" fill="#2E6B4A" opacity="0"/><rect x="-80" y="-30" width="34" height="14" rx="6" fill="#2D6CB5" opacity="0" transform="rotate(20 -63 -23)"/><circle cx="-132" cy="-18" r="9" fill="#E8B22F" opacity="0"/><circle cx="-44" cy="2" r="8" fill="#D8372B" opacity="0"/><ellipse cx="-104" cy="2" rx="22" ry="12" fill="#23282B" opacity="0"/></g><path d="M-16 -9 C-44 -40 -126 -64 -158 -32 C-186 -4 -186 4 -158 32 C-126 64 -44 40 -16 9 Z" fill="url(#lbMesh)" stroke="none"/><path d="M-60 -38 C-100 -52 -140 -42 -156 -26" stroke="#fff" stroke-width="3" fill="none" opacity=".28" stroke-linecap="round"/><ellipse cx="-17" cy="0" rx="5" ry="11" fill="#8A6A2A" stroke="#5C4418" stroke-width="1.4"/></g>'+
     legs+
     '<g class="lbtail">'+fan+tail+'</g>'+
     '<path d="M168 108 C190 92 250 86 292 108 L352 138 L374 150 L352 162 L292 192 C250 214 190 208 168 192 Z" fill="url(#lbBody)" stroke="#0B0F30" stroke-width="1.6"/>'+
     spk+
     '<path d="M222 100 C234 128 234 172 222 200" stroke="#0A0E2B" stroke-width="2" fill="none" opacity=".7"/><path d="M180 150 H362" stroke="#fff" stroke-width="1.2" opacity=".1"/>'+
     '<ellipse cx="236" cy="124" rx="64" ry="13" transform="rotate(-5 236 124)" fill="#fff" opacity=".14"/>'+
     '<path d="M300 112 L372 148" stroke="#fff" stroke-width="1.6" opacity=".14"/>'+
     '<path d="M330 134 L338 126 M330 166 L338 174" stroke="#0B0F30" stroke-width="3"/><circle cx="341" cy="124" r="5" fill="#05060F"/><circle cx="341" cy="176" r="5" fill="#05060F"/><circle cx="339.5" cy="122.5" r="1.6" fill="#fff" opacity=".85"/><circle cx="339.5" cy="174.5" r="1.6" fill="#fff" opacity=".85"/>'+
     '<g><animateTransform attributeName="transform" type="rotate" values="-2 366 144;2 366 144;-2 366 144" dur="4.2s" repeatCount="indefinite"/><path d="M366 144 C420 128 470 114 514 104" stroke="#7E3E22" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M366 144 C420 128 470 114 514 104" stroke="#D9824A" stroke-width=".9" fill="none" opacity=".6"/></g>'+
     '<g><animateTransform attributeName="transform" type="rotate" values="2 366 156;-2 366 156;2 366 156" dur="4.6s" repeatCount="indefinite"/><path d="M366 156 C420 172 470 186 514 196" stroke="#7E3E22" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M366 156 C420 172 470 186 514 196" stroke="#D9824A" stroke-width=".9" fill="none" opacity=".6"/></g>'+
     '<path d="M372 146 L398 138 M372 154 L398 162" stroke="#B9602F" stroke-width="1.8" stroke-linecap="round"/>'+
     claw('translate(270,112) rotate(-24) scale(.72)',true,3.4)+
     claw('translate(270,188) rotate(24) scale(.6,-.6)',false,2.8)+
     '</svg>';
  }
  /* --- création de la scène --- */
  var defs=document.createElement('div');
  defs.innerHTML='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+
   '<linearGradient id="gP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EAF6FB" stop-opacity=".92"/><stop offset=".5" stop-color="#9FC4D6" stop-opacity=".62"/><stop offset="1" stop-color="#E4F2F7" stop-opacity=".88"/></linearGradient>'+
   '<radialGradient id="gB" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".95"/><stop offset="1" stop-color="#C5D6DE" stop-opacity=".7"/></radialGradient>'+
   '<linearGradient id="gA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2F4F5"/><stop offset=".5" stop-color="#B4BDC2"/><stop offset="1" stop-color="#E3E7E9"/></linearGradient>'+
   '<linearGradient id="gF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#DCDCD2"/></linearGradient>'+
   '<clipPath id="cw"><rect x="0" y="0" width="100" height="38"/></clipPath><filter id="fB"><feGaussianBlur stdDeviation="1.1"/></filter>'+
   '<filter id="fR" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".07" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.2"/></filter></defs></svg>';
  box.innerHTML='';box.appendChild(defs.firstChild);
  var kinds=['bottle','bag','bag2','can','foam','net','jerry','caps','bottle'],seed=11;
  function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
  var N=22,raw=[],k;
  for(k=0;k<N;k++){
    var x,y;do{y=.08+rnd()*.84;x=.06+rnd()*.88}while(Math.abs(x-.59)<.17&&Math.abs(y-.29)<.22);
    raw.push({x:x,y:y,k:kinds[Math.floor(rnd()*kinds.length)],rot:(rnd()-.5)*40,d:rnd()*3});
  }
  /* tournée du homard : plus proche voisin depuis l'item le plus à gauche */
  var order=[],left=raw.slice().sort(function(a,b){return a.x-b.x}),cur=left.shift();order.push(cur);
  while(left.length){var bi=0,bd=1e9;left.forEach(function(o,i){var d=Math.pow(o.x-cur.x,2)+Math.pow((o.y-cur.y)*1.4,2);if(d<bd){bd=d;bi=i}});cur=left.splice(bi,1)[0];order.push(cur)}
  var P0=.04,P1=.9,dp=(P1-P0)/N;
  var items=order.map(function(o,i){
    var sc=.62+o.y*.7,el=document.createElement('div');
    el.className='deb';el.style.cssText='left:'+(o.x*100).toFixed(1)+'%;top:'+(o.y*100).toFixed(1)+'%;--s:'+sc.toFixed(2)+';--r:'+o.rot.toFixed(0)+'deg;--d:'+o.d.toFixed(1)+'s';
    el.innerHTML='<div class="di">'+art(o.k)+'</div>';box.appendChild(el);
    return {el:el,x:o.x,y:o.y,tc:P0+(i+.8)*dp};
  });
  var lob=document.createElement('div');lob.className='lob';lob.innerHTML=lobsterSvg();box.appendChild(lob);

  /* --- le phoque : il pleure quand la rade est sale, il sourit quand elle est propre --- */
  var fx=document.createElement('div');fx.className='sealfx';
  fx.innerHTML='<svg width="736" height="416" viewBox="0 0 736 416" aria-hidden="true" focusable="false"><defs><filter id="sfB"><feGaussianBlur stdDeviation=".7"/></filter></defs>'+
   '<g id="sealSad">'+
     '<path d="M236 168 C239 178 241 188 240 198" stroke="rgba(190,225,255,.5)" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M193 168 C191 178 190 188 191 198" stroke="rgba(190,225,255,.4)" stroke-width="2.2" fill="none" stroke-linecap="round"/>'+
     '<g class="tear" style="animation-delay:0s"><path d="M236 170 c2.6 3.4 3.8 5.8 0 8.4 c-3.8 -2.6 -2.6 -5 0 -8.4z" fill="rgba(215,240,255,.85)" stroke="#fff" stroke-width=".7"/><circle cx="235" cy="175.5" r=".9" fill="#fff"/></g>'+
     '<g class="tear" style="animation-delay:1.2s"><path d="M238 171 c2.2 3 3.2 5 0 7.2 c-3.2 -2.2 -2.2 -4.2 0 -7.2z" fill="rgba(215,240,255,.8)" stroke="#fff" stroke-width=".6"/></g>'+
     '<g class="tear" style="animation-delay:.6s"><path d="M193 170 c2.4 3.2 3.4 5.4 0 7.8 c-3.4 -2.4 -2.4 -4.6 0 -7.8z" fill="rgba(215,240,255,.8)" stroke="#fff" stroke-width=".7"/></g>'+
     '<g class="tear" style="animation-delay:1.8s"><path d="M191 171 c2 2.8 3 4.6 0 6.8 c-3 -2 -2 -4 0 -6.8z" fill="rgba(215,240,255,.75)" stroke="#fff" stroke-width=".6"/></g>'+
     '<path d="M225 154 L247 160" stroke="rgba(45,28,22,.38)" stroke-width="1.5" stroke-linecap="round" filter="url(#sfB)"/><path d="M203 154 L184 160" stroke="rgba(45,28,22,.34)" stroke-width="1.4" stroke-linecap="round" filter="url(#sfB)"/>'+
   '</g>'+
   '<g id="sealHappy" opacity="0">'+
     '<path d="M226 158 Q236 151 247 156" stroke="rgba(45,28,22,.3)" stroke-width="1.4" fill="none" stroke-linecap="round" filter="url(#sfB)"/><path d="M202 158 Q193 151 184 156" stroke="rgba(45,28,22,.28)" stroke-width="1.3" fill="none" stroke-linecap="round" filter="url(#sfB)"/>'+
     '<path d="M196 201 Q210 209 226 199" stroke="rgba(30,18,14,.72)" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M198 203 Q210 210 224 201" stroke="rgba(255,235,215,.35)" stroke-width="1" fill="none"/>'+
     '<g class="spark" style="animation-delay:0s"><path d="M262 128 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2z" fill="#fff" opacity=".9"/></g><g class="spark" style="animation-delay:.9s"><path d="M168 138 l1.6 4.6 l4.6 1.6 l-4.6 1.6 l-1.6 4.6 l-1.6 -4.6 l-4.6 -1.6 l4.6 -1.6z" fill="#fff" opacity=".9"/></g><g class="spark" style="animation-delay:1.7s"><path d="M258 196 l1.4 4 l4 1.4 l-4 1.4 l-1.4 4 l-1.4 -4 l-4 -1.4 l4 -1.4z" fill="#fff" opacity=".85"/></g>'+
   '</g></svg>';
  st.insertBefore(fx,box);
  var phC=st.querySelector('.ph-clean');
  function layoutFx(){
    var W=st.clientWidth,H=st.clientHeight,sc2=Math.max(W/736,H/416),cs=phC?getComputedStyle(phC):null;
    var px=cs?parseFloat(cs.backgroundPositionX)/100:.5,py=cs?parseFloat(cs.backgroundPositionY)/100:.5;
    if(isNaN(px))px=.5;if(isNaN(py))py=.5;
    var ox=(W-736*sc2)*px,oy=(H-416*sc2)*py;
    fxW=W;fxH=H;fx.style.transform='translate('+(W-ox).toFixed(1)+'px,'+oy.toFixed(1)+'px) scale('+(-sc2).toFixed(4)+','+sc2.toFixed(4)+')';
  }
  var fxW=0,fxH=0;layoutFx();window.addEventListener('resize',layoutFx);
  var sad=fx.querySelector('#sealSad'),hap=fx.querySelector('#sealHappy'),bagG=lob.querySelector('#lbBagG'),bagItems=lob.querySelectorAll('#lbBagItems > *');
  var pts=[{x:Math.max(.02,items[0].x-.16),y:items[0].y}].concat(items.map(function(it){return {x:it.x,y:it.y}}));
  var fin={x:Math.min(1.1,pts[pts.length-1].x+.25),y:pts[pts.length-1].y+.05};pts.push(fin);
  function sm(t){return t*t*(3-2*t)}
  function lobPos(p){
    var u=clampv((p-P0)/(P1-P0),0,1)*N;      /* 0..N */
    var i=Math.min(N-1,Math.floor(u)),f=u-i;
    var a=pts[i],b=pts[i+1],m=f<.78?sm(f/.78):1;
    if(p<=P0){var s=sm(clampv(p/P0,0,1));return {x:pts[0].x-.0*s,y:pts[0].y}}
    if(p>=P1){var e=sm(clampv((p-P1)/(1-P1),0,1));return {x:pts[N].x+(fin.x-pts[N].x)*e,y:pts[N].y+(fin.y-pts[N].y)*e}}
    return {x:a.x+(b.x-a.x)*m,y:a.y+(b.y-a.y)*m};
  }
  var cnt=$('#debCount'),lbl=$('#debLabel'),phD=$('#phDirty'),sc=$('#scum'),hz=$('#haze'),lastP=0,lastAng=0,walkT=null;
  function updateHero2(){
    if(!tr.offsetParent)return;
    if(st.clientWidth!==fxW||st.clientHeight!==fxH)layoutFx();
    var r=tr.getBoundingClientRect(),max=Math.max(1,tr.offsetHeight-window.innerHeight);
    var p=clampv(-r.top/max,0,1);
    var e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
    if(phD)phD.style.opacity=(1-e).toFixed(3);
    if(sc)sc.style.opacity=(Math.max(0,1-e*1.25)*.8).toFixed(3);
    if(hz)hz.style.opacity=(1-e).toFixed(3);
    var rem=0,coll=0;
    items.forEach(function(it){
      var q=clampv((p-it.tc)/(dp*.7),0,1);
      coll+=q;
      if(q<1)rem++;
      it.el.style.opacity=(1-q).toFixed(3);it.el.style.setProperty('--q',q.toFixed(3));
      it.el.style.visibility=q>=1?'hidden':'visible';
    });
    /* homard */
    var a=lobPos(p),b=lobPos(Math.min(1,p+.004)),c=lobPos(Math.max(0,p-.004));
    var bw=box.clientWidth||1,bh=box.clientHeight||1,dx=(b.x-c.x)*bw,dy=(b.y-c.y)*bh,ang=lastAng;
    if(Math.abs(dx)+Math.abs(dy)>.05)ang=Math.atan2(dy,dx)*180/Math.PI;
    lastAng=ang;
    lob.style.left=(a.x*100).toFixed(2)+'%';lob.style.top=(a.y*100).toFixed(2)+'%';
    lob.style.setProperty('--a',ang.toFixed(1)+'deg');lob.style.setProperty('--ls',(.82+a.y*.4).toFixed(2));
    lob.style.opacity=p>P1?(1-clampv((p-P1)/(1-P1),0,1)).toFixed(2):'1';
    if(Math.abs(p-lastP)>.0003){lob.classList.add('walk');clearTimeout(walkT);walkT=setTimeout(function(){lob.classList.remove('walk')},180)}
    lastP=p;
    var fr=coll/N;
    bagG.setAttribute('transform','translate(10,150) scale('+(.42+.95*fr).toFixed(3)+')');
    for(var bi=0;bi<bagItems.length;bi++)bagItems[bi].setAttribute('opacity',clampv(fr*bagItems.length*1.05-bi,0,1).toFixed(2));
    var dirtL=1-e;
    sad.setAttribute('opacity',clampv((dirtL-.25)/.5,0,1).toFixed(2));
    hap.setAttribute('opacity',clampv((e-.7)/.3,0,1).toFixed(2));
    if(cnt)cnt.textContent=String(rem);
    if(lbl)lbl.textContent=rem===1?'déchet dans la rade':'déchets dans la rade';
    st.classList.toggle('done',rem===0);
  }
  window.updateHero2=updateHero2;
  updateHero2();
}
function onScroll(){
  $('#nav').classList.toggle('solid',state.route!=='accueil'||window.scrollY>40);
  if(window.updateHero2)window.updateHero2();
}

/* ---------- map + sessions ---------- */
var MAP={"W":1000,"H":682,"sectors":{"plouzane":{"nom":"Plouzané","d":"M9.5,154.2 L4.7,151.7 L0.4,138.8 L7.5,138.1 L13.6,143.7 L15.1,148.5 L20.0,146.2 L24.9,141.0 L27.0,134.4 L26.4,129.3 L36.8,127.1 L43.7,130.3 L62.1,131.6 L85.0,135.5 L87.5,149.8 L90.9,154.6 L95.7,150.6 L101.0,150.6 L108.8,144.2 L114.0,145.0 L126.1,141.1 L131.0,137.9 L137.0,137.6 L143.9,144.9 L144.4,148.7 L153.8,153.2 L153.1,156.5 L159.5,159.9 L162.9,171.0 L166.6,171.3 L167.0,180.7 L165.1,191.0 L166.8,195.5 L173.3,196.1 L184.3,203.8 L186.8,202.4 L190.6,211.2 L195.7,216.5 L199.8,225.1 L199.9,234.8 L203.0,238.5 L206.6,252.2 L206.9,261.0 L203.2,262.8 L205.7,271.6 L195.9,269.7 L195.5,281.0 L192.4,283.3 L190.0,290.9 L190.4,301.0 L195.2,306.4 L220.8,318.2 L223.1,321.5 L217.7,327.0 L216.2,332.3 L211.0,340.4 L204.8,336.0 L195.0,337.0 L189.9,342.3 L191.2,351.3 L183.3,353.5 L178.7,362.4 L162.5,363.0 L154.0,366.8 L146.7,367.4 L141.5,373.4 L135.3,375.0 L134.8,378.0 L126.9,381.1 L117.2,382.5 L109.9,392.1 L104.4,393.5 L88.5,404.0 L85.4,402.3 L76.2,403.3 L71.3,398.8 L56.6,402.6 L51.9,398.0 L50.4,392.0 L54.0,386.5 L53.1,378.3 L54.0,366.3 L63.1,353.2 L67.1,338.8 L67.6,329.9 L59.5,317.1 L59.8,296.0 L50.7,285.9 L57.4,278.8 L56.8,268.3 L50.5,264.9 L43.2,257.6 L40.3,251.6 L28.3,243.8 L31.8,239.8 L33.9,230.5 L33.3,226.5 L25.9,225.1 L24.0,218.9 L25.3,211.7 L29.0,202.3 L25.6,188.8 L15.5,166.0 L12.1,164.2Z","xy":[115,250]},"brest-ouest":{"nom":"Brest ouest","d":"M190.4,301.0 L190.0,290.9 L192.4,283.3 L195.5,281.0 L195.9,269.7 L205.7,271.6 L203.2,262.8 L206.9,261.0 L206.6,252.2 L203.0,238.5 L199.9,234.8 L199.8,225.1 L195.7,216.5 L190.6,211.2 L186.8,202.4 L187.0,194.0 L192.6,185.8 L199.6,183.0 L209.7,183.4 L221.6,187.0 L228.2,179.2 L229.1,171.5 L241.3,169.6 L246.0,165.9 L254.2,169.1 L269.2,168.8 L274.5,163.2 L280.9,159.1 L295.5,159.1 L293.0,153.4 L292.2,141.6 L307.2,136.2 L307.1,127.3 L309.5,115.9 L313.0,112.6 L313.6,107.0 L317.4,104.4 L317.9,93.3 L323.5,88.0 L325.9,83.4 L340.6,66.7 L344.1,64.6 L346.4,57.2 L345.4,51.2 L350.9,49.4 L349.8,40.2 L345.6,36.9 L336.1,33.2 L333.9,27.1 L332.7,15.6 L342.8,12.4 L333.0,7.1 L316.1,8.3 L316.3,0.0 L365.9,0.0 L365.9,259.3 L361.1,263.5 L356.2,258.3 L351.0,257.4 L345.7,264.5 L336.5,267.2 L302.7,298.6 L298.6,304.6 L292.4,301.6 L286.0,307.6 L280.0,310.5 L275.2,320.2 L272.5,331.0 L260.9,333.4 L253.2,330.2 L248.0,324.7 L236.8,320.6 L232.5,315.5 L225.9,314.8 L220.8,318.2 L195.2,306.4Z","xy":[275,52]},"brest-centre":{"nom":"Brest centre","d":"M379.0,2.2 L389.5,6.8 L393.2,12.0 L397.1,12.6 L390.5,27.7 L382.1,35.1 L405.5,39.6 L408.4,42.3 L412.7,55.3 L419.6,63.8 L418.3,75.1 L429.0,72.8 L437.2,67.7 L449.8,81.1 L452.1,86.3 L456.9,92.1 L461.0,94.2 L461.0,111.4 L450.5,116.1 L453.6,122.9 L452.7,127.6 L458.0,133.6 L461.0,134.2 L461.0,224.3 L454.6,232.8 L445.7,227.8 L433.4,245.8 L425.4,246.7 L423.1,244.4 L424.0,236.2 L417.8,237.3 L415.5,250.6 L411.3,247.3 L409.0,237.6 L397.9,240.3 L398.7,245.5 L394.5,246.4 L393.0,239.9 L379.8,246.9 L365.9,259.3 L365.9,0.0 L379.1,0.0Z","xy":[432,52]},"brest-est":{"nom":"Brest est","d":"M472.2,111.3 L464.7,109.7 L461.0,111.4 L461.0,94.2 L467.7,97.8ZM477.1,146.0 L472.9,150.3 L479.2,163.0 L507.9,184.8 L511.3,191.7 L514.9,190.7 L517.4,203.2 L516.8,213.1 L511.5,237.1 L506.7,240.3 L493.3,242.4 L476.6,230.9 L467.3,243.6 L464.8,241.6 L472.9,230.4 L470.7,228.9 L461.8,241.0 L461.0,239.7 L461.0,237.3 L467.7,227.6 L464.0,222.3 L461.0,224.3 L461.0,134.2 L472.0,136.5Z","xy":[560,262]},"elorn":{"nom":"Elorn rive gauche","d":"M638.5,189.2 L629.8,184.3 L617.8,184.7 L612.6,188.6 L606.3,199.4 L593.4,214.3 L588.2,211.1 L579.3,211.6 L576.0,208.0 L566.4,204.1 L554.7,193.6 L536.7,184.9 L522.7,185.5 L511.3,191.7 L507.9,184.8 L479.2,163.0 L472.9,150.3 L477.1,146.0 L472.0,136.5 L458.0,133.6 L452.7,127.6 L453.6,122.9 L450.5,116.1 L464.7,109.7 L472.2,111.3 L467.7,97.8 L456.9,92.1 L452.1,86.3 L462.6,76.4 L470.0,71.5 L474.8,71.9 L483.1,64.7 L482.8,61.1 L488.8,59.7 L495.1,55.3 L490.3,45.6 L496.6,40.1 L493.7,32.1 L497.3,26.2 L498.5,13.3 L495.9,10.5 L503.2,1.6 L507.4,2.2 L511.5,6.8 L520.5,6.3 L522.7,0.0 L725.1,0.0 L721.9,11.3 L734.4,18.2 L738.7,18.4 L742.2,22.3 L733.9,31.4 L732.1,40.1 L738.7,48.1 L739.2,54.0 L742.4,58.2 L742.1,67.3 L746.4,73.2 L748.9,80.8 L749.0,91.9 L746.4,95.5 L756.9,104.9 L767.9,105.4 L772.0,110.0 L769.5,112.3 L770.7,118.3 L768.5,120.8 L759.9,123.3 L753.0,119.7 L747.1,122.4 L735.9,132.0 L728.6,142.9 L726.3,150.4 L719.2,147.2 L715.9,142.6 L707.4,143.9 L703.7,147.9 L699.3,142.2 L693.6,140.2 L692.5,146.0 L684.6,145.0 L673.0,153.3 L670.6,162.3 L673.6,162.4 L673.5,170.7 L667.5,173.7 L656.0,175.5 L650.1,182.4Z","xy":[575,86]},"plougastel":{"nom":"Plougastel-Daoulas","d":"M726.1,175.2 L730.5,180.7 L734.9,177.2 L738.9,187.0 L738.0,196.2 L736.0,199.4 L743.6,211.8 L742.0,221.2 L748.7,230.2 L756.2,227.1 L752.4,221.8 L764.3,221.4 L766.9,225.4 L761.9,233.7 L765.5,242.3 L778.4,239.1 L779.9,250.4 L782.0,255.1 L778.9,257.7 L778.8,263.5 L775.5,265.1 L771.7,272.7 L767.4,277.4 L762.8,288.7 L763.7,295.1 L768.5,297.2 L782.1,297.1 L790.8,302.0 L796.4,314.9 L792.3,318.1 L789.4,325.3 L783.5,330.1 L778.7,337.5 L771.2,342.3 L768.3,350.0 L760.7,355.7 L755.2,355.8 L750.5,362.5 L742.6,366.4 L740.4,369.3 L741.2,376.5 L728.3,387.7 L726.9,384.5 L720.3,380.8 L713.9,381.4 L710.0,385.2 L706.2,384.1 L705.3,377.4 L710.5,373.2 L711.3,367.4 L728.1,347.7 L720.0,351.7 L700.2,366.7 L687.3,372.0 L685.7,376.5 L679.3,378.7 L675.8,385.1 L676.7,393.6 L671.6,403.7 L673.9,412.1 L677.4,412.7 L673.7,420.9 L665.3,429.5 L667.3,433.6 L666.3,438.7 L657.9,446.6 L652.0,446.5 L650.8,449.5 L644.4,448.7 L630.7,451.9 L626.9,450.1 L616.2,450.6 L611.4,448.9 L603.5,452.7 L586.2,456.5 L577.6,453.1 L560.4,454.2 L558.4,450.8 L577.4,419.3 L586.8,412.8 L586.8,406.5 L591.5,401.7 L606.4,393.2 L616.2,393.1 L615.2,389.9 L604.4,388.2 L594.7,389.4 L591.1,393.9 L579.7,400.5 L567.1,402.3 L551.7,414.3 L545.7,422.5 L539.2,422.9 L522.1,429.5 L517.7,435.3 L508.4,436.3 L501.3,439.6 L498.0,443.9 L480.3,449.1 L475.2,446.6 L469.3,447.4 L457.6,443.7 L457.0,441.1 L466.1,439.6 L471.5,435.0 L477.3,433.5 L480.5,426.9 L479.9,412.9 L475.4,410.1 L489.0,398.6 L495.4,396.1 L501.1,391.6 L503.9,384.5 L501.7,381.2 L495.2,383.6 L490.0,378.3 L494.0,374.5 L491.9,366.1 L486.6,361.4 L492.6,357.2 L495.8,350.7 L495.7,346.3 L507.6,341.1 L509.9,337.0 L509.1,328.6 L506.9,323.5 L510.8,321.6 L516.0,311.5 L526.8,302.3 L552.2,290.9 L558.0,285.2 L560.6,277.5 L563.7,275.9 L569.9,268.4 L573.0,260.7 L577.6,257.0 L579.2,247.5 L586.9,241.2 L598.9,236.3 L607.0,225.7 L625.7,218.5 L642.2,206.9 L664.0,199.5 L671.1,195.2 L675.5,194.8 L684.5,179.0 L696.8,168.3 L708.2,166.3 L723.4,168.3Z","xy":[655,300]},"daoulas":{"nom":"Fond de rade","d":"M981.2,394.2 L1000.0,395.0 L1000.0,500.2 L979.4,506.1 L975.4,510.3 L974.1,517.5 L976.0,519.8 L973.5,526.8 L969.1,529.9 L965.7,535.8 L957.6,534.2 L952.9,527.8 L951.2,522.4 L940.7,519.9 L944.2,515.0 L950.8,512.1 L948.7,507.6 L910.3,511.9 L903.9,509.8 L895.8,501.0 L885.6,497.3 L886.0,491.1 L893.1,489.3 L899.5,482.2 L923.3,475.9 L924.0,466.4 L931.6,469.9 L944.7,461.3 L963.7,455.8 L968.4,447.9 L965.5,444.6 L960.5,444.3 L954.4,448.0 L950.6,442.7 L948.3,450.6 L943.0,452.3 L936.8,457.0 L926.8,457.1 L918.6,460.3 L917.6,469.5 L907.1,471.5 L897.9,466.3 L893.5,469.3 L893.4,473.3 L884.5,472.2 L883.0,480.5 L874.3,481.4 L874.6,486.0 L871.6,492.1 L865.8,497.4 L858.1,501.4 L847.4,498.2 L843.8,494.5 L836.9,493.5 L827.1,489.2 L823.2,482.3 L814.4,480.3 L818.6,490.0 L813.0,490.0 L807.0,485.1 L798.1,490.1 L791.2,486.3 L782.3,486.3 L761.8,491.1 L754.0,485.3 L761.3,481.9 L768.8,473.4 L777.6,470.4 L780.2,467.1 L782.2,457.6 L792.9,462.0 L797.0,459.8 L800.6,450.2 L785.7,444.1 L797.1,435.0 L799.9,437.2 L819.3,442.6 L827.5,433.7 L834.8,430.3 L834.8,425.3 L826.8,422.0 L818.3,425.3 L813.9,423.5 L805.3,427.1 L800.1,426.1 L798.1,415.3 L803.7,411.0 L815.5,411.3 L821.6,404.8 L845.7,403.5 L854.6,397.7 L863.5,389.1 L871.7,390.4 L880.9,387.9 L888.6,381.1 L895.5,379.4 L883.2,373.8 L871.6,364.2 L861.7,368.6 L859.7,358.8 L864.4,357.6 L867.5,360.5 L881.8,354.1 L886.7,355.3 L912.6,347.9 L915.0,344.8 L922.3,342.2 L924.5,338.2 L931.6,332.3 L928.0,329.6 L917.9,331.5 L915.2,334.1 L901.3,339.7 L882.1,342.8 L878.3,335.8 L873.0,337.4 L875.6,343.7 L870.3,347.5 L861.6,348.7 L855.6,347.9 L852.8,340.7 L836.2,338.9 L829.1,343.2 L829.4,354.4 L827.5,360.8 L833.8,370.7 L842.2,371.1 L842.3,378.4 L836.2,382.4 L811.7,384.8 L808.1,387.6 L795.2,386.1 L788.3,391.3 L774.7,392.7 L768.2,401.2 L765.9,397.8 L768.4,392.8 L766.5,383.7 L766.0,372.8 L770.6,365.1 L778.3,360.4 L775.3,353.2 L777.2,348.4 L790.3,333.5 L793.4,328.3 L796.4,314.9 L790.8,302.0 L782.1,297.1 L768.5,297.2 L763.7,295.1 L762.8,288.7 L767.4,277.4 L771.7,272.7 L775.5,265.1 L778.8,263.5 L778.9,257.7 L782.0,255.1 L779.9,250.4 L778.4,239.1 L765.5,242.3 L761.9,233.7 L766.9,225.4 L764.3,221.4 L752.4,221.8 L756.2,227.1 L748.7,230.2 L742.0,221.2 L743.6,211.8 L736.0,199.4 L738.0,196.2 L738.9,187.0 L734.9,177.2 L730.5,180.7 L726.1,175.2 L723.4,168.3 L731.0,164.2 L738.4,163.6 L746.8,155.0 L768.9,139.3 L778.3,134.4 L788.2,124.9 L793.6,122.1 L798.3,123.1 L816.4,112.4 L817.0,107.2 L826.0,97.8 L838.6,92.7 L846.0,86.1 L849.2,78.0 L865.5,66.0 L874.5,53.9 L880.8,53.7 L888.4,46.2 L892.3,45.4 L899.3,36.2 L902.7,20.1 L905.9,16.7 L914.0,17.8 L918.9,38.7 L927.6,45.6 L936.5,61.2 L944.7,63.0 L951.8,57.9 L959.3,58.2 L969.8,67.3 L973.0,67.8 L987.5,83.9 L994.2,81.7 L1000.0,75.5 L1000.0,115.9 L993.9,121.1 L996.0,126.2 L994.7,142.1 L995.7,151.1 L1000.0,155.7 L1000.0,185.4 L996.6,188.0 L998.8,195.7 L995.4,206.4 L991.0,212.5 L991.9,218.0 L983.0,225.9 L971.7,227.7 L958.0,234.6 L949.9,236.0 L945.6,241.4 L942.9,250.1 L944.4,272.8 L948.4,276.0 L947.7,284.2 L957.5,293.5 L963.3,316.8 L974.6,333.8 L963.4,338.6 L964.1,341.4 L959.2,346.6 L957.2,351.7 L965.9,360.3 L973.4,378.1 L968.4,385.7 L964.4,395.6 L971.7,400.3Z","xy":[858,276]},"crozon":{"nom":"Presqu’île de Crozon","d":"M191.8,578.0 L184.6,566.0 L188.0,560.5 L185.4,553.6 L177.5,549.7 L175.7,545.1 L180.2,543.0 L178.4,536.7 L182.0,528.7 L180.5,522.9 L173.7,520.2 L172.7,515.2 L174.9,509.0 L171.1,503.7 L173.5,495.4 L167.5,487.7 L167.3,481.6 L152.2,471.8 L160.0,468.9 L164.2,457.2 L162.0,453.0 L178.1,447.1 L181.2,442.5 L180.1,432.8 L186.7,428.9 L199.1,426.6 L206.4,416.2 L213.5,412.8 L218.5,402.6 L230.8,399.7 L235.7,400.7 L243.5,398.8 L249.4,394.2 L255.0,394.6 L269.7,389.5 L274.5,390.5 L274.6,398.8 L259.4,427.5 L246.5,444.4 L243.1,453.0 L246.7,464.8 L246.5,474.6 L242.2,477.0 L240.7,483.5 L242.6,486.9 L237.0,507.6 L229.6,515.1 L227.6,522.0 L221.9,523.9 L217.0,521.7 L208.3,522.3 L212.2,526.9 L217.1,528.5 L217.8,537.5 L216.4,543.9 L220.6,555.8 L224.7,558.9 L224.2,562.8 L236.3,573.4 L246.3,578.1 L253.8,578.9 L258.9,567.7 L263.1,572.9 L260.6,576.2 L251.8,580.3 L254.4,585.4 L253.2,589.3 L260.7,598.5 L266.4,602.0 L273.1,595.6 L284.8,592.5 L295.9,581.5 L300.5,575.6 L296.2,570.1 L289.8,570.0 L289.8,562.9 L296.7,557.6 L300.8,552.1 L310.4,550.2 L311.2,544.9 L318.8,533.6 L319.4,529.0 L334.9,503.8 L355.4,502.1 L356.2,509.1 L351.1,520.7 L332.2,539.6 L322.0,553.8 L312.1,555.0 L310.0,560.2 L310.0,568.0 L316.3,577.5 L326.0,578.5 L332.0,585.3 L332.9,589.4 L338.2,593.4 L332.3,600.4 L339.8,608.7 L347.3,613.3 L352.2,609.7 L366.4,610.4 L368.5,607.4 L383.8,606.3 L402.8,596.4 L420.8,592.3 L433.0,586.6 L443.6,576.0 L441.9,570.2 L448.4,563.6 L453.8,570.2 L460.4,572.2 L462.5,570.0 L474.5,571.1 L479.1,574.9 L485.5,575.9 L505.6,572.2 L527.3,577.0 L533.9,576.4 L551.0,568.3 L553.0,574.5 L549.8,584.8 L546.9,588.9 L546.9,594.6 L573.4,631.0 L608.1,635.9 L626.1,633.7 L635.4,634.2 L643.8,632.8 L663.5,624.7 L677.6,624.8 L678.5,640.8 L682.7,657.9 L680.6,674.9 L676.9,680.8 L677.3,682.5 L55.1,682.5 L59.9,677.2 L65.9,665.9 L65.0,662.0 L70.9,652.0 L72.9,644.0 L70.2,633.7 L62.9,624.9 L55.2,626.5 L49.5,621.0 L40.9,618.7 L38.0,613.5 L62.3,614.1 L71.2,610.6 L76.3,617.5 L81.8,616.5 L84.4,610.4 L89.4,604.0 L92.2,595.2 L96.1,592.2 L106.0,590.8 L109.6,593.4 L107.2,604.2 L109.8,609.1 L116.5,612.2 L113.6,616.1 L124.2,632.8 L129.2,635.0 L137.4,630.4 L139.4,634.9 L162.0,625.8 L167.3,620.2 L171.7,608.7 L179.7,611.6 L183.1,609.3 L192.7,589.5ZM265.4,527.7 L268.2,532.4 L262.1,536.3 L258.7,533.4 L260.6,529.3ZM278.5,530.1 L275.8,526.7 L281.2,519.4 L283.7,523.8Z","xy":[400,590]},"aulne":{"nom":"Aulne et Landévennec","d":"M747.5,680.3 L737.4,682.5 L726.5,682.5 L725.0,679.9 L718.4,682.1 L716.0,677.2 L710.0,679.2 L704.7,673.6 L703.2,666.2 L704.0,660.1 L697.4,660.6 L695.2,663.6 L682.0,666.1 L682.7,657.9 L678.5,640.8 L677.6,624.8 L700.5,608.0 L710.6,595.2 L714.8,592.6 L740.6,593.5 L748.8,595.9 L767.4,579.0 L790.9,573.1 L799.3,565.6 L824.1,552.1 L849.7,551.3 L860.3,553.7 L873.1,552.6 L908.9,557.7 L917.3,561.8 L925.7,569.0 L926.0,576.2 L929.3,587.4 L927.0,590.9 L925.2,599.6 L922.2,602.1 L916.6,601.2 L911.8,596.9 L905.0,583.5 L896.5,580.8 L884.1,583.8 L878.7,589.8 L872.5,612.7 L879.0,621.6 L878.4,631.5 L868.2,637.5 L868.6,640.7 L873.1,640.8 L882.5,634.6 L888.3,635.5 L893.9,640.7 L893.9,646.3 L898.3,645.9 L907.6,648.9 L925.8,660.9 L938.1,665.4 L949.4,676.7 L949.6,682.1 L944.1,681.1 L942.4,682.5 L755.6,682.5ZM970.4,682.5 L967.1,671.1 L954.8,660.5 L933.9,652.8 L930.4,648.9 L907.4,635.5 L891.6,624.4 L889.9,621.5 L897.8,612.0 L906.0,617.1 L916.0,619.7 L934.5,618.4 L942.3,615.2 L958.4,605.3 L963.1,600.6 L972.1,597.7 L974.6,593.8 L985.9,589.3 L990.4,584.2 L990.7,579.1 L997.3,579.1 L1000.0,576.2 L1000.0,682.5ZM896.8,602.3 L895.1,609.6 L887.7,607.9 L885.3,603.3 L890.0,598.3Z","xy":[800,640]}},"neutral":"M1000.0,546.6 L991.2,544.8 L996.9,537.8 L996.1,534.4 L989.7,529.2 L985.0,522.7 L985.5,515.5 L1000.0,507.8ZM1000.0,395.0 L981.2,394.2 L971.7,400.3 L964.4,395.6 L968.4,385.7 L973.4,378.1 L965.9,360.3 L957.2,351.7 L959.2,346.6 L964.1,341.4 L963.4,338.6 L974.6,333.8 L963.3,316.8 L957.5,293.5 L947.7,284.2 L948.4,276.0 L944.4,272.8 L942.9,250.1 L945.6,241.4 L949.9,236.0 L958.0,234.6 L971.7,227.7 L983.0,225.9 L991.9,218.0 L991.0,212.5 L995.4,206.4 L998.8,195.7 L996.6,188.0 L1000.0,185.4ZM995.7,151.1 L994.7,142.1 L996.0,126.2 L993.9,121.1 L1000.0,115.9 L1000.0,155.7ZM994.2,81.7 L987.5,83.9 L973.0,67.8 L969.8,67.3 L959.3,58.2 L951.8,57.9 L944.7,63.0 L936.5,61.2 L927.6,45.6 L918.9,38.7 L914.0,17.8 L914.4,10.9 L907.4,12.3 L899.9,17.1 L892.3,25.0 L893.7,36.0 L888.2,40.3 L871.0,42.5 L857.3,51.2 L847.4,65.6 L838.0,73.1 L835.8,81.4 L821.8,84.6 L819.0,83.8 L811.8,92.6 L810.0,99.4 L807.0,103.3 L800.6,102.4 L790.4,104.8 L784.5,111.3 L779.6,112.4 L772.0,110.0 L767.9,105.4 L756.9,104.9 L746.4,95.5 L749.0,91.9 L748.9,80.8 L746.4,73.2 L742.1,67.3 L742.4,58.2 L739.2,54.0 L738.7,48.1 L732.1,40.1 L733.9,31.4 L742.2,22.3 L738.7,18.4 L734.4,18.2 L721.9,11.3 L725.1,0.0 L1000.0,0.0 L1000.0,75.5ZM520.5,6.3 L511.5,6.8 L507.4,2.2 L503.2,1.6 L495.9,10.5 L498.5,13.3 L497.3,26.2 L493.7,32.1 L496.6,40.1 L490.3,45.6 L495.1,55.3 L488.8,59.7 L482.8,61.1 L483.1,64.7 L474.8,71.9 L470.0,71.5 L462.6,76.4 L452.1,86.3 L449.8,81.1 L437.2,67.7 L429.0,72.8 L418.3,75.1 L419.6,63.8 L412.7,55.3 L408.4,42.3 L405.5,39.6 L382.1,35.1 L390.5,27.7 L397.1,12.6 L393.2,12.0 L389.5,6.8 L379.0,2.2 L379.1,0.0 L522.7,0.0ZM316.1,8.3 L333.0,7.1 L342.8,12.4 L332.7,15.6 L333.9,27.1 L336.1,33.2 L345.6,36.9 L349.8,40.2 L350.9,49.4 L345.4,51.2 L346.4,57.2 L344.1,64.6 L340.6,66.7 L325.9,83.4 L323.5,88.0 L317.9,93.3 L317.4,104.4 L313.6,107.0 L313.0,112.6 L309.5,115.9 L307.1,127.3 L307.2,136.2 L292.2,141.6 L293.0,153.4 L295.5,159.1 L280.9,159.1 L274.5,163.2 L269.2,168.8 L254.2,169.1 L246.0,165.9 L241.3,169.6 L229.1,171.5 L228.2,179.2 L221.6,187.0 L209.7,183.4 L199.6,183.0 L192.6,185.8 L187.0,194.0 L186.8,202.4 L184.3,203.8 L173.3,196.1 L166.8,195.5 L165.1,191.0 L167.0,180.7 L166.6,171.3 L162.9,171.0 L159.5,159.9 L153.1,156.5 L153.8,153.2 L144.4,148.7 L143.9,144.9 L137.0,137.6 L131.0,137.9 L126.1,141.1 L114.0,145.0 L108.8,144.2 L101.0,150.6 L95.7,150.6 L90.9,154.6 L87.5,149.8 L85.0,135.5 L62.1,131.6 L43.7,130.3 L36.8,127.1 L26.4,129.3 L27.0,134.4 L24.9,141.0 L20.0,146.2 L15.1,148.5 L13.6,143.7 L7.5,138.1 L0.4,138.8 L4.7,151.7 L9.5,154.2 L12.1,164.2 L15.5,166.0 L25.6,188.8 L29.0,202.3 L25.3,211.7 L24.0,218.9 L25.9,225.1 L33.3,226.5 L33.9,230.5 L31.8,239.8 L28.3,243.8 L40.3,251.6 L43.2,257.6 L50.5,264.9 L56.8,268.3 L57.4,278.8 L50.7,285.9 L59.8,296.0 L59.5,317.1 L67.6,329.9 L67.1,338.8 L63.1,353.2 L54.0,366.3 L53.1,378.3 L54.0,386.5 L50.4,392.0 L51.9,398.0 L56.6,402.6 L51.2,405.2 L41.2,405.4 L37.0,399.5 L30.5,394.8 L31.6,390.6 L21.9,385.9 L19.2,381.9 L10.4,374.6 L5.2,377.5 L0.0,377.6 L0.0,0.0 L316.3,0.0ZM676.9,680.8 L680.6,674.9 L682.0,666.1 L695.2,663.6 L697.4,660.6 L704.0,660.1 L703.2,666.2 L704.7,673.6 L710.0,679.2 L716.0,677.2 L718.4,682.1 L725.0,679.9 L726.5,682.5 L677.3,682.5ZM747.5,680.3 L755.6,682.5 L737.4,682.5Z","coast":"M55.1,681.8 L59.9,677.2 L65.9,665.9 L65.0,662.0 L70.9,652.0 L72.9,644.0 L70.2,633.7 L62.9,624.9 L55.2,626.5 L49.5,621.0 L40.9,618.7 L38.0,613.5 L62.3,614.1 L71.2,610.6 L76.3,617.5 L81.8,616.5 L84.4,610.4 L89.4,604.0 L92.2,595.2 L96.1,592.2 L106.0,590.8 L109.6,593.4 L107.2,604.2 L109.8,609.1 L116.5,612.2 L113.6,616.1 L124.2,632.8 L129.2,635.0 L137.4,630.4 L139.4,634.9 L162.0,625.8 L167.3,620.2 L171.7,608.7 L179.7,611.6 L183.1,609.3 L192.7,589.5 L191.8,578.0 L184.6,566.0 L188.0,560.5 L185.4,553.6 L177.5,549.7 L175.7,545.1 L180.2,543.0 L178.4,536.7 L182.0,528.7 L180.5,522.9 L173.7,520.2 L172.7,515.2 L174.9,509.0 L171.1,503.7 L173.5,495.4 L167.5,487.7 L167.3,481.6 L152.2,471.8 L160.0,468.9 L164.2,457.2 L162.0,453.0 L178.1,447.1 L181.2,442.5 L180.1,432.8 L186.7,428.9 L199.1,426.6 L206.4,416.2 L213.5,412.8 L218.5,402.6 L230.8,399.7 L235.7,400.7 L243.5,398.8 L249.4,394.2 L255.0,394.6 L269.7,389.5 L274.5,390.5 L274.6,398.8 L259.4,427.5 L246.5,444.4 L243.1,453.0 L246.7,464.8 L246.5,474.6 L242.2,477.0 L240.7,483.5 L242.6,486.9 L237.0,507.6 L229.6,515.1 L227.6,522.0 L221.9,523.9 L217.0,521.7 L208.3,522.3 L212.2,526.9 L217.1,528.5 L217.8,537.5 L216.4,543.9 L220.6,555.8 L224.7,558.9 L224.2,562.8 L236.3,573.4 L246.3,578.1 L253.8,578.9 L258.9,567.7 L263.1,572.9 L260.6,576.2 L251.8,580.3 L254.4,585.4 L253.2,589.3 L260.7,598.5 L266.4,602.0 L273.1,595.6 L284.8,592.5 L300.5,575.6 L296.2,570.1 L289.8,570.0 L289.8,562.9 L296.7,557.6 L300.8,552.1 L310.4,550.2 L311.2,544.9 L318.8,533.6 L319.4,529.0 L334.9,503.8 L355.4,502.1 L356.2,509.1 L351.1,520.7 L332.2,539.6 L322.0,553.8 L312.1,555.0 L310.0,560.2 L310.0,568.0 L316.3,577.5 L326.0,578.5 L332.0,585.3 L332.9,589.4 L338.2,593.4 L332.3,600.4 L339.8,608.7 L347.3,613.3 L352.2,609.7 L366.4,610.4 L368.5,607.4 L383.8,606.3 L402.8,596.4 L420.8,592.3 L433.0,586.6 L443.6,576.0 L441.9,570.2 L448.4,563.6 L453.8,570.2 L460.4,572.2 L462.5,570.0 L474.5,571.1 L479.1,574.9 L485.5,575.9 L505.6,572.2 L527.3,577.0 L533.9,576.4 L551.0,568.3 L553.0,574.5 L549.8,584.8 L546.9,588.9 L546.9,594.6 L573.4,631.0 L608.1,635.9 L626.1,633.7 L635.4,634.2 L643.8,632.8 L663.5,624.7 L677.6,624.8 L700.5,608.0 L710.6,595.2 L714.8,592.6 L740.6,593.5 L748.8,595.9 L767.4,579.0 L790.9,573.1 L799.3,565.6 L824.1,552.1 L849.7,551.3 L860.3,553.7 L873.1,552.6 L908.9,557.7 L917.3,561.8 L925.7,569.0 L926.0,576.2 L929.3,587.4 L927.0,590.9 L925.2,599.6 L922.2,602.1 L916.6,601.2 L911.8,596.9 L905.0,583.5 L896.5,580.8 L884.1,583.8 L878.7,589.8 L872.5,612.7 L879.0,621.6 L878.4,631.5 L868.2,637.5 L868.6,640.7 L873.1,640.8 L882.5,634.6 L888.3,635.5 L893.9,640.7 L893.9,646.3 L898.3,645.9 L907.6,648.9 L925.8,660.9 L938.1,665.4 L949.4,676.7 L949.6,682.1ZM970.4,682.5 L967.1,671.1 L954.8,660.5 L933.9,652.8 L930.4,648.9 L907.4,635.5 L891.6,624.4 L889.9,621.5 L897.8,612.0 L906.0,617.1 L916.0,619.7 L934.5,618.4 L942.3,615.2 L958.4,605.3 L963.1,600.6 L972.1,597.7 L974.6,593.8 L985.9,589.3 L990.4,584.2 L990.7,579.1 L997.3,579.1 L1000.0,576.2 L1000.0,682.5ZM1000.0,546.6 L991.2,544.8 L996.9,537.8 L996.1,534.4 L989.7,529.2 L985.0,522.7 L985.5,515.5 L1000.0,507.8ZM979.4,506.1 L975.4,510.3 L974.1,517.5 L976.0,519.8 L973.5,526.8 L969.1,529.9 L965.7,535.8 L957.6,534.2 L952.9,527.8 L951.2,522.4 L940.7,519.9 L944.2,515.0 L950.8,512.1 L948.7,507.6 L910.3,511.9 L903.9,509.8 L895.8,501.0 L885.6,497.3 L886.0,491.1 L893.1,489.3 L899.5,482.2 L923.3,475.9 L924.0,466.4 L931.6,469.9 L944.7,461.3 L963.7,455.8 L968.4,447.9 L965.5,444.6 L960.5,444.3 L954.4,448.0 L950.6,442.7 L948.3,450.6 L943.0,452.3 L936.8,457.0 L926.8,457.1 L918.6,460.3 L917.6,469.5 L907.1,471.5 L897.9,466.3 L893.5,469.3 L893.4,473.3 L884.5,472.2 L883.0,480.5 L874.3,481.4 L874.6,486.0 L871.6,492.1 L865.8,497.4 L858.1,501.4 L847.4,498.2 L843.8,494.5 L836.9,493.5 L827.1,489.2 L823.2,482.3 L814.4,480.3 L818.6,490.0 L813.0,490.0 L807.0,485.1 L798.1,490.1 L791.2,486.3 L782.3,486.3 L761.8,491.1 L754.0,485.3 L761.3,481.9 L768.8,473.4 L777.6,470.4 L780.2,467.1 L782.2,457.6 L792.9,462.0 L797.0,459.8 L800.6,450.2 L785.7,444.1 L797.1,435.0 L799.9,437.2 L819.3,442.6 L827.5,433.7 L834.8,430.3 L834.8,425.3 L826.8,422.0 L818.3,425.3 L813.9,423.5 L805.3,427.1 L800.1,426.1 L798.1,415.3 L803.7,411.0 L815.5,411.3 L821.6,404.8 L845.7,403.5 L854.6,397.7 L863.5,389.1 L871.7,390.4 L880.9,387.9 L888.6,381.1 L895.5,379.4 L883.2,373.8 L871.6,364.2 L861.7,368.6 L859.7,358.8 L864.4,357.6 L867.5,360.5 L881.8,354.1 L886.7,355.3 L912.6,347.9 L915.0,344.8 L922.3,342.2 L924.5,338.2 L931.6,332.3 L928.0,329.6 L917.9,331.5 L915.2,334.1 L901.3,339.7 L882.1,342.8 L878.3,335.8 L873.0,337.4 L875.6,343.7 L870.3,347.5 L861.6,348.7 L855.6,347.9 L852.8,340.7 L836.2,338.9 L829.1,343.2 L829.4,354.4 L827.5,360.8 L833.8,370.7 L842.2,371.1 L842.3,378.4 L836.2,382.4 L811.7,384.8 L808.1,387.6 L795.2,386.1 L788.3,391.3 L774.7,392.7 L768.2,401.2 L765.9,397.8 L768.4,392.8 L766.5,383.7 L766.0,372.8 L770.6,365.1 L778.3,360.4 L775.3,353.2 L777.2,348.4 L790.3,333.5 L793.4,328.3 L796.4,314.9 L792.3,318.1 L789.4,325.3 L783.5,330.1 L778.7,337.5 L771.2,342.3 L768.3,350.0 L760.7,355.7 L755.2,355.8 L750.5,362.5 L742.6,366.4 L740.4,369.3 L741.2,376.5 L728.3,387.7 L726.9,384.5 L720.3,380.8 L713.9,381.4 L710.0,385.2 L706.2,384.1 L705.3,377.4 L710.5,373.2 L711.3,367.4 L728.1,347.7 L720.0,351.7 L700.2,366.7 L687.3,372.0 L685.7,376.5 L679.3,378.7 L675.8,385.1 L676.7,393.6 L671.6,403.7 L673.9,412.1 L677.4,412.7 L673.7,420.9 L665.3,429.5 L667.3,433.6 L666.3,438.7 L657.9,446.6 L652.0,446.5 L650.8,449.5 L644.4,448.7 L630.7,451.9 L626.9,450.1 L616.2,450.6 L611.4,448.9 L603.5,452.7 L586.2,456.5 L577.6,453.1 L560.4,454.2 L558.4,450.8 L577.4,419.3 L586.8,412.8 L586.8,406.5 L591.5,401.7 L606.4,393.2 L616.2,393.1 L615.2,389.9 L604.4,388.2 L594.7,389.4 L591.1,393.9 L579.7,400.5 L567.1,402.3 L551.7,414.3 L545.7,422.5 L539.2,422.9 L522.1,429.5 L517.7,435.3 L508.4,436.3 L501.3,439.6 L498.0,443.9 L480.3,449.1 L475.2,446.6 L469.3,447.4 L457.6,443.7 L457.0,441.1 L466.1,439.6 L471.5,435.0 L477.3,433.5 L480.5,426.9 L479.9,412.9 L475.4,410.1 L489.0,398.6 L495.4,396.1 L501.1,391.6 L503.9,384.5 L501.7,381.2 L495.2,383.6 L490.0,378.3 L494.0,374.5 L491.9,366.1 L486.6,361.4 L492.6,357.2 L495.8,350.7 L495.7,346.3 L507.6,341.1 L509.9,337.0 L509.1,328.6 L506.9,323.5 L510.8,321.6 L516.0,311.5 L526.8,302.3 L552.2,290.9 L558.0,285.2 L560.6,277.5 L563.7,275.9 L569.9,268.4 L573.0,260.7 L577.6,257.0 L579.2,247.5 L586.9,241.2 L598.9,236.3 L607.0,225.7 L625.7,218.5 L642.2,206.9 L664.0,199.5 L671.1,195.2 L675.5,194.8 L684.5,179.0 L696.8,168.3 L708.2,166.3 L723.4,168.3 L731.0,164.2 L738.4,163.6 L746.8,155.0 L768.9,139.3 L778.3,134.4 L788.2,124.9 L793.6,122.1 L798.3,123.1 L807.6,118.6 L816.4,112.4 L817.0,107.2 L826.0,97.8 L838.6,92.7 L846.0,86.1 L849.2,78.0 L865.5,66.0 L874.5,53.9 L880.8,53.7 L888.4,46.2 L892.3,45.4 L899.3,36.2 L902.7,20.1 L905.9,16.7 L914.0,17.8 L914.4,10.9 L907.4,12.3 L899.9,17.1 L892.3,25.0 L893.7,36.0 L888.2,40.3 L871.0,42.5 L857.3,51.2 L847.4,65.6 L838.0,73.1 L835.8,81.4 L821.8,84.6 L819.0,83.8 L811.8,92.6 L810.0,99.4 L807.0,103.3 L800.6,102.4 L790.4,104.8 L784.5,111.3 L779.6,112.4 L772.0,110.0 L769.5,112.3 L770.7,118.3 L768.5,120.8 L759.9,123.3 L753.0,119.7 L747.1,122.4 L735.9,132.0 L728.6,142.9 L726.3,150.4 L719.2,147.2 L715.9,142.6 L707.4,143.9 L703.7,147.9 L699.3,142.2 L693.6,140.2 L692.5,146.0 L684.6,145.0 L673.0,153.3 L670.6,162.3 L673.6,162.4 L673.5,170.7 L667.5,173.7 L656.0,175.5 L650.1,182.4 L638.5,189.2 L629.8,184.3 L617.8,184.7 L612.6,188.6 L606.3,199.4 L593.4,214.3 L588.2,211.1 L579.3,211.6 L576.0,208.0 L566.4,204.1 L554.7,193.6 L541.9,187.0 L536.7,184.9 L522.7,185.5 L514.9,190.7 L517.4,203.2 L516.8,213.1 L511.5,237.1 L506.7,240.3 L493.3,242.4 L476.6,230.9 L467.3,243.6 L464.8,241.6 L472.9,230.4 L470.7,228.9 L461.8,241.0 L460.2,238.4 L467.7,227.6 L464.0,222.3 L459.9,225.0 L454.6,232.8 L445.7,227.8 L433.4,245.8 L425.4,246.7 L423.1,244.4 L424.0,236.2 L417.8,237.3 L415.5,250.6 L411.3,247.3 L409.0,237.6 L397.9,240.3 L398.7,245.5 L394.5,246.4 L393.0,239.9 L379.8,246.9 L361.1,263.5 L356.2,258.3 L351.0,257.4 L345.7,264.5 L336.5,267.2 L302.7,298.6 L298.6,304.6 L292.4,301.6 L286.0,307.6 L280.0,310.5 L275.2,320.2 L272.5,331.0 L260.9,333.4 L253.2,330.2 L248.0,324.7 L236.8,320.6 L232.5,315.5 L225.9,314.8 L220.8,318.2 L223.1,321.5 L217.7,327.0 L216.2,332.3 L211.0,340.4 L204.8,336.0 L195.0,337.0 L189.9,342.3 L191.2,351.3 L183.3,353.5 L178.7,362.4 L162.5,363.0 L154.0,366.8 L146.7,367.4 L141.5,373.4 L135.3,375.0 L134.8,378.0 L126.9,381.1 L117.2,382.5 L109.9,392.1 L104.4,393.5 L88.5,404.0 L85.4,402.3 L76.2,403.3 L71.3,398.8 L51.2,405.2 L41.2,405.4 L37.0,399.5 L30.5,394.8 L31.6,390.6 L21.9,385.9 L19.2,381.9 L10.4,374.6 L5.2,377.5 L0.0,377.6 L0.0,0.0 L1000.0,0.0 L1000.0,500.2ZM262.1,536.3 L258.7,533.4 L260.6,529.3 L265.4,527.7 L268.2,532.4ZM281.2,519.4 L283.7,523.8 L278.5,530.1 L275.8,526.7ZM896.8,602.3 L895.1,609.6 L887.7,607.9 L885.3,603.3 L890.0,598.3Z","pins":{"minou":[6.83,57.94],"recouvrance":[35.98,32.82],"capucins":[35.24,35.51],"moulinblanc":[51.44,29.87],"elorn":[59.88,27.44],"plougastel":[62.68,57.03],"roscanvel":[24.29,67.89],"daoulas":[89.99,49.2]}};
var QS=[
 {id:'plouzane',communes:'Plouzané',desc:"Côte rocheuse à l’entrée du Goulet, face à l’océan."},
 {id:'brest-ouest',communes:'Brest, secteur ouest',desc:"Rive gauche de la Penfeld : Recouvrance, Saint-Pierre et les quais."},
 {id:'brest-centre',communes:'Brest, secteur centre',desc:"Centre-ville et front de mer, entre la Penfeld et Saint-Marc."},
 {id:'brest-est',communes:'Brest, secteur est',desc:"Saint-Marc et Moulin Blanc, jusqu’à l’estuaire de l’Elorn."},
 {id:'elorn',communes:'Le Relecq-Kerhuon, Guipavas',desc:"Estuaire de l’Elorn : berges, vasières et pont Albert-Louppe."},
 {id:'plougastel',communes:'Plougastel-Daoulas',desc:"Presqu’île découpée en anses, face à Brest."},
 {id:'daoulas',communes:'Daoulas, Logonna-Daoulas, Loperhet, L’Hôpital-Camfrout, Dirinon',desc:"Fond de rade : rivières, vasières et petites anses abritées."},
 {id:'crozon',communes:'Roscanvel, Lanvéoc, Crozon, Camaret-sur-Mer',desc:"Presqu’île de Crozon côté rade : anses et falaises face à Brest."},
 {id:'aulne',communes:'Landévennec, Argol, Rosnoën, Le Faou',desc:"Estuaire de l’Aulne, la rivière qui rejoint la rade par le sud-est."}
];
function qById(id){return QS.filter(function(q){return q.id===id})[0]}
function qName(id){return MAP.sectors[id].nom}
function qSessions(id){return SESSIONS.filter(function(s){return s.q===id&&(state.filter==='tous'||s.type===state.filter)})}
function placesLeft(s){return Math.max(0,s.places-s.inscrits-(isRegistered(s.id)?1:0))}
function pinSvg(t){return '<svg viewBox="0 0 34 42" aria-hidden="true"><path d="M17 40C17 40 3 26 3 16a14 14 0 0 1 28 0c0 10-14 24-14 24z" fill="'+t.color+'" stroke="#fff" stroke-width="2.5"/><text x="17" y="21" text-anchor="middle" font-family="Archivo, sans-serif" font-weight="700" font-size="13" fill="'+t.text+'">'+t.letter+'</text></svg>'}
var tip,hovQ=null;
function tipHtml(id){
  var list=qSessions(id),h='<b class="h">'+esc(qName(id))+'</b><span class="sub">'+esc(qById(id).communes)+'</span>';
  if(!list.length)return h+'<span class="none">Aucune session prévue pour l’instant.</span><span class="hint">Cliquez pour voir le quartier</span>';
  h+='<ul>'+list.map(function(s){var t=TYPES[s.type];return '<li><i class="dot" style="background:'+t.color+'"></i><span><b>'+s.jour+' '+s.date+' à '+s.heure+'</b><br>'+esc(s.nom)+'<br><span style="color:rgba(255,255,255,.72)">'+t.label+' · '+placesLeft(s)+' places</span></span></li>'}).join('')+'</ul>';
  return h+'<span class="hint">Cliquez pour voir le détail et vous inscrire</span>';
}
function placeTip(e){
  var r=$('#map').getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,w=tip.offsetWidth,h=tip.offsetHeight;
  var l=x+18,t=y+18;
  if(l+w>r.width-8)l=x-w-18;if(l<8)l=8;
  if(t+h>r.height-8)t=y-h-18;if(t<8)t=8;
  tip.style.left=l+'px';tip.style.top=t+'px';
}
function setHover(id,e){
  if(id!==hovQ){
    hovQ=id;
    $$('.map .q').forEach(function(p){p.classList.toggle('hov',p.dataset.q===id)});
    $$('.qchip').forEach(function(c){c.classList.toggle('hov',c.dataset.q===id)});
    if(id&&e)tip.innerHTML=tipHtml(id);
  }
  tip.classList.toggle('on',!!(id&&e));
  if(id&&e)placeTip(e);
}
function selectQ(id,sess){
  if(sess){state.q=id;state.sel=sess}
  else{state.q=state.q===id?null:id;state.sel=null}
  saveState();
  renderMap();
  if(state.q&&window.matchMedia('(max-width:960px)').matches){var p=$('#qpanel');if(p)p.scrollIntoView({behavior:'smooth',block:'nearest'})}
}

function seaSvg(anim,idn){
  var id=idn||(anim?'landH':'landM'),W=MAP.W,H=MAP.H,land='<g id="'+id+'"><path d="'+MAP.neutral+'"/>'+Object.keys(MAP.sectors).map(function(k){return '<path d="'+MAP.sectors[k].d+'"/>'}).join('')+'</g>';
  var BC=[[170,'#78B3C8'],[130,'#93C3D4'],[96,'#AED3E0'],[66,'#C6E1EA'],[40,'#DAEDF2'],[20,'#EDF7F9']];
  var o='<defs>'+land+'</defs><rect width="'+W+'" height="'+H+'" fill="#5FA3BC"/>';
  BC.forEach(function(b,i){o+='<g'+(anim?' class="hband" style="--i:'+i+'"':'')+' fill="none" stroke-linejoin="round" stroke="'+b[1]+'" stroke-width="'+b[0]+'"><use href="#'+id+'"/></g>'});
  return o;
}
function buildMap(){
  var m=$('#map'),W=MAP.W,H=MAP.H;
  var sv='<svg viewBox="0 0 '+W+' '+H+'" role="group" aria-label="Carte de la rade de Brest découpée en neuf secteurs. Les mêmes secteurs sont listés sous la carte.">'+
   seaSvg()+
   '<path class="land" d="'+MAP.neutral+'"/>';
  Object.keys(MAP.sectors).forEach(function(k){sv+='<path class="q" data-q="'+k+'" d="'+MAP.sectors[k].d+'"/>'});
  sv+='<path class="coast" d="'+MAP.coast+'"/>';
  Object.keys(MAP.sectors).forEach(function(k){var s=MAP.sectors[k];sv+='<text class="ql" x="'+s.xy[0]+'" y="'+s.xy[1]+'">'+esc(s.nom.replace('Presqu’île de Crozon','Presqu’île de Crozon'))+'</text>'});
  sv+='<text class="sea" x="500" y="446" font-size="30">Rade de Brest</text><text class="sea" x="75" y="520" font-size="20">Mer d’Iroise</text><text class="sea" x="170" y="410" font-size="16">Le Goulet</text>'+
   '<g transform="translate(940 640)"><circle r="22" fill="#fff" fill-opacity=".9" stroke="#0B2545" stroke-width="2"/><path d="M0,-15 L6,5 L0,0 L-6,5 Z" fill="#0B2545"/><text y="19" text-anchor="middle" font-size="10" font-family="Archivo, sans-serif" font-weight="700" fill="#0B2545">N</text></g></svg>';
  m.insertAdjacentHTML('afterbegin',sv);
  tip=document.createElement('div');tip.className='tip';tip.id='tip';tip.setAttribute('aria-hidden','true');m.appendChild(tip);
  var svg=$('svg',m);
  svg.addEventListener('pointermove',function(e){
    if(e.pointerType==='touch')return;
    var q=e.target.closest&&e.target.closest('.q');setHover(q?q.dataset.q:null,e);
  });
  svg.addEventListener('pointerleave',function(){setHover(null)});
  svg.addEventListener('click',function(e){var q=e.target.closest&&e.target.closest('.q');if(q)selectQ(q.dataset.q)});
  var PINQ={plouzane:'minou','brest-ouest':'recouvrance','brest-centre':'moulinblanc','brest-est':'moulinblanc',elorn:'elorn',plougastel:'plougastel',crozon:'roscanvel',daoulas:'daoulas'};
  var SECTOR_CENTER={'brest-centre':[41,24],aulne:[80,90]};
  function pinPos(s){
    if(MAP.pins[s.id])return MAP.pins[s.id];
    if(typeof s.lat==='number'&&typeof s.lng==='number')return geoToMap(s.lat,s.lng);
    var customInQ=SESSIONS.filter(function(x){return x.custom&&x.q===s.q});
    var idx=Math.max(0,customInQ.indexOf(s))+1;
    if(SECTOR_CENTER[s.q])return [SECTOR_CENTER[s.q][0]+3*(idx-1),SECTOR_CENTER[s.q][1]+4*(idx-1)];
    var base=MAP.pins[PINQ[s.q]];
    if(base)return [clamp(base[0]+3*idx,4,96),clamp(base[1]+4*idx,6,94)];
    var sc=MAP.sectors[s.q].xy;return [sc[0]/MAP.W*100,sc[1]/MAP.H*100+5];
  }
  function clamp(v,a,b){return Math.min(b,Math.max(a,v))}
  window.pinPos=pinPos;
  window.makePin=function(s){
    var t=TYPES[s.type],pp=pinPos(s);
    var b=document.createElement('button');b.type='button';b.className='pin';b.dataset.id=s.id;
    b.style.left=pp[0]+'%';b.style.top=pp[1]+'%';
    b.setAttribute('aria-label',s.nom+', '+s.commune+', '+t.label+', '+s.jour+' '+s.date+' à '+s.heure);
    b.innerHTML=pinSvg(t);
    b.addEventListener('pointerenter',function(e){if(e.pointerType!=='touch')setHover(s.q,e)});
    b.addEventListener('pointermove',function(e){if(e.pointerType!=='touch')setHover(s.q,e)});
    b.addEventListener('pointerleave',function(){setHover(null)});
    b.addEventListener('click',function(){selectQ(s.q,s.id)});
    m.appendChild(b);
  };
  window.syncMapPins=function(){
    $$('.pin',m).forEach(function(p){p.remove()});
    SESSIONS.forEach(window.makePin);
  };
  window.syncMapPins();
  var qc=$('#qchips');
  Object.keys(MAP.sectors).forEach(function(k){
    var b=document.createElement('button');b.type='button';b.className='qchip';b.dataset.q=k;
    b.innerHTML=esc(qName(k))+' <span class="n">0</span>';
    b.addEventListener('click',function(){selectQ(k)});
    b.addEventListener('pointerenter',function(){setHover(k,null)});b.addEventListener('pointerleave',function(){setHover(null)});
    b.addEventListener('focus',function(){setHover(k,null)});b.addEventListener('blur',function(){setHover(null)});
    qc.appendChild(b);
  });
  $('#qpanel').addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b)return;
    if(b.dataset.reg)openRegister(b.dataset.reg);
    else if(b.dataset.unreg){
      var id=b.dataset.unreg;
      delete state.regs[id];
      if(state.reg===id){var rem=Object.keys(state.regs);state.reg=rem.length?rem[0]:null}
      saveState();renderAll();toast('Inscription annulée');
    }
    else if(b.dataset.journey){state.reg=b.dataset.journey;saveState();renderJourney();go('journey')}
    else if(b.dataset.view){var s=sessById(b.dataset.view);selectQ(s.q,s.id)}
    else if(b.dataset.clear!==undefined){state.q=null;state.sel=null;saveState();renderMap()}
  });
}
function buildChips(){
  var box=$('#chips');box.innerHTML='';
  [['tous','Toutes']].concat(Object.keys(TYPES).map(function(k){return [k,TYPES[k].label]})).forEach(function(c){
    var b=document.createElement('button');b.type='button';b.className='chip';b.textContent=c[1];b.setAttribute('aria-pressed',String(state.filter===c[0]));
    b.addEventListener('click',function(){state.filter=c[0];if(state.sel&&state.filter!=='tous'&&sessById(state.sel).type!==state.filter)state.sel=null;saveState();buildChips();renderMap()});
    box.appendChild(b);
  });
}
function sessAction(s){
  var left=placesLeft(s);
  if(isRegistered(s.id)){
    var st=regStage(s.id);
    if(st>=2)return '<span class="tag" style="color:#136B3F">Présence validée (+'+s.pts+' Caviar)</span>';
    return '<span class="tag" style="color:var(--mer)">Vous êtes inscrit·e</span><button type="button" class="btn small" data-journey="'+s.id+'">Voir mon parcours</button><button type="button" class="btn small" data-unreg="'+s.id+'">Se désinscrire</button>';
  }
  return '<button type="button" class="btn primary" data-reg="'+s.id+'"'+(left<=0?' disabled':'')+'>'+(left<=0?'Session complète':'Je m’inscris')+'</button>';
}
function sessCard(s){
  var t=TYPES[s.type],left=placesLeft(s),pct=Math.min(100,Math.round((s.inscrits+(isRegistered(s.id)?1:0))/s.places*100));
  return '<li class="sc'+(state.sel===s.id?' sel':'')+'"><div class="row"><span class="tag"><i class="dot" style="background:'+t.color+'"></i>'+t.label+'</span><span class="spts">+'+s.pts+' Caviar</span></div>'+
   '<h4>'+esc(s.nom)+'</h4><div class="ssub">'+esc(s.commune)+' · '+s.jour+' '+s.date+' à '+s.heure+' · '+s.duree+'</div>'+
   '<p style="margin:8px 0">'+esc(s.desc)+'</p><div class="meter" aria-hidden="true"><i style="width:'+pct+'%"></i></div>'+
   '<div class="meta"><span>'+left+' places restantes sur '+s.places+'</span></div><div class="btns">'+sessAction(s)+'<button type="button" class="btn small" data-copy="'+s.id+'">Copier les infos</button></div></li>';
}
function sessRow(s){
  var t=TYPES[s.type],dm=s.date.split(' ');
  return '<li><button type="button" class="sc-row" data-view="'+s.id+'"><span class="sdate"><b>'+dm[0]+'</b>'+dm[1]+'</span><span><span class="stitle" style="font-size:1.05rem">'+esc(s.nom)+'</span><br><span class="ssub">'+esc(s.commune)+' · '+t.label+' · '+s.heure+'</span></span><span class="spts">+'+s.pts+' Caviar</span></button></li>';
}
function renderPanel(){
  var p=$('#qpanel');
  if(!state.q){
    var all=SESSIONS.filter(function(s){return state.filter==='tous'||s.type===state.filter});
    p.innerHTML='<span class="eyebrow">Toute la rade</span><h3>Prochaines sessions</h3><p class="sub">Passez la souris sur un quartier de la carte pour voir ses sessions, ou cliquez pour les ouvrir. Sur mobile, touchez un quartier.</p>'+
      (all.length?'<ul class="qlist scroll">'+all.map(sessRow).join('')+'</ul>':'<div class="empty"><p>Aucune session de ce type pour l’instant.</p></div>');
    return;
  }
  var q=qById(state.q),list=qSessions(state.q);
  p.innerHTML='<div class="top"><div><span class="eyebrow">Quartier</span><h3>'+esc(qName(state.q))+'</h3><p class="sub">'+esc(q.communes)+'</p></div><button type="button" class="btn small" data-clear>Toute la rade</button></div>'+
    '<p style="margin-top:10px">'+esc(q.desc)+'</p>'+
    (list.length?'<ul class="qlist scroll">'+list.map(sessCard).join('')+'</ul>':
     '<div class="empty"><p><b>Aucune session prévue ici pour l’instant.</b><br>Un spot vous paraît sale ? Signalez-le : à trois signalements, une session est proposée.</p><button type="button" class="btn" data-route="signaler">Signaler un spot sale</button></div>');
}
function renderMap(){
  hovQ=null;if(tip)tip.classList.remove('on');
  $$('.map .q').forEach(function(p){var id=p.dataset.q;p.classList.toggle('has',qSessions(id).length>0);p.classList.toggle('sel',state.q===id);p.classList.remove('hov')});
  $$('.pin').forEach(function(p){var s=sessById(p.dataset.id);var on=state.filter==='tous'||s.type===state.filter;p.style.display=on?'':'none';p.classList.toggle('sel',state.sel===s.id)});
  $$('.qchip').forEach(function(c){var id=c.dataset.q;c.classList.remove('hov');c.setAttribute('aria-pressed',String(state.q===id));$('.n',c).textContent=qSessions(id).length});
  renderPanel();
}

/* ---------- router ---------- */
var ROUTES=['accueil','sessions','recompenses','coupe','terrain','recyclage','groupes','referent','faq','signaler'];
var TITLES={accueil:'Kenavo Plastik',sessions:'Sessions',recompenses:'Récompenses',coupe:'Coupe de la Rade',terrain:'Sur le terrain',recyclage:'Recyclage',groupes:'Entreprises et écoles',referent:'Espace référent',faq:'Questions fréquentes',signaler:'Signaler un spot sale'};
var NEXT={
  accueil:null,
  sessions:{to:'recompenses',k:'Étape suivante',t:'Les récompenses',d:'Échangez votre Caviar contre une galette, une bolée ou un homard en bouchons.'},
  recompenses:{to:'coupe',k:'Étape suivante',t:'La Coupe de la Rade',d:'Le classement des communes et les niveaux de Homard.'},
  coupe:{to:'terrain',k:'Étape suivante',t:'Sur le terrain',d:'Alertes marées et tempêtes, signalement des spots sales.'},
  terrain:{to:'recyclage',k:'Étape suivante',t:'Le recyclage',d:'Ce que deviennent les déchets ramassés : du bouchon au homard.'},
  recyclage:{to:'groupes',k:'Étape suivante',t:'Entreprises et écoles',d:'Ce qui arrive après le MVP.'},
  groupes:{to:'referent',k:'Étape suivante',t:'L’espace référent',d:'Créer un point de rendez-vous visible sur la carte.'},
  referent:{to:'sessions',k:'Voir le résultat',t:'Les sessions sur la carte',d:'Retrouvez votre session parmi les autres.'},
  signaler:{to:'sessions',k:'Étape suivante',t:'Les sessions à venir',d:'Rejoignez un ramassage près de chez vous.'},
  faq:{to:'sessions',k:'Prêt ?',t:'Choisir une session',d:'Ouvrez la carte et inscrivez-vous.'}
};
function readHash(){var h=(location.hash||'').replace('#','');return ROUTES.indexOf(h)>=0?h:'accueil'}
function closeMenu(){var n=$('#nav');n.classList.remove('open');$('#burger').setAttribute('aria-expanded','false')}
function show(name,focus){
  if(ROUTES.indexOf(name)<0)name='accueil';
  state.route=name;
  $$('.page').forEach(function(p){p.classList.toggle('on',p.dataset.page===name)});
  $$('#menu [data-route]').forEach(function(a){if(a.dataset.route===name&&!a.classList.contains('btn'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  closeMenu();navGroups();
  window.scrollTo({top:0,behavior:'instant'});
  document.title=TITLES[name]+(name==='accueil'?'':' · Kenavo Plastik');
  onScroll();
  if(focus){var h=$('.page.on h1');if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}}
}
function nav(name){try{history.pushState(null,'','#'+name)}catch(e){}show(name,true)}

/* ---------- v7: prochaine session, nav groupée, espace référent, Caviar, copie ---------- */
function renderNext(){
  var el=$('#nextSession');if(!el)return;
  var s=SESSIONS[0];if(!s){el.innerHTML='';return}
  var t=TYPES[s.type],left=placesLeft(s),pct=Math.min(100,Math.round((s.inscrits+(isRegistered(s.id)?1:0))/s.places*100));
  el.innerHTML='<p class="kicker">Prochaine session</p><h2>'+esc(s.nom)+'</h2>'+
    '<p class="ssub"><span class="tag"><i class="dot" style="background:'+t.color+'"></i>'+t.label+'</span> '+esc(s.commune)+' · '+s.jour+' '+s.date+' à '+s.heure+'</p>'+
    '<div class="meter" aria-hidden="true"><i style="width:'+pct+'%"></i></div>'+
    '<p class="meta2"><b>'+left+'</b> places restantes sur '+s.places+' · +'+s.pts+' Caviar</p>'+
    '<button type="button" class="btn primary" data-agenda="'+s.id+'">Voir et m’inscrire</button>';
}
function navGroups(){
  $$('.ng').forEach(function(g){
    var cur=!!$('[aria-current="page"]',g);g.classList.toggle('cur',cur);g.classList.remove('open');
    var b=$('.ngb',g);b.setAttribute('aria-expanded','false');
  });
  if(document.activeElement&&document.activeElement.closest&&document.activeElement.closest('.ngm'))document.activeElement.blur();
}
function initNavGroups(){
  $$('.ngb').forEach(function(b){
    b.addEventListener('click',function(e){
      e.stopPropagation();
      var g=b.parentNode,o=!g.classList.contains('open');
      $$('.ng').forEach(function(x){x.classList.remove('open');$('.ngb',x).setAttribute('aria-expanded','false')});
      g.classList.toggle('open',o);b.setAttribute('aria-expanded',String(o));
    });
  });
  document.addEventListener('click',function(){$$('.ng').forEach(function(x){x.classList.remove('open');$('.ngb',x).setAttribute('aria-expanded','false')})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){$$('.ng.open').forEach(function(x){x.classList.remove('open');var b=$('.ngb',x);b.setAttribute('aria-expanded','false');b.focus()})}});
}
function renderLevelBar(){
  var box=$('#lvlBar');if(!box){var bal=$('.balance');if(!bal)return;box=document.createElement('div');box.id='lvlBar';box.className='lvlbar';bal.insertAdjacentElement('afterend',box)}
  var cur=levelFor(state.lifetime),next=null;LEVELS.forEach(function(l){if(!next&&l.seuil>state.lifetime)next=l});
  if(!next){box.innerHTML='<p>Niveau maximum atteint : vous êtes <b>'+cur.nom+'</b>.</p>';return}
  var span=next.seuil-cur.seuil,done=state.lifetime-cur.seuil,pct=Math.max(4,Math.round(done/span*100));
  box.innerHTML='<p>Plus que <b>'+(next.seuil-state.lifetime)+' Caviar</b> pour devenir <b>'+next.nom+'</b></p><div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="'+span+'" aria-valuenow="'+done+'" aria-label="Progression vers le niveau '+next.nom+'"><i style="width:'+pct+'%"></i></div>';
}
function refMsg(t,ok){var m=$('#rfMsg');m.textContent=t;m.className='rfmsg '+(ok?'ok':'err')}
function renderRef(){
  var ul=$('#refList');if(!ul)return;
  var mine=SESSIONS.filter(function(s){return s.custom});
  if(!mine.length){ul.innerHTML='<li class="empty"><span>Aucun événement créé pour l’instant. Remplissez le formulaire pour publier le premier.</span></li>';return}
  ul.innerHTML=mine.map(function(s){
    var regCount=s.inscrits+(isRegistered(s.id)?1:0);
    return '<li><span><b>'+esc(s.nom)+'</b><br><span class="ssub">'+esc(qName(s.q))+' · '+s.jour+' '+s.date+' à '+s.heure+' · '+regCount+'/'+s.places+' inscrits</span></span><span class="refbtns"><button type="button" class="btn small" data-refedit="'+s.id+'">Modifier</button><button type="button" class="btn small" data-refdup="'+s.id+'">Dupliquer</button><button type="button" class="btn small" data-refdel="'+s.id+'" aria-label="Supprimer l’événement '+esc(s.nom)+'">Supprimer</button></span></li>';
  }).join('');
}
function initReferent(){
  var f=$('#refForm');if(!f)return;
  var sel=$('#rfQ');sel.innerHTML='<option value="">Choisir un quartier</option>'+Object.keys(MAP.sectors).map(function(k){return '<option value="'+k+'">'+esc(qName(k))+'</option>'}).join('');
  var d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());$('#rfDate').min=d.toISOString().slice(0,10);
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var nom=$('#rfNom').value.trim(),q=sel.value,dv=$('#rfDate').value,h=$('#rfHeure').value,pl=parseInt($('#rfPlaces').value,10),ty=$('#rfType').value;
    if(!nom)return refMsg('Indiquez le nom du lieu.',false);
    if(!q)return refMsg('Choisissez un quartier de la rade.',false);
    if(!dv)return refMsg('Choisissez une date.',false);
    if(!h)return refMsg('Choisissez une heure.',false);
    if(!(pl>=5&&pl<=200))return refMsg('Le nombre de places doit être compris entre 5 et 200.',false);
    var dt=new Date(dv+'T12:00:00');
    var descV=($('#rfDesc').value||'').trim()||'Session organisée par une association locale. Gants et sacs à prévoir ou à demander au référent.';
    if(window.refEditId){
      var eid=window.refEditId;
      [state.customSessions,SESSIONS].forEach(function(arr){arr.forEach(function(x){if(x.id===eid){x.nom=nom;x.commune=qName(q);x.q=q;x.type=ty;x.jour=dt.toLocaleDateString('fr-FR',{weekday:'short'});x.date=dt.toLocaleDateString('fr-FR',{day:'numeric',month:'short'});x.heure=h;x.places=pl;x.pts=ty==='aube'?70:ty==='runmix'?80:50;x.desc=descV;x.iso=dv}})});
      saveState();if(window.syncMapPins)window.syncMapPins();
      window.refEditEnd();refMsg('Événement modifié.',true);toast('Événement modifié');renderAll();return;
    }
    var s={id:'c'+Date.now(),nom:nom,commune:qName(q),q:q,type:ty,jour:dt.toLocaleDateString('fr-FR',{weekday:'short'}),date:dt.toLocaleDateString('fr-FR',{day:'numeric',month:'short'}),heure:h,duree:'2 h',places:pl,inscrits:0,pts:ty==='aube'?70:ty==='runmix'?80:50,custom:true,iso:dv,
      desc:descV};
    if(f.dataset.lat&&f.dataset.lng){s.lat=parseFloat(f.dataset.lat);s.lng=parseFloat(f.dataset.lng);delete f.dataset.lat;delete f.dataset.lng}
    state.customSessions.push(s);SESSIONS.push(s);
    saveState();if(window.syncMapPins)window.syncMapPins();
    f.reset();$('#rfHeure').value='10:00';$('#rfPlaces').value='30';$('#rfDesc').value='';
    refMsg('Session publiée : elle est visible sur la carte.',true);
    toast('Session publiée sur la carte');
    renderAll();
  });
  $('#refList').addEventListener('click',function(e){
    var b=e.target.closest('[data-refdel]');if(!b)return;
    var id=b.dataset.refdel;
    state.customSessions=state.customSessions.filter(function(s){return s.id!==id});
    SESSIONS=SESSIONS.filter(function(s){return s.id!==id});
    delete state.regs[id];
    if(state.sel===id)state.sel=null;
    if(state.reg===id){var rem=Object.keys(state.regs);state.reg=rem.length?rem[0]:null}
    saveState();if(window.syncMapPins)window.syncMapPins();
    renderAll();refMsg('Session supprimée.',true);
  });
  renderRef();
}
function copySession(id){
  var s=sessById(id);if(!s)return;
  var txt='Kenavo Plastik · '+s.nom+' ('+s.commune+') · '+s.jour+' '+s.date+' à '+s.heure+' · '+s.duree;
  var done=function(){toast('Infos de la session copiées.')},fail=function(){toast(txt)};
  try{navigator.clipboard.writeText(txt).then(done,fail)}catch(e){fail()}
}

/* ---------- v8: agenda, compteurs, carte d'accueil ---------- */
function renderAgenda(){
  var ul=$('#agendaList');if(!ul)return;
  ul.innerHTML=SESSIONS.slice(0,4).map(function(s){return sessRow(s).replace('data-view','data-agenda')}).join('');
}
function countUp(el){
  var to=parseFloat(el.dataset.to),dec=parseInt(el.dataset.dec||'0',10),pre=el.dataset.pre||'',suf=el.dataset.suf||'';
  var fmt=function(v){return pre+v.toFixed(dec).replace('.',',')+suf};
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){el.textContent=fmt(to);return}
  var t0=null,D=1300;
  function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/D),e=1-Math.pow(1-p,3);el.textContent=fmt(to*e);if(p<1)requestAnimationFrame(f)}
  requestAnimationFrame(f);
}
function renderDemoFigures(){
  var sum=COMMUNES.reduce(function(a,c){return a+c.kg},0);
  var t=(sum/1000).toFixed(1);
  var f1=$('#demoTotalFig'),f2=$('#demoSessFig');
  if(f1){f1.dataset.to=t;f1.textContent=t.replace('.',',')+' t'}
  if(f2){f2.dataset.to=String(SESSIONS.length);f2.textContent=String(SESSIONS.length)}
}
function initCounters(){
  var box=$('.figures');if(!box||!('IntersectionObserver' in window))return;
  var done=false,io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!done){done=true;renderDemoFigures();$$('[data-to]',box).forEach(countUp);io.disconnect()}})},{threshold:.3});
  io.observe(box);
}
function heroPins(){
  var g=$('#heroPins');if(!g)return;
  g.innerHTML=SESSIONS.map(function(s){
    var pp=window.pinPos(s),x=pp[0]/100*MAP.W,y=pp[1]/100*MAP.H,t=TYPES[s.type];
    return '<g class="buoy" tabindex="0" role="button" data-agenda="'+s.id+'" transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+')" aria-label="'+esc(s.nom+', '+s.commune+', '+s.jour+' '+s.date+' à '+s.heure)+'"><title>'+esc(s.nom+' · '+s.jour+' '+s.date+' à '+s.heure)+'</title><circle class="halo" r="22"/><circle class="dot" r="9"/><text class="bl" x="16" y="5">'+s.date+'</text></g>';
  }).join('');
}
function buildHero(){
  var svg=$('#heroChart');if(!svg)return;
  var W=MAP.W,H=MAP.H,lab='';
  Object.keys(MAP.sectors).forEach(function(k){var s=MAP.sectors[k];lab+='<text class="hl" x="'+s.xy[0]+'" y="'+s.xy[1]+'">'+esc(s.nom)+'</text>'});
  svg.innerHTML=seaSvg(true)+'<g class="hland"><use href="#landH"/></g><path class="hcoast" d="'+MAP.coast+'"/>'+lab+
    '<text class="hsea" x="500" y="446" font-size="34">Rade de Brest</text><text class="hsea" x="135" y="522" font-size="22">Mer d’Iroise</text>'+
    '<g id="heroPins"></g>'+
    '<g class="rose" transform="translate(905 612)"><circle r="34" fill="#fff" fill-opacity=".85" stroke="#0D2B45" stroke-width="1.2"/><path d="M0,-30 L7,0 L0,30 L-7,0Z M-30,0 L0,-7 L30,0 L0,7Z" fill="none" stroke="#0D2B45" stroke-width="1.2"/><path d="M0,-30 L7,0 L-7,0Z" fill="#D8372B"/><text y="-38" text-anchor="middle" class="hl" font-size="16">N</text></g>'+
    '<rect x="7" y="7" width="'+(W-14)+'" height="'+(H-14)+'" fill="none" stroke="#0D2B45" stroke-width="14"/><rect x="7" y="7" width="'+(W-14)+'" height="'+(H-14)+'" fill="none" stroke="#fff" stroke-width="12" stroke-dasharray="26 26"/><rect x="14" y="14" width="'+(W-28)+'" height="'+(H-28)+'" fill="none" stroke="#0D2B45" stroke-width="1.5"/>';
  heroPins();
  svg.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('buoy')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
}


/* ---------- v9 : signaler un spot sale ---------- */
var KNOWN=[['Fort du Petit Minou',48.3322,-4.6153,'plouzane'],['Plage du Moulin Blanc',48.3952,-4.4343,'brest-est'],['Quais de Recouvrance',48.3835,-4.4945,'brest-ouest'],['Estuaire de l’Elorn',48.4000,-4.3950,'elorn'],['Anse de Lauberlac’h',48.3503,-4.3547,'plougastel'],['Anse de Roscanvel',48.3270,-4.5650,'crozon'],['Anse de Daoulas',48.3600,-4.2700,'daoulas']];
var repPos=null,pendingPhoto=null;
function geoToMap(lat,lng){return [224.92451947*lng+14.17299599*lat+362.0683,17.8961957*lng-562.631878*lat+27336.7]}
function mapToGeo2(px,py){
  var a=224.92451947,b=14.17299599,c=px-362.0683,d=17.8961957,e=-562.631878,f=py-27336.7,det=a*e-b*d;
  var lng=(c*e-b*f)/det,lat=(a*f-d*c)/det;return [lat,lng];
}
function fmtGeo(lat,lng){return Math.abs(lat).toFixed(4).replace('.',',')+(lat>=0?' N, ':' S, ')+Math.abs(lng).toFixed(4).replace('.',',')+(lng<=0?' O':' E')}
function distM(a,b,c,d){var R=6371000,r=Math.PI/180,x=(d-b)*r*Math.cos((a+c)/2*r),y=(c-a)*r;return R*Math.sqrt(x*x+y*y)}
function osmUrl(lat,lng){return 'https://www.openstreetmap.org/?mlat='+lat.toFixed(5)+'&mlon='+lng.toFixed(5)+'#map=16/'+lat.toFixed(5)+'/'+lng.toFixed(5)}
function repColor(n){return n>=3?'#D8372B':n===2?'#E8832A':'#F2B93B'}
function guessSector(lat,lng){
  var best='brest-centre',bestD=Infinity;
  KNOWN.forEach(function(k){var d=distM(lat,lng,k[1],k[2]);if(d<bestD){bestD=d;best=k[3]}});
  return best;
}
function buildRepChart(){
  var svg=$('#repChart');if(!svg)return;
  var W=MAP.W,H=MAP.H;
  svg.innerHTML=seaSvg(false,'landR')+'<use href="#landR" fill="#F3EEDD"/><path class="hcoast" d="'+MAP.coast+'"/>'+
   '<text class="hsea" x="500" y="446" font-size="30">Rade de Brest</text><text class="hsea" x="135" y="522" font-size="20">Mer d’Iroise</text>'+
   '<g id="repPins"></g><g id="repSel" style="display:none" pointer-events="none"><circle r="16" fill="none" stroke="#0D2B45" stroke-width="3"/><path d="M-26,0H-8M8,0H26M0,-26V-8M0,8V26" stroke="#0D2B45" stroke-width="3"/></g>'+
   '<rect x="7" y="7" width="'+(W-14)+'" height="'+(H-14)+'" fill="none" stroke="#0D2B45" stroke-width="14"/><rect x="7" y="7" width="'+(W-14)+'" height="'+(H-14)+'" fill="none" stroke="#fff" stroke-width="12" stroke-dasharray="26 26"/><rect x="14" y="14" width="'+(W-28)+'" height="'+(H-28)+'" fill="none" stroke="#0D2B45" stroke-width="1.5"/>';
  svg.style.cursor='crosshair';
  svg.addEventListener('click',function(e){
    var pg=e.target.closest&&e.target.closest('[data-rep]');
    if(pg){focusRep(pg.dataset.rep);return}
    var r=svg.getBoundingClientRect(),px=(e.clientX-r.left)/r.width*100,py=(e.clientY-r.top)/r.height*100;
    var g=mapToGeo2(px,py);setRepPos(g[0],g[1],true);
  });
  svg.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.dataset&&e.target.dataset.rep){e.preventDefault();focusRep(e.target.dataset.rep)}});
}
function renderRepPins(){
  var g=$('#repPins');if(!g)return;
  g.innerHTML=REPS.map(function(r){
    var p=geoToMap(r.lat,r.lng),x=p[0]*10,y=p[1]*6.82,rad=13+r.n*4;
    return '<g class="rpin" tabindex="0" role="button" data-rep="'+r.id+'" transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+')" aria-label="'+esc(r.nom+', '+r.n+' signalement'+(r.n>1?'s':''))+'"><title>'+esc(r.nom+' · '+r.n+' signalement'+(r.n>1?'s':''))+'</title><circle r="'+rad+'" fill="'+repColor(r.n)+'" fill-opacity=".35"/><circle r="9" fill="'+repColor(r.n)+'" stroke="#fff" stroke-width="3"/><text y="4" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="800" font-size="11" fill="#0D2B45">'+r.n+'</text></g>';
  }).join('');
}
function renderRepList(){
  var ul=$('#repList');if(!ul)return;
  ul.innerHTML=REPS.slice().sort(function(a,b){return b.n-a.n}).map(function(r){
    var st=r.n>=3?'<span class="repok">Session proposée à l’association</span>':'<span>Encore '+(3-r.n)+' signalement'+(3-r.n>1?'s':'')+' avant une session</span>';
    var img=(r.photo&&r.photo.indexOf('data:image/')===0)?'<img class="rl-photo" src="'+r.photo+'" alt="Photo du spot '+esc(r.nom)+'">':'';
    var orgBtn=r.n>=3?'<button type="button" class="btn small primary" data-createsess="'+esc(r.id)+'">Organiser une session</button>':'';
    return '<li id="rl-'+r.id+'"><div class="rl-n" style="background:'+repColor(r.n)+'">'+r.n+'</div><div class="rl-b"><b>'+esc(r.nom)+'</b>'+(r.ex?' <span class="tag">Exemple</span>':'')+'<p>'+esc(r.kind)+(r.txt?' : '+esc(r.txt):'')+'</p>'+img+'<p class="ssub">'+fmtGeo(r.lat,r.lng)+' · '+st+'</p></div><div class="rl-actions">'+orgBtn+'<a class="btn small" href="'+osmUrl(r.lat,r.lng)+'" target="_blank" rel="noopener">Voir sur OpenStreetMap</a></div></li>';
  }).join('');
}
function focusRep(id){
  var li=$('#rl-'+id);if(!li)return;
  $$('#repList li').forEach(function(x){x.classList.remove('hl')});li.classList.add('hl');
  li.scrollIntoView({behavior:'smooth',block:'center'});
}
function setRepPos(lat,lng,fromMap){
  var p=geoToMap(lat,lng);
  if(p[0]<2||p[0]>98||p[1]<2||p[1]>98){repPos=null;$('#repSel').style.display='none';$('#repCoord').textContent='Cette position est hors de la carte : la démonstration couvre la rade de Brest.';return}
  repPos={lat:lat,lng:lng};
  var s=$('#repSel');s.style.display='';s.setAttribute('transform','translate('+(p[0]*10).toFixed(1)+' '+(p[1]*6.82).toFixed(1)+')');
  $('#repCoord').textContent='Position choisie : '+fmtGeo(lat,lng);
  if(fromMap)$('#repKnown').value='';
}
function clearPhotoPreview(){
  pendingPhoto=null;
  var inp=$('#repPhoto'),prev=$('#repPhotoPrev');
  if(inp)inp.value='';
  if(prev){prev.innerHTML='';prev.hidden=true}
}
function readPhotoFile(file){
  if(!file||!file.type||file.type.indexOf('image/')!==0){clearPhotoPreview();return}
  var reader=new FileReader();
  reader.onload=function(ev){
    var img=new Image();
    img.onload=function(){
      var max=480,w=img.width,h=img.height;
      if(w>max||h>max){if(w>=h){h=Math.round(h*max/w);w=max}else{w=Math.round(w*max/h);h=max}}
      var c=document.createElement('canvas');c.width=w;c.height=h;
      var ctx=c.getContext('2d');ctx.drawImage(img,0,0,w,h);
      pendingPhoto=c.toDataURL('image/jpeg',0.75);
      var prev=$('#repPhotoPrev');
      if(prev){
        prev.hidden=false;
        prev.innerHTML='<img src="'+pendingPhoto+'" alt="Aperçu de la photo"><span>Photo prête</span><button type="button" class="btn small" id="repPhotoClear">Retirer</button>';
        $('#repPhotoClear').addEventListener('click',clearPhotoPreview);
      }
    };
    img.src=ev.target.result;
  };
  reader.readAsDataURL(file);
}
function initReport(){
  var form=$('#reportForm');if(!form)return;
  buildRepChart();renderRepPins();renderRepList();
  var ks=$('#repKnown');ks.innerHTML='<option value="">Choisir…</option>'+KNOWN.map(function(k,i){return '<option value="'+i+'">'+esc(k[0])+'</option>'}).join('');
  ks.addEventListener('change',function(){if(ks.value!==''){var k=KNOWN[+ks.value];setRepPos(k[1],k[2],false)}});
  $('#repPhoto').addEventListener('change',function(){if(this.files&&this.files[0])readPhotoFile(this.files[0]);else clearPhotoPreview()});
  $('#repLocate').addEventListener('click',function(){
    var c=$('#repCoord');
    if(!navigator.geolocation){c.textContent='La géolocalisation n’est pas disponible ici : touchez la carte ou choisissez un lieu connu.';return}
    c.textContent='Recherche de votre position…';
    navigator.geolocation.getCurrentPosition(function(p){setRepPos(p.coords.latitude,p.coords.longitude,false)},function(){c.textContent='Position refusée ou indisponible : touchez la carte ou choisissez un lieu connu.'},{enableHighAccuracy:true,timeout:10000});
  });
  $('#repList').addEventListener('click',function(e){
    var b=e.target.closest('[data-createsess]');if(!b)return;
    var r=REPS.filter(function(x){return x.id===b.dataset.createsess})[0];if(!r)return;
    var rf=$('#refForm');
    if(rf){
      $('#rfNom').value=r.nom;
      $('#rfQ').value=guessSector(r.lat,r.lng);
      rf.dataset.lat=String(r.lat);rf.dataset.lng=String(r.lng);
      refMsg('Spot pré-rempli depuis le signalement : choisissez la date et publiez.',true);
    }
    nav('referent');
    setTimeout(function(){var d=$('#rfDate');if(d)d.focus()},60);
  });
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var m=$('#repResult'),set=function(t,ok){m.textContent=t;m.className='rfmsg '+(ok?'ok':'err')};
    if(!repPos){set('Placez d’abord le spot : touchez la carte, utilisez votre position ou choisissez un lieu connu.',false);return}
    var kind=$('#repKind').value;if(!kind){set('Choisissez le type de déchets.',false);return}
    var txt=$('#repText').value.trim(),hit=null;
    REPS.forEach(function(r){if(!hit&&distM(r.lat,r.lng,repPos.lat,repPos.lng)<400)hit=r});
    var r;
    if(hit){
      hit.n++;
      if(txt)hit.txt=txt;
      if(pendingPhoto)hit.photo=pendingPhoto;
      r=hit;
    }else{
      var kn=ks.value!==''?KNOWN[+ks.value][0]:'Spot signalé';
      r={id:'r'+Date.now(),nom:kn,lat:repPos.lat,lng:repPos.lng,n:1,kind:kind,txt:txt};
      if(pendingPhoto)r.photo=pendingPhoto;
      REPS.push(r);
    }
    saveState();renderRepPins();renderRepList();
    set(r.n>=3?'Merci. Trois signalements ici : une session est proposée à l’association.':'Merci. '+r.n+' signalement'+(r.n>1?'s':'')+' à cet endroit, encore '+(3-r.n)+' avant de proposer une session.',true);
    toast('Signalement enregistré');
    $('#repText').value='';$('#repKind').value='';clearPhotoPreview();focusRep(r.id);
  });
}

/* ---------- modal ---------- */
var lastFocus=null;
function openModal(html){
  lastFocus=document.activeElement;var d=$('#dialog');d.innerHTML=html;$('#veil').classList.add('open');
  setTimeout(function(){var f=d.querySelector('input,select,button,textarea');(f||d).focus()},30);
}
function closeModal(){$('#veil').classList.remove('open');if(lastFocus&&lastFocus.focus)lastFocus.focus()}
document.addEventListener('keydown',function(e){
  if(!$('#veil').classList.contains('open'))return;
  if(e.key==='Escape'){closeModal();return}
  if(e.key==='Tab'){
    var f=$$('button,input,select,textarea,a[href]',$('#dialog')).filter(function(x){return !x.disabled});
    if(!f.length)return;var a=f[0],z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}
    else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}
  }
});
$('#veil').addEventListener('click',function(e){if(e.target.id==='veil')closeModal()});

function qrSvg(seed){
  var n=21,cells='',h=seed;function r(){h=(h*1103515245+12345)&0x7fffffff;return h/0x7fffffff}
  function finder(ox,oy){return '<rect x="'+ox+'" y="'+oy+'" width="7" height="7" fill="#0B2545"/><rect x="'+(ox+1)+'" y="'+(oy+1)+'" width="5" height="5" fill="#fff"/><rect x="'+(ox+2)+'" y="'+(oy+2)+'" width="3" height="3" fill="#0B2545"/>'}
  for(var y=0;y<n;y++)for(var x=0;x<n;x++){
    var inF=(x<8&&y<8)||(x>12&&y<8)||(x<8&&y>12);if(inF)continue;
    if(r()>.5)cells+='<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="#0B2545"/>';
  }
  return '<svg viewBox="-1 -1 23 23" role="img" aria-label="Illustration du QR code de la session"><rect x="-1" y="-1" width="23" height="23" fill="#fff"/>'+cells+finder(0,0)+finder(14,0)+finder(0,14)+'</svg>';
}
function openRegister(id){
  var s=sessById(id);if(!s)return;
  openModal('<h3 id="dlgTitle">Inscription</h3><p><b>'+esc(s.nom)+'</b>, '+esc(s.commune)+'<br>'+s.jour+' '+s.date+' à '+s.heure+' · '+TYPES[s.type].label+'</p>'+
  '<form id="regForm" novalidate style="margin-top:14px">'+
  '<div class="field"><label for="rPrenom">Prénom</label><input id="rPrenom" autocomplete="given-name" value="'+esc((state.user&&state.user.name)||state.prenom||'')+'" required></div>'+
  '<div class="field"><label for="rMail">Adresse e-mail</label><input id="rMail" type="email" autocomplete="email" required placeholder="vous@exemple.fr"></div>'+
  '<label class="check"><input id="rRgpd" type="checkbox"><span>J’accepte que mon prénom et mon e-mail servent uniquement à gérer cette inscription.</span></label>'+
  '<div class="result" id="rErr" role="alert" style="color:#B9321F"></div>'+
  '<div class="row"><button class="btn primary" type="submit">Confirmer mon inscription</button><button class="btn" type="button" id="rCancel">Annuler</button></div></form>');
  $('#rCancel').addEventListener('click',closeModal);
  $('#regForm').addEventListener('submit',function(e){
    e.preventDefault();
    var p=$('#rPrenom').value.trim(),m=$('#rMail').value.trim(),ok=$('#rRgpd').checked;
    var err=$('#rErr');
    if(!p){err.textContent='Indiquez votre prénom.';$('#rPrenom').focus();return}
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m)){err.textContent='Saisissez une adresse e-mail valide, par exemple vous@exemple.fr.';$('#rMail').focus();return}
    if(!ok){err.textContent='Cochez la case de consentement pour continuer.';$('#rRgpd').focus();return}
    state.regs[id]={stage:0};state.reg=id;state.prenom=p;state.sel=id;state.q=s.q;
    saveState();
    openModal('<h3 id="dlgTitle">À bientôt, '+esc(p)+' !</h3><p>Votre place est réservée. Le jour J, vous scannerez le QR code affiché par l’ambassadeur, à l’arrivée et au départ.</p>'+
    '<div class="ticket">'+qrSvg(id.length*977+13)+'<div><b>'+esc(s.nom)+'</b><br>'+s.jour+' '+s.date+' à '+s.heure+'<br><span class="mono" style="font-size:.8125rem">Illustration du QR de la session</span></div></div>'+
    '<div class="row"><button class="btn primary" type="button" id="rOk">Voir mon parcours</button></div>');
    $('#rOk').addEventListener('click',function(){closeModal();renderAll();go('journey')});
    renderAll();
  });
}

/* ---------- journey ---------- */
function renderJourney(){
  var j=$('#journey');
  var regIds=Object.keys(state.regs).filter(function(id){return !!sessById(id)});
  if(!state.reg||!state.regs[state.reg]){
    state.reg=regIds.length?regIds[0]:null;
  }
  if(!state.reg){
    j.innerHTML='<h3>Mon parcours de démonstration</h3><p>Inscrivez-vous à une session pour simuler la validation de votre présence et voir arriver votre Caviar.</p>';
    return;
  }
  var s=sessById(state.reg),st=regStage(state.reg);
  var steps=[
    {t:'Inscrit·e',sub:s.nom,done:true},
    {t:'Scan à l’arrivée',btn:'Scanner le QR',done:st>=1,now:st===0},
    {t:'Scan au départ',btn:'Scanner le QR',done:st>=2,now:st===1},
    {t:'Caviar crédité',sub:st>=2?'+'+s.pts+' Caviar':'Après les deux scans',done:st>=2}
  ];
  var switcher=regIds.length>1?'<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">'+regIds.map(function(id){
    var x=sessById(id),done=regStage(id)>=2;
    return '<button type="button" class="qchip" aria-pressed="'+String(id===state.reg)+'" data-switchreg="'+id+'">'+(done?'✓ ':'')+esc(x.nom)+'</button>';
  }).join('')+'</div>':'';
  j.innerHTML=switcher+'<h3>Mon parcours : '+esc(s.nom)+'</h3><p>'+(st>=2?'Présence validée (+10 kg ajoutés pour '+esc(s.commune)+'). Rendez-vous dans les récompenses pour dépenser votre Caviar, ou inscrivez-vous à une autre session.':'Simulez le scan du QR code de l’ambassadeur. Le Caviar n’est crédité qu’avec les deux scans.')+'</p><ol class="jsteps">'+
  steps.map(function(x,i){
    return '<li class="'+(x.done?'ok':'')+(x.now?' now':'')+'"><span><b>'+(x.done?'✓ ':'')+x.t+'</b>'+(x.sub?'<br><span class="ssub">'+esc(x.sub)+'</span>':'')+'</span>'+(x.now&&x.btn?'<button type="button" class="btn primary" data-scan="'+i+'">'+x.btn+'</button>':'')+'</li>';
  }).join('')+'</ol>'+(st>=2?'<div style="margin-top:14px"><button type="button" class="btn" id="toRewards">Voir mes récompenses</button></div>':'');
  $$('[data-switchreg]',j).forEach(function(b){b.addEventListener('click',function(){state.reg=b.dataset.switchreg;saveState();renderJourney()})});
  $$('[data-scan]',j).forEach(function(b){b.addEventListener('click',function(){
    var cur=state.regs[state.reg];if(!cur||cur.stage>=2)return;
    cur.stage++;
    if(cur.stage===2){
      state.points+=s.pts;state.lifetime+=s.pts;
      state.communeBonus[s.commune]=(state.communeBonus[s.commune]||0)+10;
      computeCommunes();
      toast('Présence validée : +'+s.pts+' Caviar');
    }else toast('Scan d’arrivée enregistré');
    saveState();renderAll();
  })});
  var tr=$('#toRewards');if(tr)tr.addEventListener('click',function(){nav('recompenses')});
}

/* ---------- rewards ---------- */
function offerIcon(id){
  var c={galette:'#F2B93B',bolee:'#C98E10',biscuit:'#E07B2A',surf:'#2FA3A6',homard:'#E8472F'}[id];
  var p={galette:'<circle cx="24" cy="24" r="16"/><path d="M14 24h20M24 14v20" stroke-opacity=".5"/>',bolee:'<path d="M8 20h32c0 10-6 18-16 18S8 30 8 20z"/><path d="M12 14c4-4 20-4 24 0"/>',biscuit:'<rect x="8" y="14" width="32" height="20" rx="4"/><path d="M16 22h4M26 22h4M20 28h8"/>',surf:'<path d="M24 6c8 10 8 26 0 36-8-10-8-26 0-36z"/><path d="M24 12v26"/>',homard:'<path d="M24 8c-6 6-8 16-4 24l4 8 4-8c4-8 2-18-4-24z"/><path d="M14 14c-6 0-8 6-4 10M34 14c6 0 8 6 4 10"/>'}[id];
  return '<svg viewBox="0 0 48 48" fill="none" stroke="'+c+'" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
}
function renderRewards(){
  $('#bal').textContent=state.points;
  $('#lvlName').textContent=levelFor(state.lifetime).nom;
  var ul=$('#offers');ul.innerHTML='';
  OFFERS.forEach(function(o){
    var can=state.points>=o.cout;
    var li=document.createElement('li');li.className='offer';
    li.innerHTML=offerIcon(o.id)+'<h3>'+esc(o.titre)+'</h3><span class="par">'+esc(o.par)+'</span><span class="cost">'+o.cout+' Caviar</span>'+
      '<span class="need">'+(can?'Vous avez assez de Caviar.':'Il vous manque '+(o.cout-state.points)+' Caviar.')+'</span>'+
      '<button type="button" class="btn'+(can?' primary':'')+'" '+(can?'':'disabled')+'>Échanger</button>';
    $('button',li).addEventListener('click',function(){redeem(o)});
    ul.appendChild(li);
  });
  renderLevelBar();
  var cl=$('#codes');cl.innerHTML='';
  if(!state.codes.length){cl.innerHTML='<li><span>Aucun code pour l’instant</span></li>'}
  state.codes.forEach(function(c){
    var li=document.createElement('li');
    li.innerHTML='<span><code>'+esc(c.code)+'</code><br>'+esc(c.titre)+'</span>'+
      (c.used?'<span class="mono">utilisé</span>':'<span style="display:flex;align-items:center;gap:8px"><span class="mono">valable</span><button type="button" class="btn small" data-fillcode="'+esc(c.code)+'">Tester</button></span>');
    cl.appendChild(li);
  });
}
$('#codes').addEventListener('click',function(e){
  var b=e.target.closest('[data-fillcode]');if(!b)return;
  var inp=$('#checkCode');inp.value=b.dataset.fillcode;inp.focus();
});
function redeem(o){
  if(state.points<o.cout)return;
  state.points-=o.cout;
  var code='KP-'+o.code+'-'+(1000+Math.floor(Math.random()*9000));
  state.codes.push({code:code,offre:o.id,titre:o.titre,used:false});
  saveState();renderAll();
  openModal('<h3 id="dlgTitle">Votre code est prêt</h3><p>'+esc(o.titre)+'. Offre valable chez : '+esc(o.par)+'. Présentez ce code en caisse : il ne marche qu’une fois.</p>'+
    '<div class="ticket" style="grid-template-columns:1fr;text-align:center"><span class="mono" style="font-size:2rem;font-weight:500">'+code+'</span></div>'+
    '<div class="row"><button class="btn primary" type="button" id="cCopy">Copier le code</button><button class="btn" type="button" id="cOk">Fermer</button></div><div class="result" id="cMsg" role="status"></div>');
  $('#cOk').addEventListener('click',closeModal);
  $('#cCopy').addEventListener('click',function(){
    var done=function(ok){$('#cMsg').textContent=ok?'Code copié.':'Copie impossible ici, recopiez le code à la main.'};
    try{navigator.clipboard.writeText(code).then(function(){done(true)},function(){done(false)})}catch(e){done(false)}
  });
}
$('#checkForm').addEventListener('submit',function(e){
  e.preventDefault();
  var v=$('#checkCode').value.trim().toUpperCase();var r=$('#checkResult');
  if(!v){r.className='result bad';r.textContent='Saisissez le code présenté par le client.';return}
  var c=state.codes.filter(function(x){return x.code===v})[0];
  if(!c){r.className='result bad';r.textContent='Code inconnu. Vérifiez la saisie.';return}
  if(c.used){r.className='result bad';r.textContent='Code déjà utilisé : refusez l’offre.';return}
  c.used=true;saveState();
  r.className='result good';r.textContent='Code valide : '+c.titre+'. Il est maintenant marqué comme utilisé.';
  renderRewards();
});
$('#resetDemo').addEventListener('click',function(){
  storageClear();
  var curRoute=state.route;
  state=freshState();state.route=curRoute;
  SESSIONS=clone(BASE_SESSIONS);
  REPS=clone(BASE_REPS);
  computeCommunes();
  repPos=null;clearPhotoPreview();
  var rs=$('#repSel');if(rs)rs.style.display='none';
  var rc=$('#repCoord');if(rc)rc.textContent='Touchez la carte pour placer le repère.';
  var rk=$('#repKnown');if(rk)rk.value='';
  if($('#checkCode'))$('#checkCode').value='';
  if($('#checkResult')){$('#checkResult').textContent='';$('#checkResult').className='result'}
  if($('#repResult')){$('#repResult').textContent='';$('#repResult').className='rfmsg'}
  if($('#rfMsg')){$('#rfMsg').textContent='';$('#rfMsg').className='rfmsg'}
  if(window.syncMapPins)window.syncMapPins();
  buildChips();
  renderAll();
  toast('Démonstration remise à zéro');
});

/* ---------- impact ---------- */
function renderImpact(){
  var max=COMMUNES[0].kg,sum=COMMUNES.reduce(function(a,c){return a+c.kg},0);
  $('#total').textContent=(sum/1000).toFixed(1).replace('.',',')+' t';
  var ul=$('#bars');ul.innerHTML='';
  COMMUNES.forEach(function(c,i){
    var li=document.createElement('li');
    li.innerHTML='<span>'+(i+1)+'. '+esc(c.n)+'</span><span class="track2"><i class="fill" style="width:'+(c.kg/max*100).toFixed(1)+'%"></i></span><span class="v">'+c.kg.toLocaleString('fr-FR')+' kg</span>';
    ul.appendChild(li);
  });
  var cur=levelFor(state.lifetime),ol=$('#levels');ol.innerHTML='';
  LEVELS.forEach(function(l){
    var li=document.createElement('li');if(l.nom===cur.nom)li.className='cur';
    li.innerHTML='<svg viewBox="0 0 240 260" style="--c:'+l.c+';--d:'+l.d+'" aria-hidden="true"><use href="#homard"/></svg><span class="nm">'+l.nom+(l.nom===cur.nom?' <span class="tag" style="font-size:.6875rem;color:var(--mer)">vous</span>':'')+'</span><span class="th">dès '+l.seuil+' Caviar</span>';
    ol.appendChild(li);
  });
  var idx=LEVELS.indexOf(cur),nx=LEVELS[idx+1];
  $('#lvlNote').textContent=nx?'Encore '+(nx.seuil-state.lifetime)+' Caviar gagnés en session pour devenir '+nx.nom+'. Le Caviar dépensé ne fait pas redescendre de niveau.':'Vous avez atteint le niveau maximal.';
}

/* ---------- field ---------- */
$('#alertGo').addEventListener('click',function(){state.filter='tous';state.sel='moulinblanc';state.q='brest-est';saveState();buildChips();renderMap();nav('sessions')});

function allAccounts(){return BASE_ACCOUNTS.concat(state.accounts||[])}
function renderAdminReports(){
  var ul=$('#adminRepList'),st=$('#adminStats');if(!ul||!st)return;
  var urgent=REPS.filter(function(r){return r.n>=3}).length;
  st.textContent=SESSIONS.length+' sessions actives · '+REPS.length+' spots signalés'+(urgent?' (dont '+urgent+' à 3+ signalements)':'')+' · '+allAccounts().length+' comptes enregistrés.';
  if(!REPS.length){ul.innerHTML='<li class="empty"><span>Aucun spot signalé.</span></li>';return}
  ul.innerHTML=REPS.slice().sort(function(a,b){return b.n-a.n}).map(function(r){
    return '<li><span><b>'+esc(r.nom)+'</b> ('+r.n+' signalement'+(r.n>1?'s':'')+')<br><span class="ssub">'+esc(r.kind)+(r.txt?' · '+esc(r.txt):'')+'</span></span>'+
      '<span class="refbtns"><button type="button" class="btn small" data-adminsess="'+esc(r.id)+'">Créer session</button><button type="button" class="btn small" data-admindel="'+esc(r.id)+'">Traité / Supprimer</button></span></li>';
  }).join('');
}
function renderAuth(){
  var btn=$('#authBtn');
  if(btn){
    btn.classList.remove('is-admin','is-user');
    if(state.user){
      btn.textContent=(isAdmin()?'Admin · ':'Participant · ')+state.user.name;
      btn.classList.add(isAdmin()?'is-admin':'is-user');
    }else{
      btn.textContent='Connexion';
    }
  }
  var gate=$('#refGate'),app=$('#refApp');
  if(gate)gate.hidden=isAdmin();
  if(app){
    app.hidden=!isAdmin();
    if(isAdmin()){renderAdminReports();if(window.renderRefDash)window.renderRefDash()}
  }
}
function openAuthModal(defaultHint){
  var mode='login';
  function draw(){
    var isLogin=mode==='login';
    openModal('<h3 id="dlgTitle">'+(isLogin?'Connexion':'Créer un compte participant')+'</h3>'+
      '<div class="auth-tabs" role="tablist">'+
        '<button type="button" class="chip" data-amode="login" aria-pressed="'+String(isLogin)+'">Se connecter</button>'+
        '<button type="button" class="chip" data-amode="signup" aria-pressed="'+String(!isLogin)+'">Créer un compte</button>'+
      '</div>'+
      (isLogin?'<p class="auth-hint">Comptes démo : <b>admin</b> / <b>admin</b> (Admin) · <b>lucas</b> / <b>lucas</b> (Participant)</p>':'')+
      '<form id="authForm" novalidate>'+
      '<div class="field"><label for="aId">Identifiant</label><input id="aId" autocomplete="username" maxlength="40" placeholder="'+(defaultHint==='admin'?'admin':'Ex. lucas')+'" value="'+(isLogin&&defaultHint==='admin'?'admin':'')+'" required></div>'+
      (!isLogin?'<div class="field"><label for="aName">Prénom</label><input id="aName" autocomplete="given-name" maxlength="40" placeholder="Ex. Maël" required></div>':'')+
      '<div class="field"><label for="aPass">Mot de passe</label><input id="aPass" type="password" autocomplete="'+(isLogin?'current-password':'new-password')+'" maxlength="40" required></div>'+
      '<div class="result" id="aErr" role="alert" style="color:#B9321F"></div>'+
      '<div class="row"><button class="btn primary" type="submit">'+(isLogin?'Se connecter':'Créer et se connecter')+'</button>'+
        (state.user?'<button class="btn" type="button" id="aLogout">Se déconnecter</button>':'')+
        '<button class="btn" type="button" id="aCancel">Fermer</button></div></form>');
    $$('[data-amode]',$('#dialog')).forEach(function(b){
      b.addEventListener('click',function(){mode=b.dataset.amode;draw()});
    });
    $('#aCancel').addEventListener('click',closeModal);
    var lo=$('#aLogout');
    if(lo)lo.addEventListener('click',function(){
      state.user=null;saveState();closeModal();renderAll();toast('Déconnecté');
    });
    $('#authForm').addEventListener('submit',function(e){
      e.preventDefault();
      var id=$('#aId').value.trim().toLowerCase(),pass=$('#aPass').value,err=$('#aErr');
      if(!id){err.textContent='Indiquez un identifiant.';$('#aId').focus();return}
      if(!pass){err.textContent='Indiquez un mot de passe.';$('#aPass').focus();return}
      if(isLogin){
        var acc=allAccounts().filter(function(a){return a.id.toLowerCase()===id&&a.pass===pass})[0];
        if(!acc){err.textContent='Identifiant ou mot de passe incorrect.';$('#aPass').focus();return}
        state.user={id:acc.id,role:acc.role,name:acc.name};
        if(!state.prenom)state.prenom=acc.name;
        saveState();closeModal();renderAll();
        toast('Connecté en tant que '+(acc.role==='admin'?'Admin':'Participant')+' ('+acc.name+')');
      }else{
        var nm=$('#aName').value.trim();
        if(!nm){err.textContent='Indiquez votre prénom.';$('#aName').focus();return}
        if(pass.length<4){err.textContent='Mot de passe : 4 caractères minimum.';$('#aPass').focus();return}
        if(allAccounts().some(function(a){return a.id.toLowerCase()===id})){err.textContent='Cet identifiant existe déjà.';$('#aId').focus();return}
        var nAcc={id:id,pass:pass,role:'user',name:nm};
        state.accounts.push(nAcc);
        state.user={id:nAcc.id,role:nAcc.role,name:nAcc.name};
        if(!state.prenom)state.prenom=nAcc.name;
        saveState();closeModal();renderAll();
        toast('Compte créé et connecté ('+nAcc.name+')');
      }
    });
  }
  draw();
}

/* ---------- orchestrate ---------- */
function renderAll(){
  renderAuth();renderMap();renderJourney();renderRewards();renderImpact();renderNext();
  renderAgenda();renderRef();renderRepPins();renderRepList();renderDemoFigures();
  if($('#heroPins'))heroPins();
}
/* ---------- espace référent : tableau de bord, inscriptions, bilan, administratif ---------- */
var REF_CHECKS=[
  {k:'autor',t:'Autorisation de la commune (occupation du site)'},
  {k:'assur',t:'Assurance de l’association à jour'},
  {k:'matos',t:'Gants, sacs et pinces prêts pour tous les inscrits'},
  {k:'tri',t:'Point de tri et de pesée prévu (bacs ou benne)'},
  {k:'secours',t:'Une trousse de premiers secours et un référent sécurité'},
  {k:'com',t:'Annonce diffusée (réseaux, club, école)'}
];
var DEMO_PRENOMS=['Maëlle','Yann','Gwenaëlle','Erwan','Soizic','Ronan','Anaïs','Tangi','Morgane','Pierrick','Nolwenn','Loïc','Clara','Hugo','Enora','Killian','Lina','Mathis','Azénor','Julien','Camille','Théo','Marion','Gaël','Inès','Alan','Louane','Paul','Ewen','Sarah'];
function refSessions(){return SESSIONS.slice()}
function refCount(s){return s.inscrits+(isRegistered(s.id)?1:0)}
function refNames(s){
  var n=refCount(s),h=0,i;for(i=0;i<s.id.length;i++)h=(h*31+s.id.charCodeAt(i))>>>0;
  var out=[];for(i=0;i<n;i++)out.push(DEMO_PRENOMS[(h+i*7)%DEMO_PRENOMS.length]+' '+String.fromCharCode(65+((h>>3)+i*5)%26)+'.');
  return out;
}
function refPresent(id){return (state.ref.presents[id]=state.ref.presents[id]||{})}
function refChecks(id){return (state.ref.checks[id]=state.ref.checks[id]||{})}
function selOptions(sel,keep){
  var cur=keep||sel.value;
  sel.innerHTML=SESSIONS.map(function(s){return '<option value="'+s.id+'">'+esc(s.nom)+' · '+s.jour+' '+s.date+'</option>'}).join('');
  if(cur&&sessById(cur))sel.value=cur;
}
function renderRefStats(){
  var st=$('#refStats');if(!st)return;
  var ins=0,pl=0,kg=0,bil=0;
  SESSIONS.forEach(function(s){ins+=refCount(s);pl+=s.places});
  Object.keys(state.ref.bilans).forEach(function(k){if(sessById(k)){kg+=state.ref.bilans[k].kg||0;bil++}});
  var tile=function(v,l){return '<div class="rs"><b>'+v+'</b><span>'+l+'</span></div>'};
  st.innerHTML=tile(SESSIONS.length,'événements publiés')+tile(ins+' / '+pl,'places réservées')+tile(REPS.length,'spots signalés')+tile(String(kg).replace('.',',')+' kg','ramassés (bilans saisis)');
  var todo=[];
  SESSIONS.forEach(function(s){
    var ch=refChecks(s.id),done=REF_CHECKS.filter(function(c){return ch[c.k]}).length;
    if(done<REF_CHECKS.length)todo.push('<li><span><b>'+esc(s.nom)+'</b> · '+s.jour+' '+s.date+'<br><span class="ssub">Préparation : '+done+'/'+REF_CHECKS.length+' points validés</span></span><span class="refbtns"><button type="button" class="btn small" data-rgo="admin" data-rsel="'+s.id+'">Compléter</button></span></li>');
    if(!state.ref.bilans[s.id]&&s.custom)todo.push('<li><span><b>'+esc(s.nom)+'</b><br><span class="ssub">Bilan à saisir après la session</span></span><span class="refbtns"><button type="button" class="btn small" data-rgo="inscr" data-rsel="'+s.id+'">Saisir le bilan</button></span></li>');
  });
  var big=REPS.filter(function(r){return r.n>=3});
  big.forEach(function(r){todo.push('<li><span><b>'+esc(r.nom)+'</b><br><span class="ssub">'+r.n+' signalements : une session est proposée</span></span><span class="refbtns"><button type="button" class="btn small" data-rgo="reports">Voir</button></span></li>')});
  $('#refTodo').innerHTML=todo.length?todo.join(''):'<li class="empty"><span>Rien à faire pour l’instant.</span></li>';
}
function renderInscr(){
  var sel=$('#inSel'),box=$('#inBody');if(!sel||!box)return;
  selOptions(sel);var s=sessById(sel.value);if(!s){box.innerHTML='';return}
  var n=refCount(s),pct=Math.min(100,Math.round(n/s.places*100)),names=refNames(s),pr=refPresent(s.id),b=state.ref.bilans[s.id]||null;
  var presents=names.filter(function(x,i){return pr[i]}).length;
  box.innerHTML='<div class="ref-two"><div><h3>'+n+' inscrits sur '+s.places+'</h3><div class="meter" aria-hidden="true"><i style="width:'+pct+'%"></i></div>'+
    '<p class="ssub">Liste d’exemple pour la démonstration. Cochez les personnes présentes le jour J.</p>'+
    '<ul class="reflist checklist">'+(names.length?names.map(function(x,i){return '<li><label><input type="checkbox" data-pres="'+i+'"'+(pr[i]?' checked':'')+'> '+esc(x)+'</label></li>'}).join(''):'<li class="empty"><span>Aucun inscrit pour l’instant.</span></li>')+'</ul>'+
    '<div class="refbtns wide"><button type="button" class="btn small" data-dl="emarg">Feuille d’émargement (.csv)</button></div></div>'+
    '<form class="refform" id="bilanForm" novalidate><h3>Bilan de la session</h3><p class="ssub">'+presents+' présent'+(presents>1?'s':'')+' sur '+n+' inscrits.</p>'+
    '<div class="two"><label>Déchets ramassés (kg)<input id="blKg" type="number" min="0" step="0.5" value="'+(b?b.kg:'')+'" required></label><label>Bénévoles présents<input id="blBen" type="number" min="0" value="'+(b?b.ben:presents)+'" required></label></div>'+
    '<label>Ce qu’on a trouvé (facultatif)<textarea id="blNote" rows="3" maxlength="300" placeholder="Ex. surtout des filets, du polystyrène et des bouteilles.">'+esc(b?b.note||'':'')+'</textarea></label>'+
    '<p class="rfmsg" id="blMsg" role="status" aria-live="polite"></p><button type="submit" class="btn primary">'+(b?'Mettre à jour le bilan':'Clôturer la session')+'</button></form></div>';
  $('#bilanForm').addEventListener('submit',function(e){
    e.preventDefault();var kg=parseFloat($('#blKg').value),bn=parseInt($('#blBen').value,10),m=$('#blMsg');
    if(!(kg>=0)||!(bn>=0)){m.textContent='Indiquez le poids ramassé et le nombre de bénévoles.';m.className='rfmsg err';return}
    state.ref.bilans[s.id]={kg:kg,ben:bn,note:$('#blNote').value.trim()};
    saveState();toast('Bilan enregistré');renderRefDash();
  });
}
function renderAdmin(){
  var sel=$('#adSel'),box=$('#adBody');if(!sel||!box)return;
  selOptions(sel);var s=sessById(sel.value);if(!s){box.innerHTML='';return}
  var ch=refChecks(s.id),done=REF_CHECKS.filter(function(c){return ch[c.k]}).length,pct=Math.round(done/REF_CHECKS.length*100);
  box.innerHTML='<div class="ref-two"><div><h3>Préparation : '+done+' sur '+REF_CHECKS.length+'</h3><div class="meter" aria-hidden="true"><i style="width:'+pct+'%"></i></div>'+
    '<ul class="reflist checklist">'+REF_CHECKS.map(function(c){return '<li><label><input type="checkbox" data-chk="'+c.k+'"'+(ch[c.k]?' checked':'')+'> '+esc(c.t)+'</label></li>'}).join('')+'</ul></div>'+
    '<div><h3>Documents prêts à l’emploi</h3><p class="ssub">Des modèles remplis avec les infos de l’événement. À relire avant envoi.</p><ul class="reflist">'+
    '<li><span><b>Demande d’autorisation à la commune</b></span><button type="button" class="btn small" data-dl="courrier">Télécharger</button></li>'+
    '<li><span><b>Feuille d’émargement</b></span><button type="button" class="btn small" data-dl="emarg">Télécharger</button></li>'+
    '<li><span><b>Charte du bénévole</b></span><button type="button" class="btn small" data-dl="charte">Télécharger</button></li>'+
    '<li><span><b>Texte d’annonce</b></span><button type="button" class="btn small" data-dl="annonce">Copier</button></li></ul></div></div>';
}
function refDoc(kind,s){
  var d=s.jour+' '+s.date,hd='Kenavo Plastik · '+s.nom+' ('+s.commune+') · '+d+' à '+s.heure+' · '+s.duree;
  if(kind==='emarg'){
    var names=refNames(s),pr=refPresent(s.id);
    return {name:'emargement-'+s.id+'.csv',mime:'text/csv;charset=utf-8',body:'﻿Nom;Présent;Signature\n'+names.map(function(x,i){return x+';'+(pr[i]?'oui':'')+';'}).join('\n')+'\n'};
  }
  if(kind==='courrier')return {name:'demande-autorisation-'+s.id+'.txt',mime:'text/plain;charset=utf-8',body:
'Objet : demande d’autorisation pour une session de ramassage de déchets\n\nMadame, Monsieur,\n\nNotre association souhaite organiser une session de ramassage de déchets, ouverte aux habitants, sur le site suivant : '+s.nom+', '+s.commune+'.\n\nDate : '+d+', à '+s.heure+' (durée prévue : '+s.duree+').\nParticipants attendus : jusqu’à '+s.places+' personnes.\nMatériel : gants, sacs et pinces fournis par nos soins. Les déchets seront triés puis déposés dans un point de collecte à convenir avec vos services.\n\nNous vous remercions de bien vouloir nous confirmer l’autorisation d’utiliser le site et, si possible, la mise à disposition d’un bac ou d’une benne.\n\nCordialement,\n[Nom du référent] · [Association] · [Téléphone]\n'};
  if(kind==='charte')return {name:'charte-benevole.txt',mime:'text/plain;charset=utf-8',body:
'Charte du bénévole · '+hd+'\n\n1. Je porte des gants et des chaussures fermées.\n2. Je ne touche pas aux seringues, aux produits chimiques ni aux objets suspects : je préviens le référent.\n3. Je reste sur le site indiqué et je surveille la marée.\n4. Je trie ce que je ramasse et je le dépose au point de tri.\n5. Je respecte la faune et la flore : je laisse les algues sur la laisse de mer.\n6. Je suis les consignes du référent.\n\nNom : ____________   Signature : ____________\n'};
  return {name:'annonce.txt',mime:'text/plain;charset=utf-8',body:'Rendez-vous le '+d+' à '+s.heure+' : '+s.nom+' ('+s.commune+'). Ramassage de déchets en rade de Brest, dans la bonne humeur. Gants et sacs fournis, +'+s.pts+' Caviar à la clé. Inscription sur Kenavo Plastik. Personne ne ramasse le plastique… mais Homard si !'};
}
function refDownload(kind,id){
  var s=sessById(id);if(!s)return;var d=refDoc(kind,s);
  if(kind==='annonce'){try{navigator.clipboard.writeText(d.body).then(function(){toast('Annonce copiée.')},function(){toast(d.body)})}catch(e){toast(d.body)}return}
  try{var url=URL.createObjectURL(new Blob([d.body],{type:d.mime})),a=document.createElement('a');a.href=url;a.download=d.name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url)},800);toast('Document téléchargé.')}catch(e){toast('Téléchargement impossible dans ce navigateur.')}
}
function renderRefDash(){renderRefStats();renderInscr();renderAdmin();renderRef()}
window.renderRefDash=renderRefDash;
function refTab(name,focus){
  $$('[data-rtab]').forEach(function(b){var on=b.dataset.rtab===name;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;if(on&&focus)b.focus()});
  $$('.ref-panel').forEach(function(p){p.hidden=p.id!=='rp-'+name});
}
window.refEditEnd=function(){
  window.refEditId=null;var f=$('#refForm');f.reset();$('#rfHeure').value='10:00';$('#rfPlaces').value='30';$('#rfDesc').value='';
  $('#rfTitle').textContent='Nouvel événement';$('#rfSubmit').textContent='Publier sur la carte';$('#rfCancel').hidden=true;
};
function refEdit(id,dup){
  var s=sessById(id);if(!s)return;
  refTab('events');
  $('#rfNom').value=dup?s.nom+' (copie)':s.nom;$('#rfQ').value=s.q;$('#rfHeure').value=s.heure;$('#rfPlaces').value=s.places;$('#rfType').value=s.type;$('#rfDesc').value=s.desc||'';
  $('#rfDate').value=s.iso||'';
  if(dup){window.refEditId=null;$('#rfTitle').textContent='Dupliquer un événement';$('#rfSubmit').textContent='Publier sur la carte';$('#rfCancel').hidden=true;refMsg('Choisissez la nouvelle date puis publiez.',true)}
  else{window.refEditId=id;$('#rfTitle').textContent='Modifier l’événement';$('#rfSubmit').textContent='Enregistrer les modifications';$('#rfCancel').hidden=false;refMsg('',true)}
  $('#rfNom').focus();
}
function initRefDash(){
  var app=$('#refApp');if(!app)return;
  app.addEventListener('click',function(e){
    var t=e.target.closest('[data-rtab]');if(t){refTab(t.dataset.rtab);return}
    var g=e.target.closest('[data-rgo]');
    if(g){refTab(g.dataset.rgo);if(g.dataset.rsel){var sel=g.dataset.rgo==='admin'?$('#adSel'):$('#inSel');sel.value=g.dataset.rsel;g.dataset.rgo==='admin'?renderAdmin():renderInscr()}return}
    var ed=e.target.closest('[data-refedit]');if(ed){refEdit(ed.dataset.refedit,false);return}
    var du=e.target.closest('[data-refdup]');if(du){refEdit(du.dataset.refdup,true);return}
    var dl=e.target.closest('[data-dl]');
    if(dl){var inAdm=dl.closest('#rp-admin');refDownload(dl.dataset.dl,(inAdm?$('#adSel'):$('#inSel')).value)}
  });
  app.addEventListener('keydown',function(e){
    var t=e.target.closest&&e.target.closest('[data-rtab]');if(!t||(e.key!=='ArrowRight'&&e.key!=='ArrowLeft'))return;
    var tabs=$$('[data-rtab]'),i=tabs.indexOf(t),n=tabs[(i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length];e.preventDefault();refTab(n.dataset.rtab,true);
  });
  app.addEventListener('change',function(e){
    var c=e.target;
    if(c.id==='inSel'){renderInscr();return}
    if(c.id==='adSel'){renderAdmin();return}
    if(c.dataset&&c.dataset.chk!==undefined){refChecks($('#adSel').value)[c.dataset.chk]=c.checked;saveState();renderAdmin();renderRefStats();return}
    if(c.dataset&&c.dataset.pres!==undefined){refPresent($('#inSel').value)[c.dataset.pres]=c.checked;saveState();renderInscr();renderRefStats()}
  });
  $('#rfCancel').addEventListener('click',function(){window.refEditEnd();refMsg('',true)});
  window.refEditId=null;
}
function start(){
  loadState();
  buildMap();buildChips();buildHero();initHero2();initCounters();initNavGroups();initReferent();initRefDash();initReport();
  renderAll();
  var ab=$('#authBtn');if(ab)ab.addEventListener('click',function(){openAuthModal()});
  var rl=$('#refLoginAdmin');if(rl)rl.addEventListener('click',function(){openAuthModal('admin')});
  var ar=$('#adminRepList');
  if(ar)ar.addEventListener('click',function(e){
    var del=e.target.closest('[data-admindel]');
    if(del){
      var id=del.dataset.admindel;
      REPS=REPS.filter(function(r){return r.id!==id});
      saveState();renderAll();toast('Signalement marqué comme traité');
      return;
    }
    var cs=e.target.closest('[data-adminsess]');
    if(cs){
      var r=REPS.filter(function(x){return x.id===cs.dataset.adminsess})[0];if(!r)return;
      $('#rfNom').value=r.nom;$('#rfQ').value=guessSector(r.lat,r.lng);
      $('#refForm').dataset.lat=String(r.lat);$('#refForm').dataset.lng=String(r.lng);
      refMsg('Spot pré-rempli : choisissez la date et publiez.',true);
      $('#rfDate').focus();
    }
  });
  $$('.nextband').forEach(function(nb){
    var nx=NEXT[nb.dataset.next];if(!nx)return;
    $('.wrap',nb).innerHTML='<button type="button" class="next" data-route="'+nx.to+'"><span><small>'+nx.k+'</small><b>'+nx.t+'</b><span class="d">'+nx.d+'</span></span><i aria-hidden="true">→</i></button>';
  });
  window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);
  document.addEventListener('click',function(e){
    var sk=e.target.closest&&e.target.closest('[data-skip]');
    if(sk){e.preventDefault();var mn=$('main');mn.setAttribute('tabindex','-1');mn.focus();return}
    var cp=e.target.closest&&e.target.closest('[data-copy]');
    if(cp){e.preventDefault();copySession(cp.dataset.copy);return}
    var ag=e.target.closest&&e.target.closest('[data-agenda]');
    if(ag){e.preventDefault();var ss=sessById(ag.dataset.agenda);if(ss){state.q=ss.q;state.sel=ss.id;saveState();renderMap();nav('sessions')}return}
    var a=e.target.closest&&e.target.closest('[data-route],[data-go]');if(!a)return;
    e.preventDefault();
    if(a.dataset.route)nav(a.dataset.route);else go(a.dataset.go);
  });
  $('#burger').addEventListener('click',function(){var n=$('#nav');var o=!n.classList.contains('open');n.classList.toggle('open',o);this.setAttribute('aria-expanded',String(o))});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&$('#nav').classList.contains('open')){closeMenu();$('#burger').focus()}});
  window.addEventListener('popstate',function(){show(readHash(),false)});
  window.addEventListener('hashchange',function(){if(readHash()!==state.route)show(readHash(),false)});
  window.addEventListener('pagehide',saveState);
  show(readHash(),false);
}
start();
})();
