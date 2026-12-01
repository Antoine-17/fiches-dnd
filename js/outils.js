/* Petits utilitaires */
"use strict";
/* ================= OUTILS ================= */
const esc = v => String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function getP(p){ return p.split('.').reduce((o,k)=>o==null?undefined:o[k],S); }
function setP(p,v){ const ks=p.split('.'); let o=S; for(let i=0;i<ks.length-1;i++){ if(o[ks[i]]==null) o[ks[i]]={}; o=o[ks[i]]; } o[ks[ks.length-1]]=v; }
const I = (p,o={}) => o.area
  ? `<textarea data-bind="${p}" rows="${o.rows||3}" placeholder="${esc(o.ph||'')}">${esc(getP(p))}</textarea>`
  : `<input data-bind="${p}" ${o.num?'type="number" data-type="num"':'type="text"'} value="${esc(getP(p))}" class="${o.cls||''}" placeholder="${esc(o.ph||'')}" ${o.style?`style="${o.style}"`:''}>`;
const F = (p,o={}) => editing ? I(p,o) : (o.area?`<span class="txt">${esc(getP(p))}</span>`:esc(getP(p)));
const CB = p => `<input type="checkbox" data-bind="${p}" data-type="bool" ${getP(p)?'checked':''}>`;
const SEL = (p,opts) => `<select data-bind="${p}">${opts.map(([v,l])=>`<option value="${esc(v)}" ${String(getP(p))===String(v)?'selected':''}>${esc(l)}</option>`).join('')}</select>`;
const STAT_OPTS = SK.map(k=>[k,k]);
const r = n => 1+Math.floor(Math.random()*n);
function toast(msg){ const t=document.getElementById('toast'); t.textContent=m2ft(msg); t.classList.add('show'); clearTimeout(toast._t); toast._t=setTimeout(()=>t.classList.remove('show'),3200); }
const isTyping = () => { const a=document.activeElement; return a && (a.dataset && (a.dataset.bind||a.dataset.mbind)) && /INPUT|TEXTAREA/.test(a.tagName) && a.type!=='checkbox'; };

