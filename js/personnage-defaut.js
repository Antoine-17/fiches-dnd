/* Personnage par défaut et migrations de format */
"use strict";
/* ================= PERSONNAGE PAR DÉFAUT ================= */
const LUNE='Cercle de la Lune';
const DEFAULT = toFtState({
  v:8,
  name:'Antwan', species:'Grung Rouge', cls:'Druide', subclass:'Cercle de la Lune', background:'Ermite',
  alignment:'Chaotique Neutre', size:'85 cm', level:3, xp:0, speed:'7,5 m, escalade 7,5 m', initMisc:0, inspiration:false,
  stats:{FOR:12,DEX:15,CON:15,INT:10,SAG:15,CHA:8},
  saves:{FOR:false,DEX:false,CON:false,INT:true,SAG:true,CHA:false},
  skills:[
    {name:'Acrobaties',stat:'DEX'},{name:'Arcanes',stat:'INT',wis:true},{name:'Athlétisme',stat:'FOR'},
    {name:'Discrétion',stat:'DEX'},{name:'Dressage',stat:'SAG',prof:true},{name:'Escamotage',stat:'DEX'},
    {name:'Histoire',stat:'INT'},{name:'Intimidation',stat:'CHA'},{name:'Intuition',stat:'SAG'},
    {name:'Investigation',stat:'INT'},{name:'Médecine',stat:'SAG',prof:true},{name:'Nature',stat:'INT',wis:true},
    {name:'Perception',stat:'SAG',prof:true},{name:'Persuasion',stat:'CHA'},{name:'Religion',stat:'INT',prof:true},
    {name:'Représentation',stat:'CHA'},{name:'Survie',stat:'SAG'},{name:'Tromperie',stat:'CHA'}
  ],
  hp:{gains:[8,5,5],current:24,temp:0,misc:0}, hdSpent:0, death:{s:0,f:0},
  armor:{name:'Armure de cuir',base:11,dex:true,maxDex:'',shieldOn:true,shield:2,misc:0},
  profs:{armor:'Armures légères, boucliers',weapons:'Armes courantes',tools:'Matériel d\'herboriste',languages:'Commun, Langue des signes commune, Grung, Sylvestre, Druidique'},
  slotsUsed:{}, wsUsed:0, conc:'', shape:'', regainUsed:false, moonStepUsed:0,
  bath:false, exhaustion:0, conditions:[], foes:[], wp:{avail:true,active:false},
  combat:{on:false,round:0,effects:[]}, turn:{a:false,b:false,r:false}, lastDC:10, res:{},
  kit:{uses:10,max:10,die:8}, berries:{n:0,exp:0}, familiar:{active:false,via:'',form:'',ref:'',nick:'',hpCur:0,notes:''}, log:[], lvlHist:[],
  choices:{order:'Mage',fury:''},
  attacks:[
    {name:'Bâton + crosse des druides',kind:'weapon',stat:'SAG',die:'1d8',scale:'shillelagh',prof:true,type:'Contondant ou force (magique)',notes:'Botte : Renversement'},
    {name:'Bâton de combat',kind:'weapon',stat:'FOR',die:'1d6',scale:'none',prof:true,type:'Contondant',notes:'Polyvalente (1d8) · Botte : Renversement'},
    {name:'Serpe',kind:'weapon',stat:'FOR',die:'1d4',scale:'none',prof:true,type:'Tranchant',notes:'Légère · Botte : Entaille'},
    {name:'Poussière d\'étoile',kind:'spell',stat:'SAG',die:'1d8',scale:'cantrip',prof:true,type:'Radiant · 18 m',notes:'Cible illuminée, ne peut pas être invisible'},
    {name:'Bouffée de poison',kind:'spell',stat:'SAG',die:'1d12',scale:'cantrip',prof:true,type:'Poison · 9 m',notes:'Attaque de sort à distance'}
  ],
  spells:[
    {name:"poussière d'étoile",always:true,src:LUNE},
    {name:'élémentalisme',src:'Mage'},
    {name:'crosse des druides'},
    {name:'bouffée de poison'},
    {name:'communication avec les animaux',always:true,src:'Druidique'},
    {name:'appel de familier',en:'Find Familiar',lvl:1,cast:'1 heure',range:'3 m',dur:'Instantané',c:false,r:true,m:true,always:true,prep:true,src:'Compagnon sauvage',eff:'Via Compagnon sauvage : 1 emplacement OU 1 Forme sauvage, sans composante matérielle. Le familier est une Fée et disparaît au repos long.'},
    {name:'soins',always:true,src:LUNE},
    {name:"création ou destruction d'eau"},
    {name:'mot de guérison'},
    {name:'enchevêtrement'},
    {name:'baies nourricières'},
    {name:'rayon de lune',always:true,src:LUNE},
    {name:"peau d'écorce"},
    {name:"localisation d'animaux ou de plantes"}
  ].map(s=>s.lvl!=null?s:catSpell(s.name,{always:!!s.always,src:s.src||''})),
  forms:[{ref:'Grenouille géante',notes:''},{ref:'Élan',notes:''},{ref:'Panthère',notes:''},{ref:'Serpent constricteur',notes:''}],
  traits:[
    ...GRUNG_TRAITS,
    {title:'Don : Guérisseur (Healer) 💊',desc:'Médecin de guerre : avec une trousse de soins, action Utiliser → dépense 1 utilisation ; une créature à 1,50 m peut dépenser un de ses dés de vie, tu le lances et elle regagne résultat + ton bonus de maîtrise PV.\nRelances de soins : quand tu lances un dé pour rendre des PV (sort ou ce don), tu peux relancer les 1.\n(Le matériel d\'herboriste permet de fabriquer des trousses de soins.)'},
    {title:'Découverte (Ermite)',desc:'Tu as découvert une vérité secrète pendant ton isolement — à définir avec ton MJ.'}
  ],
  equipment:[
    {name:'Armure de cuir (portée)',qty:1},{name:'Bouclier (équipé)',qty:1},{name:'Bâton de combat',qty:2},
    {name:'Serpe',qty:1},{name:'Branche de gui — focaliseur druidique ✨',qty:1},{name:'Paquetage d\'explorateur',qty:1},
    {name:'Matériel d\'herboriste',qty:2},{name:'Sac de couchage',qty:1},{name:'Livre (philosophie)',qty:1},
    {name:'Lampe',qty:1},{name:'Flasque d\'huile',qty:3},{name:'Vêtements de voyage',qty:1},
    {name:'Fiole de liquide nécrotique (origine inconnue) 🧪',qty:1},{name:'Trousse de soins (10 utilisations) 💊',qty:1},PIPE
  ],
  coins:{pc:0,pa:0,pe:0,po:25,pp:0},
  attune:['','',''],
  personality:{
    trait:'Solitaire et autosuffisant — préfère les animaux aux gens.',
    ideal:'Fusionner avec la nature pour atteindre une puissance absolue.',
    bond:'Sa tribu qu\'il a quittée mais dont il porte encore les couleurs.',
    flaw:'Arrogant — convaincu qu\'il est supérieur à la plupart des êtres.',
    backstory:'Ancien guerrier d\'élite de sa tribu Grung Rouge, Antwan a tout abandonné pour s\'isoler dans les profondeurs de la jungle. Cherchant à fusionner avec l\'énergie brute de la nature, il a développé une connexion mystique avec les bêtes sauvages. Arrogant, solitaire, mais redoutable — ses anciens frères d\'armes le considèrent comme un excentrique. Personne ne remet en question sa puissance.',
    appearance:'Grung rouge trapu à la peau écarlate mouchetée d\'orange, gorge et ventre jaune-orangé. Yeux violets en amande à pupille fendue, crêtes pointues sur le crâne. Fume une longue pipe d\'où s\'échappe une fumée violette magique.\nTenue : tunique et pagne verts à carreaux bordés d\'or, épaulières bouffantes vertes, plastron d\'écailles brunes, pantalons bouffants blancs, ceinture à anneaux dorés et broche à gemme violette.\nBâton tressé surmonté d\'un croissant de lune où tourbillonne la même fumée violette, orné de cordons verts et de grelots dorés.'
  },
  notes:[],
  asiLog:[],
  prev:null
});

