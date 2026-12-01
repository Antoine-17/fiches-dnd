/* Règles propres au Druide */
"use strict";
/* ================= RÈGLES D&D 2024 — DRUIDE ================= */
const SK = ['FOR','DEX','CON','INT','SAG','CHA'];
const SL = {FOR:'Force',DEX:'Dextérité',CON:'Constitution',INT:'Intelligence',SAG:'Sagesse',CHA:'Charisme'};
const SLOTS = [null,[2],[3],[4,2],[4,3],[4,3,2],[4,3,3],[4,3,3,1],[4,3,3,2],[4,3,3,3,1],[4,3,3,3,2],[4,3,3,3,2,1],[4,3,3,3,2,1],[4,3,3,3,2,1,1],[4,3,3,3,2,1,1],[4,3,3,3,2,1,1,1],[4,3,3,3,2,1,1,1],[4,3,3,3,2,1,1,1,1],[4,3,3,3,3,1,1,1,1],[4,3,3,3,3,2,1,1,1],[4,3,3,3,3,2,2,1,1]];
const PREP = [0,4,5,6,7,9,10,11,12,14,15,16,16,17,17,18,18,19,20,21,22];
const ASI_LV = [4,8,12,16];
const FEATURES = [
  {lv:1,n:'Sorts',d:'Sorts de Druide basés sur la Sagesse. Focaliseur druidique. Au repos long, tu peux changer ta liste de sorts préparés. À chaque niveau, tu peux remplacer un sort mineur.'},
  {lv:1,n:'Druidique',d:'Langue secrète des druides. Communication avec les animaux est toujours préparé. Messages cachés repérables par un test d\'INT (Investigation) DD 15.'},
  {lv:1,n:'Ordre primitif',d:()=>S.choices.order==='Gardien'?'Gardien : maîtrise des armes de guerre et formation aux armures intermédiaires.':'Mage : 1 sort mineur de Druide supplémentaire. Bonus égal à ton mod. de SAG (minimum +1) aux tests d\'INT (Arcanes ou Nature).'},
  {lv:2,n:'Compagnon sauvage',d:'Action Magie : dépense un emplacement OU une utilisation de Forme sauvage pour lancer appel de familier sans composantes matérielles. Le familier est une Fée et disparaît au repos long.'},
  {lv:2,n:'Forme sauvage',d:()=>`Action bonus. ${wsMax()} utilisations (1 récupérée au repos court, toutes au repos long). Durée : ${Math.max(1,Math.floor(S.level/2))} h ; fin si tu réutilises l'aptitude, es Neutralisé ou meurs ; action bonus pour en sortir. ${formsMax()} formes connues (1 échangeable par repos long), FP max ${crMax()}${S.level>=8?', vol autorisé':', pas de vitesse de vol'}.\nTu gardes : type de créature, PV, dés de vie, INT/SAG/CHA, aptitudes de classe, langues, dons, maîtrises de compétence et de JS (le meilleur bonus s'applique). Pas d'incantation (sauf exceptions), mais ta Concentration continue.`},
  {lv:3,n:'Cercle de la Lune — Formes du cercle',d:()=>`CA = 13 + mod. SAG (${13+m('SAG')}) si c'est mieux que la CA de la Bête. FP max = niveau ÷ 3 (${crMax()}). PV temporaires = 3 × niveau de Druide (${3*S.level}).`},
  {lv:3,n:'Sorts du Cercle de la Lune',d:'Toujours préparés et lançables sous Forme sauvage. Niv 3 : poussière d\'étoile, rayon de lune, soins · Niv 5 : invocation d\'animaux · Niv 7 : fontaine de lune · Niv 9 : soins de groupe.'},
  {lv:4,n:'Amélioration de caractéristique',d:'Don Amélioration de caractéristique ou autre don (aussi aux niveaux 8, 12 et 16).'},
  {lv:5,n:'Regain sauvage',d:'1x par tour, s\'il ne te reste aucune Forme sauvage, tu peux dépenser un emplacement pour en récupérer une. Tu peux aussi dépenser une Forme sauvage pour gagner un emplacement du 1er niveau (1x par repos long).'},
  {lv:6,n:'Formes du cercle améliorées',d:'Sous Forme sauvage — Radiance lunaire : tes attaques peuvent infliger des dégâts radiants. Robustesse accrue : +mod. SAG à tes JS de Constitution.'},
  {lv:7,n:'Fureur élémentaire',d:()=>S.choices.fury==='primal'?'Attaques primitives : 1x par tour, quand tu touches avec une arme ou une attaque de Bête, +1d8 feu, foudre, froid ou tonnerre.':S.choices.fury==='potent'?'Incantation puissante : ajoute ton mod. de SAG aux dégâts de tes sorts mineurs de Druide.':'Au choix : Attaques primitives ou Incantation puissante.'},
  {lv:10,n:'Foulée sélène',d:()=>`Action bonus : téléportation de 9 m vers un espace visible, avantage à ta prochaine attaque ce tour. ${Math.max(1,m('SAG'))} utilisation(s) par repos long ; un emplacement niv 2+ en rend une.`},
  {lv:14,n:'Forme lunaire',d:'Radiance lunaire améliorée : 1x par tour, +2d10 radiants sur une attaque de Forme sauvage. Partage sélène : Foulée sélène emmène aussi une créature consentante à 3 m.'},
  {lv:15,n:'Fureur élémentaire améliorée',d:()=>S.choices.fury==='primal'?'Attaques primitives : 2d8.':'Incantation puissante : portée de tes sorts mineurs (3 m ou plus) +90 m.'},
  {lv:18,n:'Incantation animale',d:'Tu peux lancer tes sorts sous Forme sauvage, sauf ceux dont la composante matérielle a un coût ou est détruite.'},
  {lv:19,n:'Faveur épique',d:'Un don de Faveur épique ou un autre don (Faveur de déplacement dimensionnel recommandé).'},
  {lv:20,n:'Archidruide',d:'Forme sauvage immarcescible : à l\'Initiative, regagne 1 Forme sauvage si tu n\'en as plus. Mage de dame Nature : convertis des Formes sauvages en un emplacement (2 niveaux par utilisation, 1x par repos long). Longévité.'},
];
const MOON_SPELLS = {3:["poussière d'étoile",'rayon de lune','soins'],5:["invocation d'animaux"],7:['fontaine de lune'],9:['soins de groupe']};
const catSpell = (name, extra={}) => { const c=CATALOG.find(x=>x.name===name); return c?Object.assign({name:c.name,en:c.en,lvl:c.lvl,cast:c.cast,range:c.range,dur:c.dur,c:c.c,r:c.r,m:c.m,always:false,prep:true,src:'',eff:c.eff},extra):null; };
const BEAST = name => BEASTS.find(b=>b.n===name);
const crNum = c => { if(c==null) return 0; const s=String(c); if(s.includes('/')){ const [a,b]=s.split('/'); return a/b; } return +s||0; };
const ft2m = s => String(s==null?'':s).replace(/(\d+)\s*(?:ft|pieds)\b/g,(_,n)=>((+n)/5*1.5).toLocaleString('fr-FR')+' m').replace(/(\d+)\s*miles\b/g,(_,n)=>((+n)*1.6).toLocaleString('fr-FR')+' km');

