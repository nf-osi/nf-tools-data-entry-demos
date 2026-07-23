/* NF Data-Entry Demos — shared runtime.
   Depends on data.js (window.NF_DATA). Exposes window.NF with DOM + UI helpers so every
   demo reuses the same entity-linker, chip input, record-graph, completeness meter and
   "rows that will be written" preview. No build step, no framework. */
(function(){
/* Car data model — the sole dataset (data.cars.js → window.NF_DATA_CARS).
   The runtime is car-native: display names come from D.tables / D.detailTables,
   the per-category field schema from D.schema, child grids from D.childSchema. */
/* Two flavors share this runtime. A page loads exactly one dataset:
   cars demos load data.cars.js (window.NF_DATA_CARS); NF demos load data.js (window.NF_DATA).
   Car pages get car labels/schema from the dataset; NF pages fall back to the NF built-ins below. */
const D = window.NF_DATA_CARS || window.NF_DATA || {};
const NF = window.NF = { data: D, vocab: D.vocab || {} };
NF.isCars = !!window.NF_DATA_CARS;
NF.flavor = NF.isCars ? 'cars' : 'nf';

/* ---------- tiny DOM builder ---------- */
function h(tag, attrs, ...kids){
  const e = document.createElement(tag);
  if(attrs && (attrs.nodeType || typeof attrs!=='object' || Array.isArray(attrs))){ kids.unshift(attrs); attrs=null; }
  if(attrs) for(const k in attrs){
    const v = attrs[k];
    if(v==null||v===false) continue;
    if(k==='class') e.className=v;
    else if(k==='style') e.style.cssText=v;
    else if(k==='html') e.innerHTML=v;
    else if(k==='dataset') Object.assign(e.dataset,v);
    else if(k.slice(0,2)==='on' && typeof v==='function') e.addEventListener(k.slice(2).toLowerCase(),v);
    else e.setAttribute(k,v);
  }
  const add=(c)=>{ if(c==null||c===false) return;
    if(Array.isArray(c)) c.forEach(add);
    else e.appendChild(c.nodeType?c:document.createTextNode(String(c))); };
  kids.forEach(add);
  return e;
}
NF.h=h;
NF.esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
NF.$=(s,r=document)=>r.querySelector(s);
NF.$$=(s,r=document)=>[...r.querySelectorAll(s)];

/* ---------- top bar + feedback footer (consistent across demos) ---------- */
const CONCEPTS = {
  A1:['Guided Wizard','One step per screen, type-first, graph fills in live.'],
  A2:['Smart Long-Form','One page; conditional sections + inline repeaters.'],
  A3:['AI Draft & Approve','Paste a source; AI drafts the graph, you approve rows.'],
  A4:['Node-Graph Canvas','Drag & wire the relational graph directly.'],
  A5:['Record Inspector','Expandable cards for correcting an existing vehicle.'],
  B1:['Denormalized Grid','Joined spreadsheet, sub-grids for children.'],
  B2:['Import & Column Mapping','Upload CSV, map columns, review a diff.'],
  B3:['Batch Wizard + Shared Defaults','Set shared context once, rip through a queue.'],
  B4:['Split-View Master-Detail','List left, editable record right; arrow down.'],
  B5:['AI Batch Extraction & Triage','AI proposes many vehicles; work an approval queue.'],
};
NF.CONCEPTS = CONCEPTS;

/* Where ranking issues are filed. Change if the repo moves. */
NF.REPO = 'nf-osi/nf-tools-data-entry-demos';
/* Collect the tester's local star ratings and open a pre-filled GitHub issue. No backend/secret. */
NF.submitRankings = function(){
  const codes=Object.keys(CONCEPTS);
  const rated=codes.map(c=>({code:c,name:CONCEPTS[c][0],stars:+(localStorage.getItem('nf_fb_'+c)||0),comment:(localStorage.getItem('nf_fbc_'+c)||'').trim()})).filter(r=>r.stars>0);
  if(!rated.length){ NF.toast('Rate at least one method first — the ★ at the bottom of any demo','★'); return; }
  const nameIn=h('input',{class:'input',placeholder:'Your name or initials (optional)'});
  const list=h('div',{});
  rated.forEach(r=>list.appendChild(h('div',{style:'padding:5px 0;border-bottom:1px solid var(--line2)'},
    h('div',{class:'between'}, h('span',{}, h('strong',{},r.code),' · ',r.name),
      h('span',{style:'color:var(--accent);letter-spacing:2px'}, '★'.repeat(r.stars)+'☆'.repeat(5-r.stars))),
    r.comment?h('div',{class:'note',style:'margin:3px 0 0'}, '“'+r.comment+'”'):null)));
  const body=h('div',{},
    h('p',{class:'note',style:'margin:0 0 12px'}, 'This opens a pre-filled GitHub issue with your '+rated.length+' rating'+(rated.length>1?'s':'')+' — review it there and click “Submit new issue”. You\'ll need to be signed in to GitHub. Nothing is sent from this page directly.'),
    NF.field('Name', nameIn),
    h('div',{style:'margin:8px 0 16px'}, list),
    h('button',{class:'btn green block',onclick:()=>{
      const who=(nameIn.value||'anonymous').trim().replace(/[\r\n]/g,' ');
      const cell=s=>s.replace(/\|/g,'\\|').replace(/[\r\n]+/g,' ').trim();   // safe for a Markdown table cell
      const line=s=>s.replace(/-->/g,'—>').replace(/[\r\n]+/g,' ').trim();   // safe inside an HTML comment
      const rows=rated.map(r=>'| '+r.code+' | '+r.name+' | '+r.stars+' | '+(r.comment?cell(r.comment):'—')+' |').join('\n');
      const data=rated.map(r=>r.code+'='+r.stars).join(',');
      const cmts=rated.filter(r=>r.comment).map(r=>r.code+': '+line(r.comment)).join('\n');
      const md='### NF data-entry method ranking\n\n**Rater:** '+who+'\n\n| Concept | Method | Stars | Comment |\n|---|---|---|---|\n'+rows+'\n\n<!-- nf-ranking-data\n'+data+(cmts?'\n# comments\n'+cmts:'')+'\n-->\n';
      const url='https://github.com/'+NF.REPO+'/issues/new?labels=ranking&title='+encodeURIComponent('Ranking from '+who)+'&body='+encodeURIComponent(md);
      window.open(url,'_blank','noopener'); NF.toast('Opening GitHub — click “Submit new issue” to record it','↗');
    }},'Open pre-filled GitHub issue ↗'));
  NF.modal('Submit your rankings', body, {sub:rated.length+' of 10 rated'});
};
NF.top = function(code){
  const [name] = CONCEPTS[code]||['Demo'];
  const bar = h('div',{class:'nf-top'},
    h('div',{class:'wrap'},
      h('a',{class:'nf-logo',href:'index.html',style:'color:inherit'}, h('span',{class:'dot'}), 'NF Tools'),
      h('span',{class:'nf-crumb'}, '· Data-entry dogfood'),
      h('span',{class:'spacer'}),
      h('span',{class:'nf-code'}, code+' · '+name),
      h('a',{class:'btn sm',href:'index.html'}, '← All concepts')
    ));
  document.body.insertBefore(bar, document.body.firstChild);
};
NF.feedback = function(code){
  const key='nf_fb_'+code, ckey='nf_fbc_'+code;
  const saved=+(localStorage.getItem(key)||0);
  const stars=h('div',{class:'stars'});
  let cur=saved;
  function paint(n){ [...stars.children].forEach((s,i)=>s.classList.toggle('on',i<n)); }
  for(let i=1;i<=5;i++){ const s=h('span',{class:'star',onclick:()=>{cur=i;localStorage.setItem(key,i);paint(i);NF.toast('Saved your rating for '+code+' — thanks!','★');}}); s.textContent='★';
    s.addEventListener('mouseenter',()=>paint(i)); stars.appendChild(s); }
  stars.addEventListener('mouseleave',()=>paint(cur)); paint(saved);
  const comment=h('textarea',{class:'fb-comment',rows:'2',placeholder:'Optional: what worked or didn\'t? (saved locally, sent when you submit rankings)',
    oninput:e=>localStorage.setItem(ckey,e.target.value)});
  comment.value=localStorage.getItem(ckey)||'';   // textarea content is .value, not an attribute
  const fb=h('div',{class:'fb'}, h('div',{class:'wrap'},
    h('div',{}, h('h4',{},'How did this input method feel?'),
      h('p',{},'Rate '+code+' — '+(CONCEPTS[code]?CONCEPTS[code][0]:'')+'. Picks save locally; use “Submit rankings” to file them to GitHub once you\'ve tried a few.')),
    h('span',{class:'spacer'}),
    stars,
    h('button',{class:'btn primary',style:'margin-left:12px',onclick:NF.submitRankings},'Submit rankings ↗'),
    h('a',{class:'btn',href:'index.html',style:'margin-left:8px'},'Try another →'),
    comment
  ));
  document.body.appendChild(fb);
};

/* ---------- toast ---------- */
NF.toast=function(msg,ic){
  let host=NF.$('#nf-toasts'); if(!host){host=h('div',{id:'nf-toasts'});document.body.appendChild(host);}
  const t=h('div',{class:'toast'}, ic?h('span',{class:'ic'},ic):null, msg);
  host.appendChild(t); setTimeout(()=>{t.style.opacity='0';t.style.transition='.3s';setTimeout(()=>t.remove(),300);},2600);
};

/* ---------- modal ---------- */
NF.modal=function(title, body, opts){
  opts=opts||{};
  const ovl=h('div',{class:'ovl',onclick:e=>{if(e.target===ovl)close();}});
  function close(){ovl.remove();}
  const m=h('div',{class:'modal'},
    h('div',{class:'modal-h'}, h('strong',{style:'font-size:16px'},title),
      opts.sub?h('span',{class:'pill grey'},opts.sub):null,
      h('span',{class:'close',onclick:close},'×')),
    h('div',{class:'modal-b'}, body));
  ovl.appendChild(m); document.body.appendChild(ovl);
  return close;
};

/* ---------- chip multiselect ---------- */
/* opts: {value:[], options:[str], placeholder} -> {el, get()} */
NF.chips=function(opts){
  opts=opts||{}; const value=[...(opts.value||[])]; const options=opts.options||[];
  const box=h('div',{class:'chips'});
  const input=h('input',{placeholder:opts.placeholder||'Type to add…',type:'text'});
  function render(){
    box.querySelectorAll('.chip').forEach(c=>c.remove());
    value.forEach((v,i)=>{
      const chip=h('span',{class:'chip'}, v, h('span',{class:'x',onclick:()=>{value.splice(i,1);render();}},'×'));
      box.insertBefore(chip,input);
    });
  }
  function addVal(v){ v=v.trim(); if(v && !value.includes(v)){value.push(v);render();} input.value=''; hideMenu(); }
  let menu=null;
  function hideMenu(){ if(menu){menu.remove();menu=null;} }
  function showMenu(){
    hideMenu(); const q=input.value.toLowerCase();
    const opts2=options.filter(o=>o.toLowerCase().includes(q)&&!value.includes(o)).slice(0,8);
    if(!opts2.length) return;
    menu=h('div',{class:'ta-menu'}, opts2.map(o=>h('div',{class:'ta-opt',onmousedown:e=>{e.preventDefault();addVal(o);}}, h('span',{class:'nm'},o))));
    box.style.position='relative'; box.appendChild(menu);
  }
  input.addEventListener('input',showMenu);
  input.addEventListener('focus',showMenu);
  input.addEventListener('blur',()=>setTimeout(hideMenu,150));
  input.addEventListener('keydown',e=>{ if(e.key==='Enter'){e.preventDefault();addVal(input.value);} if(e.key==='Backspace'&&!input.value&&value.length){value.pop();render();} });
  box.appendChild(input); render();
  return {el:box, get:()=>[...value], add:addVal};
};

/* ---------- entity-linker typeahead (shared row reuse + dup warning) ----------
   opts: {pool:[{id,name,...}], placeholder, prefill, describe:(item)=>str, onPick:(item|{_new:name})=>void}
   Highlights an exact-ish match as "link existing", flags near-dupes, offers "create new". */
NF.linker=function(opts){
  opts=opts||{}; const pool=opts.pool||[]; const describe=opts.describe||(i=>i.institution||'');
  const wrap=h('div',{class:'ta'});
  const input=h('input',{class:'input',placeholder:opts.placeholder||'Search…',value:opts.prefill||''});
  wrap.appendChild(input);
  let menu=null;
  function hide(){ if(menu){menu.remove();menu=null;} }
  function pick(item){ hide(); input.value=item._new?item.name:item.name; if(opts.onPick)opts.onPick(item); }
  function show(){
    hide(); const q=input.value.trim().toLowerCase(); if(!q){return;}
    const scored=pool.map(p=>{
      const n=(p.name||'').toLowerCase();
      let s = n===q?3 : n.startsWith(q)?2 : n.includes(q)?1 : (q.split(/\s+/).some(t=>t.length>2&&n.includes(t))?.5:0);
      return {p,s};
    }).filter(x=>x.s>0).sort((a,b)=>b.s-a.s||(b.p.uses||0)-(a.p.uses||0)).slice(0,6);
    menu=h('div',{class:'ta-menu'});
    scored.forEach((x,idx)=>{
      const p=x.p, best=idx===0&&x.s>=2;
      menu.appendChild(h('div',{class:'ta-opt'+(best?' match':''),onmousedown:e=>{e.preventDefault();pick(p);}},
        h('span',{class:'av'}, best?'✓':(p.name||'?')[0]),
        h('div',{},
          h('div',{class:'nm'}, p.name, (!best&&x.s<2&&p.uses<=1)?h('span',{class:'dup'},'⚠ possible dup'):null),
          h('div',{class:'meta'}, [describe(p), p.orcid?('ORCID '+p.orcid.slice(0,9)+'…'):null, (p.uses!=null)?h('span',{class:'uses'},'used by '+p.uses+' tools'):null].filter(Boolean).reduce((a,b,i)=>i?[...a,' · ',b]:[b],[]))
        ),
        best?h('span',{class:'act'},'Link existing'):null
      ));
    });
    menu.appendChild(h('div',{class:'ta-opt create',onmousedown:e=>{e.preventDefault();pick({_new:true,name:input.value.trim()});}},
      '+ Create new "'+NF.esc(input.value.trim())+'"'));
    wrap.appendChild(menu);
  }
  input.addEventListener('input',show);
  input.addEventListener('focus',show);
  input.addEventListener('blur',()=>setTimeout(hide,180));
  return {el:wrap, input};
};

/* ---------- record-graph sidebar (live) ----------
   state: normalized record (see NF.blank). Renders nested nodes + completeness. */
NF.blankState=function(type){
  return {resource:{resourceName:'',resourceType:type||'',rrid:'',synonyms:[],description:'',usageRequirements:[],howToAcquire:''},
    details:{}, donor:null, mutations:[], development:[], observations:[], vendorItems:[], applications:[]};
};
const TYPE_DETAIL={'Animal Model':'AnimalModelDetails','Cell Line':'CellLineDetails','Antibody':'AntibodyDetails',
  'Genetic Reagent':'GeneticReagentDetails','Biobank':'BiobankDetails','Patient-Derived Model':'PatientDerivedModelDetails',
  'Organoid Protocol':'OrganoidProtocolDetails','Computational Tool':'ComputationalToolDetails','Clinical Assessment Tool':'ClinicalAssessmentToolDetails'};
NF.detailTable=t=>(D.detailTables&&D.detailTables[t])||TYPE_DETAIL[t]||'Details';
/* logical-table + cell-key display labels (renames Donor→Factory, Mutation→Trim, … in cars) */
NF.TABLES = D.tables || {};
NF.T = key => (NF.TABLES && NF.TABLES[key]) || key;   // table-name label
NF.K = key => (NF.TABLES && NF.TABLES[key]) || key;   // cell-key label

NF.completeness=function(s){
  let have=0,need=0; const req=[['resource.resourceName',s.resource.resourceName],['resource.resourceType',s.resource.resourceType],
    ['resource.description',s.resource.description],['details',Object.keys(s.details||{}).length]];
  req.forEach(([_,v])=>{need++; if(v)have++;});
  // reward child collections & provenance
  [['donor',s.donor],['development',s.development.length],['mutations',s.mutations.length],['observations',s.observations.length]].forEach(([_,v])=>{need++; if(v)have++;});
  return Math.round(100*have/need);
};
NF.graph=function(state){
  const s=state, g=h('div',{class:'graph'});
  const on=v=>v&&(Array.isArray(v)?v.length:(typeof v==='object'?Object.keys(v).length:true));
  g.appendChild(h('h4',{},'Record graph · live'));
  g.appendChild(h('div',{class:'gnode root'}, NF.T('Resource'), h('span',{},'1')));
  const kids=h('div',{class:'gkids'});
  kids.appendChild(h('div',{class:on(s.details)?'gnode on':'gnode off'}, NF.detailTable(s.resource.resourceType), h('span',{},on(s.details)?'1':'—')));
  if(s.donor!==undefined) kids.appendChild(h('div',{class:s.donor?'gnode child':'gnode off'}, NF.T('Donor'), h('span',{}, s.donor?'linked ✓':'—')));
  kids.appendChild(h('div',{class:s.mutations.length?'gnode pending':'gnode off'}, NF.T('Mutation')+' → Details', h('span',{}, s.mutations.length?(s.mutations.length+'×'):'—')));
  kids.appendChild(h('div',{class:s.development.length?'gnode child':'gnode off'}, NF.T('Development'), h('span',{}, s.development.length?'linked ✓':'—')));
  kids.appendChild(h('div',{class:s.observations.length?'gnode pending':'gnode off'}, NF.T('Observation'), h('span',{}, s.observations.length?(s.observations.length+'×'):'—')));
  if(s.vendorItems.length) kids.appendChild(h('div',{class:'gnode child'}, NF.T('VendorItem'), h('span',{},s.vendorItems.length+'×')));
  if(s.applications.length) kids.appendChild(h('div',{class:'gnode child'}, NF.T('ResourceApplication'), h('span',{},'1')));
  g.appendChild(kids);
  const pct=NF.completeness(s);
  g.appendChild(h('div',{class:'gmeta'}, 'Completeness',
    h('div',{class:'gbar'}, h('i',{style:'width:'+pct+'%'})),
    h('div',{style:'margin-top:6px'}, pct+'% · '+NF.rowCount(s)+' rows across '+NF.tableCount(s)+' tables')));
  return g;
};

/* ---------- normalized "rows that will be written" ---------- */
NF.rowCount=function(s){
  let n=1; // resource
  if(Object.keys(s.details||{}).length) n++;
  if(s.donor) n++;
  n+=s.mutations.length*2;
  n+=s.development.length;
  n+=s.observations.length;
  n+=s.vendorItems.length;
  if(s.applications.length) n++;
  return n;
};
NF.tableCount=function(s){
  const t=new Set(['Resource']);
  if(Object.keys(s.details||{}).length)t.add('Details');
  if(s.donor)t.add('Donor');
  if(s.mutations.length){t.add('Mutation');t.add('MutationDetails');}
  if(s.development.length){t.add('Development');}
  if(s.observations.length)t.add('Observation');
  if(s.vendorItems.length){t.add('VendorItem');t.add('Vendor');}
  if(s.applications.length)t.add('ResourceApplication');
  return t.size;
};
NF.rowsPreview=function(s){
  const box=h('div',{class:'rowset'});
  const row=(cls,cells)=>h('div',{class:'row '+(cls||'')}, cells.map(([k,v])=>h('span',{},h('span',{class:'k'},k+': '),h('span',{class:'v'},v))));
  const grp=(t,n)=>box.appendChild(h('div',{class:'t'},t+(n>1?(' ×'+n):'')));
  grp(NF.T('Resource'),1); box.appendChild(row('new',[[NF.K('resourceName'),s.resource.resourceName||'—'],[NF.K('resourceType'),s.resource.resourceType||'—'],[NF.K('rrid'),s.resource.rrid||'—']]));
  if(Object.keys(s.details).length){ grp(NF.detailTable(s.resource.resourceType),1);
    box.appendChild(row('new', Object.entries(s.details).slice(0,6).map(([k,v])=>[k,Array.isArray(v)?v.join(', '):String(v)]))); }
  if(s.donor){ grp(NF.T('Donor'),1); box.appendChild(row('link',[[NF.K('species'),(s.donor.species||[]).join(', ')||'—'],[NF.K('sex'),s.donor.sex||'—'],[NF.K('age'),s.donor.age||'—']])); }
  if(s.mutations.length){ grp(NF.T('Mutation')+' → '+NF.T('MutationDetails'),s.mutations.length);
    s.mutations.forEach(m=>box.appendChild(row('new',[[NF.K('gene'),m.gene||'—'],[NF.K('mutationType'),(m.mutationType||[]).join(', ')||'—'],[NF.K('proteinVariation'),m.proteinVariation||'—']]))); }
  if(s.development.length){ grp(NF.T('Development')+' → '+NF.K('investigator')+' / '+NF.K('publication')+' / '+NF.K('funder'),s.development.length);
    s.development.forEach(d=>box.appendChild(row(d.investigator&&d.investigator._new?'new':'link',[[NF.K('investigator'),d.investigator?d.investigator.name:'—'],[NF.K('publication'),d.publication?(d.publication.doi||d.publication.title||'—'):'—'],[NF.K('funder'),d.funder||'—']]))); }
  if(s.observations.length){ grp(NF.T('Observation'),s.observations.length);
    s.observations.slice(0,3).forEach(o=>box.appendChild(row('new',[[NF.K('type'),(o.type||[]).join(', ')||'—'],[NF.K('text'),(o.text||'').slice(0,60)+'…']])));
    if(s.observations.length>3) box.appendChild(h('div',{class:'note',style:'margin:2px 0 0'},'…and '+(s.observations.length-3)+' more '+NF.T('Observation').toLowerCase()+' rows')); }
  if(s.vendorItems.length){ grp(NF.T('VendorItem')+' → '+NF.T('Vendor'),s.vendorItems.length);
    s.vendorItems.forEach(v=>box.appendChild(row('link',[[NF.K('vendor'),v.vendor||'—'],[NF.K('catalogNumber'),v.catalogNumber||'—']]))); }
  if(s.applications.length){ grp(NF.T('ResourceApplication'),1); box.appendChild(row('new',[[NF.K('applications'),s.applications.join(', ')]])); }
  const foot=h('div',{style:'margin-top:16px;padding-top:12px;border-top:1px solid var(--line);font-family:inherit'},
    h('span',{class:'pill blue'}, NF.rowCount(s)+' rows'), ' ', h('span',{class:'pill grey'}, NF.tableCount(s)+' tables'),
    ' ', h('span',{class:'pill green'},'green = new row'), ' ', h('span',{class:'pill amber'},'amber = link to existing'));
  box.appendChild(foot);
  return box;
};
NF.showRows=function(s){ NF.modal('Rows this will write to Synapse', NF.rowsPreview(s), {sub:NF.detailTable(s.resource.resourceType)}); };

/* ---------- per-type Details field specs (drives conditional forms everywhere) ----------
   type: text | textarea | select | chips ; vocab = key in NF.vocab, or opts:[...] inline. */
const NF_SCHEMA_BUILTIN = {
 'Animal Model':[
   {key:'backgroundStrain',label:'Background strain'},
   {key:'backgroundSubstrain',label:'Background substrain'},
   {key:'strainNomenclature',label:'Strain nomenclature'},
   {key:'affectedGeneSymbol',label:'Affected gene',vocab:'affectedGeneSymbol'},
   {key:'animalState',label:'Animal state',type:'select',vocab:'animalState'},
   {key:'generation',label:'Generation'},
   {key:'animalModelOfManifestation',label:'Manifestation',type:'chips',opts:['Plexiform Neurofibroma','Optic Nerve Glioma','Malignant Peripheral Nerve Sheath Tumor','Cognition','Astrocytoma','Metabolic Function']},
   {key:'animalModelGeneticDisorder',label:'Genetic disorder',type:'chips',opts:['Neurofibromatosis type 1','Neurofibromatosis type 2','Schwannomatosis']},
   {key:'modelLimitations',label:'Model limitations',type:'textarea',full:true},
 ],
 'Cell Line':[
   {key:'cellLineCategory',label:'Cell line category',type:'select',vocab:'cellLineCategory'},
   {key:'organ',label:'Organ'},
   {key:'tissue',label:'Tissue'},
   {key:'originYear',label:'Origin year'},
   {key:'populationDoublingTime',label:'Population doubling time'},
   {key:'strProfile',label:'STR profile'},
   {key:'cellLineManifestation',label:'Manifestation',type:'chips',opts:['General NF1 Deficiency','Malignant Peripheral Nerve Sheath Tumor','Plexiform Neurofibroma','Cutaneous Neurofibroma','Schwannoma']},
   {key:'cellLineGeneticDisorder',label:'Genetic disorder',type:'chips',opts:['Neurofibromatosis type 1','Neurofibromatosis type 2','Schwannomatosis']},
   {key:'cultureMedia',label:'Culture media',type:'textarea',full:true},
 ],
 'Antibody':[
   {key:'targetAntigen',label:'Target antigen'},
   {key:'clonality',label:'Clonality',type:'select',vocab:'clonality'},
   {key:'hostOrganism',label:'Host organism',type:'select',vocab:'hostOrganism'},
   {key:'conjugate',label:'Conjugate',type:'select',vocab:'conjugate'},
   {key:'cloneId',label:'Clone ID'},
   {key:'reactiveSpecies',label:'Reactive species',type:'chips',vocab:'reactiveSpecies'},
   {key:'uniprotId',label:'UniProt ID'},
 ],
 'Genetic Reagent':[
   {key:'insertName',label:'Insert name'},
   {key:'vectorType',label:'Vector type',type:'chips',opts:['Plasmid','Lentivirus','AAV','Retrovirus']},
   {key:'vectorBackbone',label:'Vector backbone'},
   {key:'promoter',label:'Promoter'},
   {key:'selectableMarker',label:'Selectable marker'},
   {key:'bacterialResistance',label:'Bacterial resistance'},
   {key:'gRNAshRNASequence',label:'gRNA / shRNA sequence',full:true},
 ],
 'Biobank':[
   {key:'biobankName',label:'Biobank name'},
   {key:'biobankURL',label:'Biobank URL'},
   {key:'contact',label:'Contact'},
   {key:'diseaseType',label:'Disease type',type:'chips',opts:['Neurofibromatosis type 1','Neurofibromatosis type 2','Schwannomatosis']},
   {key:'specimenType',label:'Specimen type',type:'chips',opts:['Tumor','Blood','Plasma','Cell line','DNA','RNA']},
   {key:'tumorType',label:'Tumor type',type:'chips',opts:['Plexiform Neurofibroma','MPNST','Cutaneous Neurofibroma','Schwannoma']},
 ],
 'Patient-Derived Model':[
   {key:'modelSystemType',label:'Model system type'},
   {key:'patientDiagnosis',label:'Patient diagnosis'},
   {key:'tumorType',label:'Tumor type'},
   {key:'hostStrain',label:'Host strain'},
   {key:'engraftmentSite',label:'Engraftment site'},
   {key:'passageNumber',label:'Passage number'},
   {key:'molecularCharacterization',label:'Molecular characterization',type:'chips',opts:['WES','RNA-seq','WGS','Methylation array','SNP array']},
 ],
 'Organoid Protocol':[
   {key:'modelType',label:'Model type'},
   {key:'organoidType',label:'Organoid type'},
   {key:'derivationSource',label:'Derivation source'},
   {key:'matrixType',label:'Matrix type'},
   {key:'cultureSystem',label:'Culture system'},
   {key:'maturationTime',label:'Maturation time'},
   {key:'cellTypes',label:'Cell types',type:'chips',opts:['Schwann cell','Neuron','Fibroblast','Endothelial','iPSC-derived']},
 ],
 'Computational Tool':[
   {key:'softwareName',label:'Software name'},
   {key:'softwareType',label:'Software type',type:'select',vocab:'softwareType'},
   {key:'softwareVersion',label:'Version'},
   {key:'programmingLanguage',label:'Language(s)',type:'chips',opts:['Python','R','C++','Java','JavaScript','MATLAB']},
   {key:'sourceRepository',label:'Source repository'},
   {key:'licenseType',label:'License'},
   {key:'containerized',label:'Containerized',type:'select',opts:['Yes','No','Docker','Singularity']},
 ],
 'Clinical Assessment Tool':[
   {key:'assessmentName',label:'Assessment name'},
   {key:'assessmentType',label:'Assessment type'},
   {key:'targetPopulation',label:'Target population'},
   {key:'numberOfItems',label:'Number of items'},
   {key:'scoringMethod',label:'Scoring method'},
   {key:'administrationTime',label:'Administration time'},
   {key:'validatedLanguages',label:'Validated languages',type:'chips',opts:['English','Spanish','French','German','Mandarin']},
 ],
};
NF.schema = D.schema || NF_SCHEMA_BUILTIN;

/* child sub-grids for the denormalized grid (b1) — dataset-preferring, NF built-in fallback */
NF.CHILD_SCHEMA = D.childSchema || {
  mutations:{ label:'Mutations → MutationDetails', noun:'mutation', table:'Mutation', cols:[
    {key:'gene',label:'Affected gene',type:'text',ph:'Nf1'},
    {key:'mutationType',label:'Mutation type',type:'chips',ph:'comma-separated'},
    {key:'alleleType',label:'Allele type',type:'chips',ph:'comma-separated'},
    {key:'proteinVariation',label:'Protein variation',type:'text',ph:'p.…'} ]},
  observations:{ label:'Observations', noun:'observation', table:'Observation', cols:[
    {key:'text',label:'Observation',type:'text',ph:'Phenotype note…'},
    {key:'type',label:'Type',type:'chips',ph:'comma-separated'},
    {key:'phase',label:'Phase',type:'select',vocab:'observationPhase'},
    {key:'submitter',label:'Submitter',type:'text'} ]},
  vendors:{ label:'VendorItem → Vendor', noun:'vendor', table:'Vendor', cols:[
    {key:'vendor',label:'Vendor',type:'poolselect',pool:'vendors'},
    {key:'catalogNumber',label:'Catalog #',type:'text'},
    {key:'url',label:'URL',type:'text',ph:'https://…'} ]},
};
/* the two generic detail columns in the grid (b1) */
NF.GRID_DETAILS = D.gridDetails || {
  header1:'Background / Category / Antigen', header2:'Manifestation / Host',
  keys:{
    'Animal Model':['backgroundStrain','animalModelOfManifestation'],
    'Cell Line':['cellLineCategory','cellLineManifestation'],
    'Antibody':['targetAntigen','hostOrganism'],
    'Genetic Reagent':['insertName','vectorType'],
    'Biobank':['biobankName','specimenType'],
    'Patient-Derived Model':['modelSystemType','tumorType'],
    'Organoid Protocol':['organoidType','derivationSource'],
    'Computational Tool':['softwareName','softwareType'],
    'Clinical Assessment Tool':['assessmentName','assessmentType'],
  }
};
NF.fieldOptions=f=>f.opts||(f.vocab?(NF.vocab[f.vocab]||[]):[]);
/* render one detail field into a control bound to target object */
NF.detailControl=function(f,target){
  const t=f.type||'text';
  if(t==='select') return NF.select(NF.fieldOptions(f),target[f.key],v=>target[f.key]=v);
  if(t==='chips'){ const c=NF.chips({value:target[f.key]||[],options:NF.fieldOptions(f)}); target[f.key]=c.get();
    c.el.addEventListener('input',()=>target[f.key]=c.get()); c.el.addEventListener('click',()=>target[f.key]=c.get());
    c._sync=()=>target[f.key]=c.get(); return c.el; }
  if(t==='textarea'){ const ta=h('textarea',{class:'input',value:target[f.key]||'',oninput:e=>target[f.key]=e.target.value}); return ta; }
  return h('input',{class:'input',value:target[f.key]||'',oninput:e=>target[f.key]=e.target.value});
};

/* small helper: field block */
NF.field=function(label,control,hint){
  return h('div',{class:'field'}, h('div',{class:'label'}, label, hint?h('span',{class:'hint'},'· '+hint):null), control);
};
NF.select=function(options,value,onchange){
  const s=h('select',{class:'select',onchange:e=>onchange&&onchange(e.target.value)},
    h('option',{value:''},'Select…'),
    (options||[]).map(o=>h('option',{value:o,selected:o===value?'selected':null},o)));
  return s;
};

/* ---------- "Tool to enter" source sheet (dogfood task) ----------
   Gives testers a real tool to TRANSCRIBE by hand so we can pressure-test each method.
   A fixed side tab opens a drawer with a human-readable spec sheet + a completion target.
   Does NOT touch the form — the whole point is the tester types it in themselves. */
const TASK_STYLE = `
 #nf-task-open{position:fixed;bottom:22px;right:20px;z-index:60;background:var(--amber);color:#3a2400;font-weight:700;
   font-size:13px;padding:10px 15px;border-radius:10px;cursor:pointer;border:none;box-shadow:0 6px 18px rgba(20,40,60,.22);
   display:flex;align-items:center;gap:7px;font-family:inherit}
 #nf-task-open:hover{background:#B86E00}
`;
const POPUP_CSS = `
 *{box-sizing:border-box} body{margin:0;font-family:'DM Sans',system-ui,sans-serif;color:#1A1A1A;background:#EEF1F4}
 .hd{position:sticky;top:0;background:#1A2733;color:#fff;padding:14px 20px;font-weight:700;font-size:15px;z-index:2}
 .wrap{padding:16px 20px 60px}
 .intro{font-size:13px;line-height:1.55;color:#5A6570;margin:0 0 14px}
 .ts-pick{display:flex;gap:6px;margin:0 0 14px;flex-wrap:wrap;position:sticky;top:49px;background:#EEF1F4;padding:8px 0;z-index:1}
 .ts-pick button{flex:1;min-width:96px;border:1px solid #DCE2E8;background:#fff;border-radius:8px;padding:8px;font-size:12.5px;font-weight:600;color:#5A6570;cursor:pointer;font-family:inherit}
 .ts-pick button.on{background:#DEF0FC;border-color:#1A7DBB;color:#1A7DBB}
 .ts-src{background:#fff;border:1px solid #DCE2E8;border-radius:10px;padding:13px 15px;margin:0 0 12px}
 .ts-src .lbl{font-size:11px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#C87801;margin-bottom:8px}
 .ts-src p{margin:0;font-size:13.5px;line-height:1.62;color:#3A424C}
 .ts-src em{font-style:italic;color:#1A1A1A} .ts-src strong{font-weight:600;color:#1A1A1A}
 .ts-note{font-size:13px;line-height:1.55;color:#3A424C;padding:6px 0;border-bottom:1px dashed #EDF1F4}
 .ts-note:last-child{border-bottom:none}
 .note{font-size:12px;color:#8A94A0;margin-top:8px;line-height:1.5}
 .ts-target{margin-top:6px;background:#EEF6FB;border:1px solid #C6E3F5;border-radius:10px;padding:12px 14px;font-size:13px;color:#3A424C}
 .ts-target strong{color:#1A1A1A}
`;
NF.taskBrief = function(opts){
  opts=opts||{};
  if(!NF.$('#nf-task-css')){ const st=document.createElement('style'); st.id='nf-task-css'; st.textContent=TASK_STYLE; document.head.appendChild(st); }
  const TASKS = D.taskTasks
    ? Object.fromEntries(Object.entries(D.taskTasks).map(([k,v])=>[k,{label:v.label, ex:D.examples[v.exKey]}]))
    : { mouse:{label:'Mouse model', ex:D.examples.animalModel},
        cell:{label:'Cell line', ex:D.examples.cellLine},
        ab:{label:'Antibody', ex:D.examples.antibody} };
  const intro = opts.mode==='edit'
    ? 'This method is for correcting existing records — they are pre-loaded on purpose. Work the flagged / incomplete records and fix them, using the source of truth below.'
    : 'Enter this tool by hand in the demo — read the source below and work out what maps where. Keep this window open beside the demo; don\'t use any auto-fill. The point is to feel how easy or slow the entry is.';
  // Free-text source material — the tester must READ it and decide what maps where.
  // Deliberately NOT pre-structured into fields; that would make it a copy-paste exercise.
  const PROSE = D.taskProse || {
   mouse:[
     {lbl:'Originating paper — methods excerpt',
      html:'We describe a genetically engineered mouse model, <strong>NF1flox4/Arg681*;Dhh-Cre</strong>, maintained on a <strong>C57BL/6</strong> background (substrain <strong>C57BL/6J</strong>). The line carries a humanized, hypomorphic <em>Nf1</em> allele bearing the nonsense point mutation <strong>p.Arg681*</strong>, crossed to a <strong>Dhh-Cre</strong> driver in which Cre recombinase is expressed from an inserted transgene. The model recapitulates neurofibromatosis type&nbsp;1 with a focus on metabolic-function phenotypes. Live animals were not deposited to a public repository at the time of publication.'},
     {lbl:'Provenance',
      html:'Generated by <strong>Robert&nbsp;A.&nbsp;Kesterson</strong> (University of Alabama at Birmingham; ORCID&nbsp;0000-0003-1331-0780). First reported in “Mice with missense and nonsense NF1 mutations display divergent phenotypes compared with human neurofibromatosis type&nbsp;I,” <em>Disease Models &amp; Mechanisms</em> (doi:10.1242/dmm.025783; PMID&nbsp;27482814).'},
   ],
   cell:[
     {lbl:'Cell repository entry',
      html:'<strong>ipnNF95.11c</strong> (also written ipnNF95.11C; RRID&nbsp;CVCL_UI69) is an <strong>hTERT (telomerase)-immortalized</strong> human neurofibroma Schwann cell line derived from a <strong>19-year-old male</strong> patient with neurofibromatosis type&nbsp;1. Reported population doubling time is <strong>~33.5&nbsp;hours</strong>. The line is NF1-deficient overall, carrying an <em>NF1</em> intragenic deletion that causes a frameshift (<strong>p.Thr586fs</strong>, a null/knockout allele) together with loss of heterozygosity at the <em>NF1</em> locus.'},
     {lbl:'Provenance & availability',
      html:'Established by <strong>Margaret&nbsp;Wallace</strong> (University of Florida; ORCID&nbsp;0000-0002-5202-8895), described in “Immortalization of human normal and NF1 neurofibroma Schwann cells,” <em>Laboratory Investigation</em> (doi:10.1038/labinvest.2016.88; PMID&nbsp;27617404), with support from the <strong>Neurofibromatosis Therapeutic Acceleration Program</strong>. Distributed by <strong>ATCC</strong> as catalog <strong>CRL-3391</strong>.'},
   ],
   ab:[
     {lbl:'Vendor datasheet — Bethyl A300-140A',
      html:'<strong>Rabbit anti-NF1 Antibody, Affinity Purified</strong> (RRID&nbsp;AB_2149790). An affinity-purified <strong>polyclonal</strong> antibody raised in <strong>rabbit</strong> against a C-terminal region of human <strong>NF1</strong> (immunogen near residue 2760, C-terminus). Supplied <strong>nonconjugated</strong>. Confirmed reactivity against <strong>human</strong> and <strong>mouse</strong> samples. Recommended applications: <strong>Western blot</strong> and <strong>immunoprecipitation</strong>. Available from <strong>Bethyl</strong>, catalog <strong>A300-140A</strong>.'},
   ],
  };
  function sheet(cur){
    const ex=TASKS[cur].ex, s=h('div',{class:'ts-sheet'});
    (PROSE[cur]||[]).forEach(sec=>s.appendChild(h('div',{class:'ts-src'}, h('div',{class:'lbl'},sec.lbl), h('p',{html:sec.html}))));
    if(ex.observations&&ex.observations.length){
      const blk=h('div',{class:'ts-src'}, h('div',{class:'lbl'}, ex.observations.length+' community / phenotype notes — free text, one row each'));
      ex.observations.forEach(o=>{ if(o.text) blk.appendChild(h('div',{class:'ts-note'}, '“'+o.text+'”')); });
      blk.appendChild(h('div',{class:'note',style:'margin-top:8px'},'These accrued over time from different papers and curators — you decide how many to record and how to categorise each. Feeling the 1:N repetition is part of the test.'));
      s.appendChild(blk);
    }
    const st=NF.blankState(ex.resourceType); st.details=ex.details||{}; st.donor=(ex.donor&&Object.keys(ex.donor).length)?ex.donor:null; st.mutations=ex.mutations||[]; st.development=ex.development||[]; st.observations=ex.observations||[]; st.vendorItems=ex.vendorItems||[]; st.applications=ex.applications||[]; st.resource.resourceName=ex.resourceName;
    s.appendChild(h('div',{class:'ts-target'}, h('strong',{},'Done when: '), 'you\'ve produced ~'+NF.rowCount(st)+' rows across '+NF.tableCount(st)+' tables (the observations are the bulk). Hit “See rows this writes” to check yourself.'));
    return s;
  }
  function openWin(){
    const win=window.open('','nf_tool_to_enter','width=500,height=900,menubar=no,toolbar=no');
    if(!win){ NF.toast('Popup blocked — allow popups for this page','⚠'); return; }
    win.document.open();
    win.document.write('<!DOCTYPE html><html><head><meta charset="utf-8"><title>Tool to enter</title>'+
      '<link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet">'+
      '<style>'+POPUP_CSS+'</style></head><body>'+
      '<div class="hd">📋 '+(opts.mode==='edit'?'Your correction task':(NF.isCars?'Vehicle to enter':'Tool to enter'))+'</div>'+
      '<div class="wrap"><p class="intro">'+intro+'</p><div class="ts-pick" id="pick"></div><div id="mount"></div></div>'+
      '</body></html>');
    win.document.close();
    const pick=win.document.getElementById('pick'), mount=win.document.getElementById('mount');
    function mountTool(k){ mount.innerHTML=''; mount.appendChild(win.document.importNode(sheet(k),true)); Array.prototype.forEach.call(pick.children,function(b){ b.className=b.getAttribute('data-k')===k?'on':''; }); }
    Object.keys(TASKS).forEach(function(k){ const b=win.document.createElement('button'); b.textContent=TASKS[k].label; b.setAttribute('data-k',k); b.onclick=function(){ mountTool(k); }; pick.appendChild(b); });
    mountTool(opts.default||'mouse');
    win.focus();
  }
  const btn=h('button',{id:'nf-task-open',onclick:openWin}, '📋 '+(opts.mode==='edit'?'Your task':(NF.isCars?'Vehicle to enter':'Tool to enter')), h('span',{style:'opacity:.65;font-weight:500'},'↗'));
  document.body.appendChild(btn);
};
})();