DEFAULT.equipment.forEach(e=>{ if(!e.cat) e.cat=autoCat(e.name); if(e.eq===undefined) e.eq=/\((portée|équipé)\)/i.test(e.name)||/^bâton de combat$/i.test(e.name); e.name=e.name.replace(/\s*\((portée|équipé)\)/i,''); });
DEFAULT.spells.forEach(x=>{ if(['enchevêtrement','mot de guérison','soins','rayon de lune','peau d\'écorce','poussière d\'étoile'].includes(x.name)) x.fav=true; });
/* Migration des fiches v1 (noms anglais, pieds) vers v2 (VF 2024, mètres) */
const EN2FR = {'Starry Wisp':"poussière d'étoile",'Elementalism':'élémentalisme','Shillelagh':'crosse des druides','Poison Spray':'bouffée de poison','Speak with Animals':'communication avec les animaux','Find Familiar':'appel de familier','Cure Wounds':'soins','Create or Destroy Water':"création ou destruction d'eau",'Healing Word':'mot de guérison','Entangle':'enchevêtrement','Goodberry':'baies nourricières','Moonbeam':'rayon de lune','Barkskin':"peau d'écorce",'Locate Animals or Plants':"localisation d'animaux ou de plantes",'Conjure Animals':"invocation d'animaux",'Fount of Moonlight':'fontaine de lune','Mass Cure Wounds':'soins de groupe'};
function migrateV1(o){
  if(o.choices&&o.choices.order==='Magicien') o.choices.order='Mage';
  o.speed=ft2m(o.speed);
  (o.spells||[]).forEach((s,i)=>{
    const fr=EN2FR[s.name];
    if(fr){ const c=catSpell(fr,{always:!!s.always,prep:s.prep!==false,src:s.src==='Magicien'?'Mage':(s.src||'')});
      if(c) o.spells[i]=c; else { s.en=s.name; s.name=fr; s.range=ft2m(s.range); } }
    else { s.range=ft2m(s.range); s.eff=ft2m(s.eff); }
    if(o.spells[i].src==='Cercle de la Lune') o.spells[i].always=true;
  });
  const AT={'Bâton + Shillelagh':'Bâton + crosse des druides','Bâton':'Bâton de combat','Faucille':'Serpe','Starry Wisp':"Poussière d'étoile",'Poison Spray':'Bouffée de poison'};
  (o.attacks||[]).forEach(a=>{ if(AT[a.name]) a.name=AT[a.name]; a.type=ft2m(a.type); a.notes=ft2m(a.notes).replace(' (Topple)','').replace(' (Nick)','').replace('Topple','Renversement').replace('Nick','Entaille'); });
  (o.forms||[]).forEach((f,i)=>{ if(!f.ref && BEAST(f.name)) o.forms[i]={ref:f.name,notes:''}; });
  (o.traits||[]).forEach(t=>{ t.desc=ft2m(t.desc).replace('Entangle','enchevêtrement').replace('Create or Destroy Water','création ou destruction d\'eau'); });
  o.v=2; return o;
}
function migrateV3(o){
  (o.traits||[]).forEach(t=>{ if(/^Évasion agile/.test(t.title||'')){ t.title='Évasion agile (Nimble Escape)'; t.desc='Tu peux te Désengager ou te Cacher en action bonus. (Validé par le MJ.)'; } });
  if(!(o.equipment||[]).some(e=>/trousse/i.test(e.name||''))) (o.equipment=o.equipment||[]).push({name:'Trousse de soins (10 utilisations) 💊',qty:1});
  o.v=4; return o;
}
function migrateV2(o){
  const kept=(o.traits||[]).filter(t=>!GRUNG_OLD.test(t.title||''));
  o.traits=[...clone(GRUNG_TRAITS),...kept];
  if(!o.speed||/^9 m$/.test(o.speed.trim())) o.speed='7,5 m, escalade 7,5 m';
  o.v=3; return o;
}