const GRUNG_TRAITS = [
    {title:'Peau toxique 🐸 — caste Rouge',desc:'Une créature qui t\'empoigne ou touche ta peau nue : JS CON DD 12 ou Empoisonnée pendant 1 minute + effet de caste. Elle refait le JS à la fin de chacun de ses tours une fois le contact rompu. En cas de réussite, immunisée pendant 24 h.\n\nEFFET ROUGE — FAIM DÉVORANTE 🍖 : tant qu\'elle a conscience d\'une nourriture proche, la créature empoisonnée a un désavantage aux tests de Force et se déplace à demi-vitesse, sauf pour aller vers la nourriture.\n\nPOISON D\'ARME : par une action, enduis une arme de corps à corps ou jusqu\'à 3 munitions. Créature touchée : JS CON DD 12 ou 1d4 dégâts de poison. Sèche après 1 minute. Réutilisable après un repos long ET 10 minutes d\'immersion dans l\'eau.\n\n→ Combo enchevêtrement : ennemi entravé ET affaibli en Force.'},
    {title:'Amphibie',desc:'Tu peux respirer à l\'air libre et sous l\'eau.'},
    {title:'Résistance au poison',desc:'Avantage aux jets de sauvegarde contre le poison.'},
    {title:'Saut sans élan (Standing Leap)',desc:'Saut en longueur 7,5 m, en hauteur 4,5 m, avec ou sans élan.'},
    {title:'Grimpeur',desc:'Vitesse d\'escalade 7,5 m. Aucune pénalité pour escalader des surfaces glissantes.'},
    {title:'Dépendance à l\'eau',desc:'Immersion dans l\'eau au moins 10 minutes par jour, sinon 1 niveau d\'épuisement à la fin de la journée. Cet épuisement ne se récupère que par magie ou par 10 minutes d\'immersion. Solution : création ou destruction d\'eau chaque matin.'},
    {title:'Évasion agile (Nimble Escape)',desc:'Tu peux te Désengager ou te Cacher en action bonus. (Validé par le MJ.)'}
];
const GRUNG_OLD = /^(Peau toxique|Amphibie|Résistance au poison|Saut sans élan|Grimpeur|Dépendance à l|Évasion agile)/;
const INV_CATS=[['armes','⚔️ Armes'],['armure','🛡️ Armure'],['outils','🌿 Outils & focaliseur'],['conso','🧪 Consommables'],['aventure','🎒 Équipement d\'aventure'],['perso','🪶 Objets personnels'],['tresor','💎 Trésors'],['quete','❓ Quête & mystères']];
function autoCat(n){ n=String(n||'').toLowerCase();
  if(/inconnu|mystère|myster|quête|lettre|carte|clé|cle /.test(n)) return 'quete';
  if(/focaliseur|gui|matériel d|outil|kit|instrument/.test(n)) return 'outils';
  if(/armure|bouclier|plastron|casque/.test(n)) return 'armure';
  if(/bâton|baton|serpe|dague|épée|arc\b|flèche|hache|lance|fronde|javeline|massue|gourdin|cimeterre|faucille/.test(n)) return 'armes';
  if(/potion|huile|baie|ration|trousse|torche|fiole|antidote|parchemin|munition/.test(n)) return 'conso';
  if(/pipe|tabac|amulette|souvenir|bijou personnel|carnet/.test(n)) return 'perso';
  if(/gemme|\bor\b|perle|joyau|statuette|lingot|diamant|rubis/.test(n)) return 'tresor';
  return 'aventure'; }
const PIPE={name:'Pipe sculptée (fumée violette)',qty:1,cat:'perso'};
