(() => {
  'use strict';
  const $ = (s, root = document) => root.querySelector(s);
  const esc = (s = '') => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const pad = n => String(n).padStart(2, '0');
  let catalog = [], supporting = [], visibleCards = [], overview = '', activeCard = null, activePage = 1, toastTimer;
  const imageCache = new Map();
  const editor=window.AtlasEditor;
  let baseCatalog;
  const HIDDEN_KEY='misha-atlas-hidden-gallery-v1';
  let hiddenIds=new Set();
  try{const ids=JSON.parse(localStorage.getItem(HIDDEN_KEY)||'[]');if(Array.isArray(ids))hiddenIds=new Set(ids.filter(id=>typeof id==='string'));}catch{}
  const LOCAL_CARD_KEY='misha-atlas-local-card-edits-v1';
  let localCardEdits={};
  let bulkAnchor=null;const bulkSelected=new Set();
  try{const value=JSON.parse(localStorage.getItem(LOCAL_CARD_KEY)||'{}');if(value&&typeof value==='object'&&!Array.isArray(value))localCardEdits=value;}catch{}
  function applyLocalCardEdits(data){
    const groups=data.groups.map(g=>({...g,cards:[]})),byId=new Map(),members=new Map();
    for(const g of data.groups)for(const c of g.cards){if(!byId.has(c.id))byId.set(c.id,c);if(!members.has(c.id))members.set(c.id,[]);members.get(c.id).push(g.index);}
    for(const [id,original] of byId){const edit=localCardEdits[id]||{},card={...original,...edit.fields},requested=Array.isArray(edit.categories)?edit.categories:members.get(id);for(const group of groups){if(requested.some(v=>String(v)===String(group.index)))group.cards.push({...card,techniqueIndex:group.index});}}
    return {...data,groups:groups.filter(g=>!g._deleted),supportingMaterials:(data.supportingMaterials||[]).map(c=>({...c,...localCardEdits[c.id]?.fields}))};
  }
  function visibleGallery(data){return {...data,groups:data.groups.map(g=>({...g,cards:g.cards.filter(c=>!hiddenIds.has(c.id))})),supportingMaterials:(data.supportingMaterials||[]).filter(c=>!hiddenIds.has(c.id))};}
  function renderHiddenItems(){const data=editor.apply(baseCatalog),cards=data.groups.flatMap(g=>g.cards).concat(data.supportingMaterials||[]).filter(c=>hiddenIds.has(c.id));$('#hidden-gallery-items').hidden=!cards.length;$('#hidden-gallery-count').textContent=cards.length;$('#hidden-gallery-list').innerHTML=cards.map(c=>`<div class="hidden-gallery-row"><img src="${esc(c.thumbnail||c.image)}" alt="" loading="lazy"><span>${esc(c.brand||'')} · ${esc(c.title)}</span><button type="button" data-restore-gallery="${esc(c.id)}">שחזור לגלריה</button></div>`).join('');}
  function setHidden(id,hide){const next=new Set(hiddenIds);hide?next.add(id):next.delete(id);try{localStorage.setItem(HIDDEN_KEY,JSON.stringify([...next]));}catch{notify('לא ניתן לשמור את השינוי בדפדפן.');return;}hiddenIds=next;refreshEditedView();renderHiddenItems();notify(hide?'הוסרה מהגלריה. אפשר לשחזר ברשימת התמונות שהוסרו.':'התמונה הוחזרה לגלריה.');}

  function withLessonAdditions(groups){const coolGroup=groups.find(g=>g.index===1000100000||g.name.trim().toLowerCase()==='cool concept visuals');const additions=[...(window.lessonGalleryAdditions||[]),...(window.reviewedLessonExamples||[]),...(window.lessonVariantCards||[]),...(window.omissionLessonCards||[]),...(window.untouchedLessonCards||[]),...(window.parallelLessonCards||[]),...(window.productLessonCards||[]),...(window.artcopyLessonCards||[]),...(window.gridLessonCards||[]),...(window.accprintLessonCards||[]),...(window.worldsLessonCards||[]),...(window.logoPdfCards||[]),...(window.subversionCards||[]),...(window.batchNineCards||[]),...(window.typographyBatchCards||[]),...(window.briefMarathonCards||[]),...(window.insightConceptCards||[]),...(window.marathonLabCards||[]),...(window.messageToCreativeCards||[]),...(window.whiteNightCards||[]),...(window.brandGrowthCards||[]),...(window.legacyRoundOneCards||[]),...(window.economistCards||[]),...(window.heinzPairingCards||[]),...(window.burgerJoyCards||[]),...(window.absolutArchiveCards||[]),...(window.minimalismCards||[]),...(window.minimalismExtraCards||[]),...(window.minimalismMoreCards||[]),...(window.saintOperaCards||[]),...(window.userImportCards||[]),...(window.coolVisualCards||[]).map(c=>({...c,techniqueIndex:coolGroup?.index??c.techniqueIndex}))];const all=groups.map(g=>({...g,cards:g.cards.concat(additions.filter(c=>c.techniqueIndex===g.index))})),target=all.find(g=>g.index===31);if(target){for(const g of all){if(g.index===31)continue;const moved=g.cards.filter(c=>/coca[\s-]?cola|coke/i.test(c.brand||''));g.cards=g.cards.filter(c=>!moved.includes(c));target.cards.push(...moved.map(c=>({...c,originalTechniqueIndex:c.techniqueIndex,techniqueIndex:31})));}}return all;}
  function refreshEditedView(){
    const navScroll=$('#technique-nav').scrollTop;
    const data=visibleGallery(applyLocalCardEdits(editor.apply(baseCatalog)));catalog=data.groups;supporting=data.supportingMaterials||[];
    const brands=[...new Set(catalog.flatMap(g=>g.cards.concat(g.links||[])).filter(c=>c.brand).map(c=>brandGroup(c.brand)))].sort((a,b)=>a.localeCompare(b,'he'));
    $('#brand-filter').innerHTML='<option value="">כל המותגים</option>'+brands.map(b=>`<option value="${esc(b)}">${esc(b)}</option>`).join('');
    if(!brands.includes(state.brand))state.brand='';$('#brand-filter').value=state.brand;
    render();$('#technique-nav').scrollTop=navScroll;if(adDialog.open&&activeCard)openCard(activeCard.id);
  }
  const state = { technique: 'all', brand: '', query: '', subcategory: '' };
  let density='comfortable';
  try{if(localStorage.getItem('misha-atlas-density')==='compact')density='compact';}catch{}
  document.body.dataset.density=density;
  function applyDensity(value){
    density=value;document.body.dataset.density=value;
    document.querySelectorAll('button[data-density]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.density===value)));
    try{localStorage.setItem('misha-atlas-density',value);}catch{}
  }
  applyDensity(density);
  function overviewLimit(){
    const main=$('.catalog-main'),styles=getComputedStyle(main),minimum=parseFloat(styles.getPropertyValue('--tile-min'))||300;
    const gap=parseFloat(styles.getPropertyValue('--gallery-gap'))||22;
    return Math.max(6,Math.floor((main.clientWidth+gap)/(minimum+gap)));
  }
  const adDialog = $('#example-dialog'), aboutDialog = $('#about-dialog');
  const normalize = s => String(s || '').toLocaleLowerCase('he').normalize('NFKC').replace(/[\u0591-\u05c7]/g, '').trim();
  const brandAliases = new Map([
    ['adidas','adidas'],["gold's gym",'Gold’s Gym'],
    ["mcdonald's",'McDonald’s'],["mcdonald's — mcdrive",'McDonald’s'],
    ['sanfic','SANFIC'],['sanfic — santiago international film festival','SANFIC'],
    ['bose / viva','Bose'],['metacam / boehringer ingelheim','Metacam'],
    ['lego / jurassic world','LEGO'],
    ['monmouth medical center / barnabas health','Monmouth Medical Center']
  ]);
  const brandGroup = value => brandAliases.get(normalize(value).replace(/[’‘`]/g,"'")) || value;
  const allCards = () => [...new Map(catalog.flatMap(g => g.cards).concat(supporting).map(c=>[c.id,c])).values()];
  const supportGroup = () => ({index:'support',name:'טיפים של מישה',intro:'טיפים לחשיבה יצירתית, עם הסבר קצר ודרך לנסות אותם בבריף הבא.',cards:supporting});
  const groupFor = card => catalog.find(g => g.index === card.techniqueIndex) || supportGroup();
  const isTip = card => card.contentType === 'creative-tip';
  const analysisEntries = card => {
    if(isTip(card))return ['observation','message','mechanism','decode','execution'].map((key,i)=>[pad(i+1),card.articleHeadings[key],card[key]]);
    const titles=card.techniqueIndex==='support'?['מה רואים','התובנה המרכזית','איך הכלל עובד','אופן הקריאה','החלטות ההמחשה']:['מה רואים','המסר וההבטחה','איך הרעיון בנוי','רגע הפענוח','החלטות הביצוע'];
    return ['observation','message','mechanism','decode','execution'].map((key,i)=>[pad(i+1),titles[i],card[key]]);
  };

  function notify(message) {
    clearTimeout(toastTimer);
    (adDialog.open ? adDialog : aboutDialog.open ? aboutDialog : document.body).appendChild($('#toast'));
    $('#toast').textContent = message;
    $('#toast').classList.add('visible');
    toastTimer = setTimeout(() => $('#toast').classList.remove('visible'), 2200);
  }
  function sourceLink(url) {
    try { const u = new URL(url); return u.protocol === 'https:' ? u.href : ''; } catch { return ''; }
  }
  function getFilteredGroups() {
    const words = normalize(state.query).split(/\s+/).filter(Boolean);
    const groups = supporting.length ? catalog.concat(supportGroup()) : catalog;
    return groups.filter(g => state.technique === 'all' || String(g.index) === state.technique).map(g => ({...g, cards: g.cards.filter(c => {
      if (state.brand && brandGroup(c.brand) !== state.brand) return false;
      if (state.subcategory && c.subcategory !== state.subcategory) return false;
      const hay = normalize([g.name, c.subcategory, c.brand, c.title, c.observation, c.message, c.mechanism, c.decode, c.execution, c.takeaway, c.visibleText].join(' '));
      return words.every(word => hay.includes(word));
    }),links:(g.links||[]).filter(link=>(!state.brand||brandGroup(link.brand)===state.brand)&&words.every(word=>normalize([g.name,link.title,link.brand,link.source,link.description].join(' ')).includes(word)))})).filter(g => g.cards.length||g.links.length);
  }
  function updateURL() {
    const u = new URL(location.href);
    if (state.technique === 'all') u.searchParams.delete('technique'); else u.searchParams.set('technique', state.technique);
    if (state.subcategory) u.searchParams.set('subcategory', 'subversion'); else u.searchParams.delete('subcategory');
    if (state.brand) u.searchParams.set('brand', state.brand); else u.searchParams.delete('brand');
    if (state.query) u.searchParams.set('q', state.query); else u.searchParams.delete('q');
    u.searchParams.delete('example');
    history.replaceState(null, '', u.pathname + u.search + u.hash);
  }
  function renderNav() {
    const total = allCards().length;
    $('#technique-nav').innerHTML = `<button class="technique-button all-button" data-technique="all" aria-pressed="${state.technique === 'all'}"><span class="nav-name">כל האוסף</span><span class="nav-count">${total}</span></button>` + [...catalog].sort((a, b) => b.cards.length - a.cards.length).map(g => editor.navItem(g, `<button class="technique-button" data-technique="${g.index}" aria-pressed="${String(g.index) === state.technique}"><span class="nav-name" dir="auto">${esc(g.name)}</span><span class="nav-count">${g.cards.length}</span></button>`)).join('');
    if (supporting.length) $('#technique-nav').insertAdjacentHTML('beforeend',`<button class="technique-button support-button" data-technique="support" aria-pressed="${state.technique === 'support'}"><span class="nav-name">טיפים של מישה</span><span class="nav-count">${supporting.length}</span></button>`);
  }
  function cardHTML(c, group, ordinal) {
    const tip=isTip(c),action=tip?'לקריאת המאמר':'לפתוח את הרעיון',preview=tip?c.observation:c.message;
    return `<article class="example-card ${tip?'tip-card':''} ${bulkSelected.has(c.id)?'bulk-selected':''}"${editor.cardAttributes(c,group)}>${!tip?`<label class="gallery-bulk-select"><input type="checkbox" data-bulk-id="${esc(c.id)}" ${bulkSelected.has(c.id)?'checked':''}><span>בחירה</span><span class="sr-only">: ${esc(c.title)}</span></label>`:''}${editor.cardControls(c,group,true)}<button class="card-media" data-example="${esc(c.id)}" aria-label="${tip?'פתיחת המאמר':'פתיחת הניתוח'}: ${esc(c.title)}"><img src="${esc(c.thumbnail)}" width="${c.width}" height="${c.height}" alt="${esc(tip?c.visibleText:c.brand+' — '+c.title)}" loading="lazy" decoding="async"><span class="card-open-icon" aria-hidden="true"><span>${tip?'למאמר':'לניתוח'}</span> ↗</span></button><div class="card-body"><div class="card-meta"><span class="card-brand" dir="auto">${esc(tip?'טיפ של '+c.brand:c.brand)}</span><span class="card-number">${tip?'מאמר קצר':pad(group.index>=100000?catalog.findIndex(item=>item.index===group.index)+1:group.index+1)+' / '+pad(ordinal+1)}</span></div><h4 class="card-title"><button data-example="${esc(c.id)}">${esc(c.title)}</button></h4><p class="card-message">${esc(preview)}</p>${c.subcategory?`<p class="subcategory-badge">${esc(c.subcategory)}</p>`:''}${c.unverifiedPublication?'<p class="unverified-badge">דוגמת לימוד · פרסום לא אומת</p>':''}</div><div class="card-footer"><button data-example="${esc(c.id)}">${action} <span aria-hidden="true">↗</span></button><span aria-hidden="true">${tip?'READ / THINK':'VIEW / ANALYZE'}</span></div></article>`;
  }
  function techniqueHTML(g) {
    const a = g.techniqueAnalysis;
    if (!a) return '';
    const extra = [['variations','וריאציות של המהלך'],['whenToUse','מתי כדאי להשתמש'],['pitfalls','איפה הרעיון עלול להתפספס'],['originalityRules','איך יוצרים רעיון חדש מתוך השיטה']].filter(([key])=>a[key]?.length).map(([key,title])=>`<section><h4>${title}</h4><ul>${a[key].map(item=>`<li>${esc(item)}</li>`).join('')}</ul></section>`).join('');
    return `<details class="technique-analysis"><summary><span>${esc(editor.detailsLabel())}</span><span class="details-sign" aria-hidden="true">+</span></summary><div class="technique-content"><div class="technique-columns"><section><h4>איך מפתחים רעיון בשיטה הזאת</h4><ol class="creative-recipe">${a.recipe.map((step,i)=>`<li><span class="recipe-number">${pad(i+1)}</span><p>${esc(step)}</p></li>`).join('')}</ol></section><section class="technique-reading"><h4>מה הצופה משלים</h4><p>${esc(a.viewerRole)}</p><h4>מה התפקיד של הקופי</h4><p>${esc(a.copyRole)}</p><h4>החלטות הביצוע</h4><p>${esc(a.craft)}</p></section></div><div class="method-extra">${extra}</div><div class="creative-question"><span>שאלה לבריף הבא</span><p>${esc(a.creativePrompt)}</p></div></div></details>`;
  }
  function linksHTML(g){
    if(!g.links?.length)return '';
    return `<aside class="technique-links" aria-label="קישורים לטכניקה"><h4>עוד השראה ברשת</h4>${g.links.map(link=>`<div class="technique-link"><a href="${esc(sourceLink(link.url))}" target="_blank" rel="noopener noreferrer"><span class="link-source">${esc(link.source)} ↗</span><strong dir="auto">${esc(link.title)}</strong><span>${esc(link.description)}</span></a><button class="text-button" data-copy-link="${esc(link.id)}" aria-label="העתקת הקישור: ${esc(link.title)}">העתקת קישור</button></div>`).join('')}</aside>`;
  }
  function groupHTML(g) {
    const limit = state.technique === 'all' ? overviewLimit() : g.cards.length;
    const shown = g.cards.slice(0,limit);
    const subcategoryNav=g.index===0&&state.technique==='0'?`<nav class="subcategory-nav" aria-label="תתי קטגוריות בשחק עם הלוגו"><span>תת־קטגוריה:</span><button type="button" data-subcategory="all" aria-pressed="${!state.subcategory}">כל הדוגמאות</button><button type="button" data-subcategory="subversion" aria-pressed="${!!state.subcategory}">חתרנות פרסומית</button></nav>`:'';
    const more = g.cards.length > limit ? `<div class="more-examples"><span>טעימה מהטכניקה · ${shown.length} מתוך ${g.cards.length} דוגמאות</span><button class="text-button" data-technique="${g.index}">לכל ${g.cards.length} הדוגמאות <span aria-hidden="true">↙</span></button></div>` : '';
    return `<section class="technique-section ${g.index==='support'?'tip-section':''}" aria-labelledby="technique-${g.index}"><header class="section-header"><div><div class="section-title-row"><span class="section-number">${typeof g.index === 'number' ? pad(g.index>=100000?catalog.findIndex(item=>item.index===g.index)+1:g.index+1) : 'REF'}</span><h3 id="technique-${g.index}" dir="auto">${esc(g.name)}</h3></div><p class="section-intro">${esc(g.techniqueAnalysis?.principle || g.intro)}</p></div><div class="section-meta"><span class="section-count">${g.cards.length} ${g.index==='support'?'מאמר':g.cards.length===1?'דוגמה':'דוגמאות'}</span>${editor.groupControls(g)}</div></header>${techniqueHTML(g)}${subcategoryNav}${state.subcategory?'':linksHTML(g)}<div class="example-grid" data-sort-container="cards" data-sort-group="${g.index}">${shown.map((c,i)=>cardHTML(c,g,i)).join('')}</div>${more}</section>`;
  }
  function render() {
    const galleryExamples = allCards().length;
    $('#technique-count').textContent = catalog.length;
    $('#sidebar-count').textContent = catalog.length;
    $('#example-count').textContent = galleryExamples.toLocaleString('he-IL');
    $('#scan-status').textContent = '✓ הספירה כוללת מודעות, דוגמאות לימוד וטיפים';
    const navScroll=$('#technique-nav').scrollTop;
    const navScrollInline=$('#technique-nav').scrollLeft;
    const selected=catalog.concat(supportGroup()).find(g=>String(g.index)===state.technique);
    document.body.classList.toggle('category-view',!!selected);
    $('#collection-title').textContent=selected?.name||editor.collectionTitle();
    $('#collection-eyebrow').textContent=selected?'EXPLORING THE METHOD':'THE COLLECTION';
    $('#back-to-collection').hidden=!selected;
    const filtered = getFilteredGroups();
    visibleCards = [...new Map(filtered.flatMap(g => g.cards).map(c=>[c.id,c])).values()];
    renderNav();
    $('#technique-nav').scrollTop=navScroll;
    $('#technique-nav').scrollLeft=navScrollInline;
    const techniqueTotal = filtered.filter(g=>g.index !== 'support').length;
    const isVisualCollection=selected&&(selected.index===1000100000||selected.name.trim().toLowerCase()==='cool concept visuals');
    const collectionLabel = isVisualCollection?'קטגוריית השראה':techniqueTotal ? `${techniqueTotal} ${techniqueTotal === 1 ? 'טכניקה' : 'טכניקות'}` : (visibleCards.length ? 'טיפים של מישה' : 'אין תוצאות');
    const linkCount=filtered.reduce((n,g)=>n+(g.links?.length||0),0);
    $('#results-count').textContent = `${visibleCards.length} ${visibleCards.length === 1 ? 'פריט' : 'פריטים'} · ${collectionLabel}${linkCount?' · '+linkCount+(linkCount===1?' קישור':' קישורים'):''}`;
    $('#reset-filters').hidden = state.technique === 'all' && !state.brand && !state.query;
    $('#gallery').innerHTML = filtered.length ? filtered.map(groupHTML).join('') : `<div class="empty-state"><span class="asterisk" aria-hidden="true">✳</span><h3>לא נמצאו דוגמאות בחיפוש הזה.</h3><p>אפשר לנסות מותג אחר, לקצר את החיפוש או לחזור לכל האוסף.</p><button class="primary-button" data-reset>חזרה לכל האוסף <span aria-hidden="true">↗</span></button></div>`;
    syncBulk();
  }
  function syncBulk(){
    $('#gallery-bulk-bar').hidden=bulkSelected.size===0;$('#gallery-bulk-count').textContent=`${bulkSelected.size} נבחרו`;
    $('#gallery-bulk-edit').disabled=!bulkSelected.size;$('#gallery-bulk-clear').disabled=!bulkSelected.size;
    document.querySelectorAll('[data-bulk-id]').forEach(box=>{box.checked=bulkSelected.has(box.dataset.bulkId);box.closest('.example-card').classList.toggle('bulk-selected',box.checked);});
  }
  $('#gallery-bulk-clear').addEventListener('click',()=>{bulkSelected.clear();bulkAnchor=null;syncBulk();});
  $('#gallery-bulk-remove').addEventListener('click',()=>{try{const stored=JSON.parse(localStorage.getItem(HIDDEN_KEY)||'[]'),next=new Set(Array.isArray(stored)?stored:[]);for(const id of bulkSelected)next.add(id);localStorage.setItem(HIDDEN_KEY,JSON.stringify([...next]));hiddenIds=next;}catch{notify('לא ניתן לשמור את השינוי בדפדפן.');return;}const count=bulkSelected.size;bulkSelected.clear();bulkAnchor=null;refreshEditedView();renderHiddenItems();notify(`${count} מודעות הוסרו מהגלריה. אפשר לשחזר אותן ברשימת התמונות שהוסרו.`);});
  $('#gallery-bulk-all').addEventListener('click',()=>{document.querySelectorAll('[data-bulk-id]').forEach(box=>bulkSelected.add(box.dataset.bulkId));syncBulk();});
  $('#gallery').addEventListener('click',e=>{const box=e.target.closest('[data-bulk-id]');if(!box)return;const ids=[...new Set([...document.querySelectorAll('[data-bulk-id]')].map(x=>x.dataset.bulkId))],id=box.dataset.bulkId;if(e.shiftKey&&bulkAnchor&&ids.includes(bulkAnchor)){const a=ids.indexOf(bulkAnchor),b=ids.indexOf(id);for(const item of ids.slice(Math.min(a,b),Math.max(a,b)+1))box.checked?bulkSelected.add(item):bulkSelected.delete(item);}else box.checked?bulkSelected.add(id):bulkSelected.delete(id);bulkAnchor=id;syncBulk();});
  const bulkDialog=$('#gallery-bulk-dialog');
  $('#gallery-bulk-edit').addEventListener('click',()=>{$('#gallery-bulk-dialog-count').textContent=`${bulkSelected.size} מודעות נבחרו. בחרו קטגוריה אחת או יותר.`;$('#gallery-bulk-categories').innerHTML=catalog.map(g=>`<label data-bulk-category-name="${esc(g.name.toLocaleLowerCase('he'))}"><input type="checkbox" name="bulk-category" value="${esc(g.index)}"><span dir="auto">${esc(g.name)}</span></label>`).join('');$('#gallery-bulk-search').value='';$('#gallery-bulk-error').textContent='';$('#gallery-bulk-form').elements['bulk-action'].value='add';bulkDialog.showModal();});
  $('#gallery-bulk-search').addEventListener('input',e=>{const term=e.target.value.trim().toLocaleLowerCase('he');document.querySelectorAll('[data-bulk-category-name]').forEach(row=>row.hidden=!row.dataset.bulkCategoryName.includes(term));});
  for(const id of ['gallery-bulk-close','gallery-bulk-close-bottom'])$(`#${id}`).addEventListener('click',()=>bulkDialog.close());
  $('#gallery-bulk-form').addEventListener('submit',e=>{e.preventDefault();const chosen=[...e.target.querySelectorAll('input[name="bulk-category"]:checked')].map(box=>Number(box.value));if(!chosen.length){$('#gallery-bulk-error').textContent='יש לבחור לפחות קטגוריה אחת.';return;}try{const latest=JSON.parse(localStorage.getItem(LOCAL_CARD_KEY)||'{}');for(const id of bulkSelected){const existing=Array.isArray(latest[id]?.categories)?latest[id].categories:catalog.filter(g=>g.cards.some(c=>c.id===id)).map(g=>g.index);latest[id]={...(latest[id]||{}),categories:e.target.elements['bulk-action'].value==='replace'?chosen:[...new Set([...existing,...chosen])]};}localStorage.setItem(LOCAL_CARD_KEY,JSON.stringify(latest));localCardEdits=latest;}catch{$('#gallery-bulk-error').textContent='לא ניתן לשמור את השינוי בדפדפן.';return;}const count=bulkSelected.size;bulkSelected.clear();bulkAnchor=null;bulkDialog.close();refreshEditedView();notify(`השיוך נשמר עבור ${count} מודעות.`);});
  async function loadLargeImage(card, pageNumber = 1) {
    const page = card.pages?.[pageNumber-1] || card;
    const key = card.id+':'+pageNumber;
    const status = $('#image-status');
    $('#example-image').src = page.thumbnail;
    $('#example-image').width = page.width;
    $('#example-image').height = page.height;
    status.textContent = 'טוען תצוגה מוגדלת…';
    status.hidden = false;
    try {
      let src = imageCache.get(key);
      if (!src) {
        src = page.image;
        const probe = new Image(); probe.src = src; await probe.decode();
        imageCache.set(key, src);
        if (imageCache.size > 8) imageCache.delete(imageCache.keys().next().value);
      }
      if (activeCard?.id !== card.id || activePage !== pageNumber) return;
      $('#example-image').src = src;
      status.hidden = true;
    } catch {
      if (activeCard?.id !== card.id || activePage !== pageNumber) return;
      status.textContent = 'מוצגת תצוגה מקדימה. המקור המלא זמין בקישור ל־Drive.';
    }
  }
  function reset() {
    Object.assign(state, {technique:'all',brand:'',query:'',subcategory:''});
    $('#search').value = ''; $('#brand-filter').value = '';
    render(); updateURL();
  }
  const localEditFields=[['title','כותרת'],['brand','מותג'],['observation','מה רואים'],['message','המסר וההבטחה'],['mechanism','איך הרעיון בנוי'],['decode','רגע הפענוח'],['execution','החלטות הביצוע'],['takeaway','מה לוקחים לבריף הבא'],['visibleText','הטקסט במודעה'],['note','הערות וייחוס']];
  const localEditDialog=$('#local-card-edit');
  document.addEventListener('click',e=>{
    if(e.target.closest('#local-card-open')&&activeCard){
      const c=activeCard;$('#local-card-edit-title').textContent='עריכת מודעה: '+c.title;
      $('#local-card-fields').innerHTML=localEditFields.map(([key,label])=>`<label class="local-edit-field"><span>${label}</span><textarea name="${key}" rows="${key==='title'||key==='brand'?1:3}" ${key==='title'?'required':''}>${esc(c[key]||'')}</textarea></label>`).join('');
      const memberships=catalog.filter(g=>g.cards.some(card=>card.id===c.id)).map(g=>g.index);
      $('#local-card-categories').hidden=isTip(c);
      $('#local-category-list').innerHTML=catalog.map(g=>`<label><input type="checkbox" name="categories" value="${esc(g.index)}" ${memberships.includes(g.index)?'checked':''}><span>${esc(g.name)}</span></label>`).join('');
      $('#local-card-error').textContent='';localEditDialog.showModal();
    }
    if(e.target.closest('#local-add-category')){window.AtlasCategories.create(catalog,category=>{baseCatalog.groups.push(category);catalog.push(category);$('#local-category-list').insertAdjacentHTML('beforeend',`<label><input type="checkbox" name="categories" value="${category.index}" checked><span>${esc(category.name)}</span></label>`);});}
    if(e.target.closest('#local-card-cancel,#local-card-cancel-bottom'))localEditDialog.close();
  });
  $('#local-card-form').addEventListener('submit',e=>{
    e.preventDefault();if(!activeCard)return;
    const fields=Object.fromEntries(localEditFields.map(([key])=>[key,e.target.elements[key].value.trim()]));
    const categories=[...e.target.querySelectorAll('input[name=categories]:checked')].map(input=>Number(input.value));
    if(!isTip(activeCard)&&!categories.length){$('#local-card-error').textContent='יש לבחור לפחות קטגוריה אחת.';return;}
    const id=activeCard.id,next={...localCardEdits,[id]:{fields,...(!isTip(activeCard)?{categories}:{})}};
    try{localStorage.setItem(LOCAL_CARD_KEY,JSON.stringify(next));}catch{$('#local-card-error').textContent='השמירה נכשלה. השינויים לא נשמרו בדפדפן.';return;}
    localCardEdits=next;localEditDialog.close();refreshEditedView();notify('השינויים נשמרו בדפדפן הזה.');
  });
  function openCard(id) {
    const card = allCards().find(c => c.id === id) || (()=>{const data=editor.apply(baseCatalog);return data.groups.flatMap(g=>g.cards).concat(data.supportingMaterials||[]).find(c=>c.id===id);})();
    if (!card) return;
    activeCard = card;
    adDialog.classList.toggle('is-article',isTip(card));
    activePage = 1;
    const group = groupFor(card);
    const position = visibleCards.findIndex(c => c.id === card.id);
    $('#dialog-position').textContent = position < 0 ? 'CREATIVE INDEX' : `${pad(position + 1)} / ${visibleCards.length}`;
    $('#prev-example').disabled = position <= 0;
    $('#next-example').disabled = position < 0 || position >= visibleCards.length - 1;
    $('.example-technique', adDialog).textContent = catalog.filter(g=>g.cards.some(c=>c.id===card.id)).map(g=>g.name).join(' · ') || group.name;
    $('.example-brand', adDialog).textContent = isTip(card)?'רעיון ואינפוגרפיקה: '+card.brand+' · מאמר בהשראת הטיפ':card.brand;
    $('#example-title').textContent = card.title;
    const fields = analysisEntries(card);
    let html = fields.map(([num,title,content]) => `<section class="analysis-section"><h3><span class="mono">${num}</span>${title}</h3><p>${esc(content)}</p></section>`).join('');
    if (card.takeaway) html += `<section class="creative-takeaway"><h3>${isTip(card)?card.articleHeadings.takeaway:'מה לוקחים לבריף הבא'}</h3><p>${esc(card.takeaway)}</p></section>`;
    if (card.visibleText && !isTip(card)) html += `<blockquote class="example-quote" dir="auto">${esc(card.visibleText)}</blockquote>`;
    const notes = [];
    if (card.brandStatus === 'filename') notes.push('זיהוי המותג מבוסס על שם הקובץ באוסף.');
    if (card.brandStatus === 'unidentified') notes.push('זהות המפרסם אינה מזוהה בוודאות במקור.');
    if (card.note) notes.push(card.note);
    if (card.pages?.length > 1) notes.push(`לקובץ המקור ${card.pages.length} עמודים. אפשר לעבור ביניהם בתמונה.`);
    if (notes.length) html += `<p class="example-note">${esc(notes.join(' '))}</p>`;
    if (card.externalSources?.length) html += `<section class="analysis-section"><h3>מקורות להרחבה</h3><ul class="example-sources">${card.externalSources.filter(s => sourceLink(s.url)).map(s => `<li><a href="${esc(sourceLink(s.url))}" target="_blank" rel="noopener">${esc(s.label)} ↗</a></li>`).join('')}</ul></section>`;
    $('#example-sections').innerHTML = `<button type="button" class="local-edit-open" id="local-card-open">✎ עריכת טקסט וקטגוריות</button>` + html;
    $('.analysis-caption',adDialog).textContent=card.unverifiedPublication?'דוגמת לימוד ממצגות דוד אביטל. פרסום וייחוס לא אומתו.':card.supplemental?'דוגמה שנוספה ממצגות דוד אביטל. הניתוח הוא פרשנות.':isTip(card)?'מאמר קצר בהשראת הטיפ והאינפוגרפיקה של מישה.':'קריאה חזותית של הדוגמה במסגרת המיון המקורי.';
    $('#source-link').hidden = !card.sourceUrl;
    $('#source-link').href = card.sourceUrl || '#';
    $('#source-link').textContent=isTip(card)?'לאינפוגרפיקה המקורית ↗':'למקור ב־Drive ↗';
    $('#copy-analysis').textContent=isTip(card)?'העתקת המאמר':'העתקת הניתוח';
    $('#source-pages').hidden = !(card.pages?.length > 1);
    $('#page-select').innerHTML = (card.pages || [card]).map((p,i)=>`<option value="${i+1}">עמוד ${i+1} מתוך ${card.pages?.length || 1}</option>`).join('');
    loadLargeImage(card);
    $('#example-image').alt = isTip(card)?card.visibleText:card.observation;
    adDialog.classList.remove('image-expanded');
    $('#zoom-image span').textContent = 'תמונה מלאה';
    $('#zoom-image').setAttribute('aria-label','הגדלת התמונה');
    $('.example-analysis', adDialog).scrollTop = 0;
    $('.example-dialog-body', adDialog).scrollTop = 0;
    if (!adDialog.open) { adDialog.showModal(); document.body.classList.add('modal-open'); $('#close-example').focus(); }
  }
  function nextCard(delta) {
    if (!activeCard) return;
    const idx = visibleCards.findIndex(c => c.id === activeCard.id);
    if (visibleCards[idx + delta]) openCard(visibleCards[idx + delta].id);
  }
  async function copy(text) {
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(text);
      else {
        const t = document.createElement('textarea'); t.value = text;
        t.style.cssText = 'position:fixed;left:-9999px;top:0';
        const host = adDialog.open ? adDialog : aboutDialog.open ? aboutDialog : document.body;
        host.appendChild(t); t.select(); if (!document.execCommand('copy')) throw Error('copy'); t.remove();
      }
      notify('הטקסט הועתק');
    } catch { notify('ההעתקה אינה זמינה בדפדפן הזה'); }
  }
  document.addEventListener('click', e => {
    const hide=e.target.closest('[data-hide-gallery]'),restore=e.target.closest('[data-restore-gallery]');if(hide||restore){setHidden(hide?.dataset.hideGallery||restore.dataset.restoreGallery,!!hide);return;}
    const linkButton=e.target.closest('[data-copy-link]');
    if(linkButton){const link=catalog.flatMap(g=>g.links||[]).find(l=>l.id===linkButton.dataset.copyLink);if(link)return copy(link.url);}
    const cardButton = e.target.closest('[data-example]');
    if (cardButton) return openCard(cardButton.dataset.example);
    const densityButton=e.target.closest('button[data-density]');
    if(densityButton){applyDensity(densityButton.dataset.density);render();return;}
    const subcategory=e.target.closest('[data-subcategory]');
    if(subcategory){state.technique='0';state.subcategory=subcategory.dataset.subcategory==='subversion'?'חתרנות פרסומית':'';render();updateURL();return;}
    const technique = e.target.closest('[data-technique]');
    if (technique) {
      state.technique = technique.dataset.technique;
      state.subcategory = '';
      clearTimeout(searchTimer);
      state.query='';state.brand='';$('#search').value='';$('#brand-filter').value='';
      render(); updateURL();
      $('#collection').scrollIntoView({behavior:'smooth',block:'start'});
      const active = $(`[data-technique="${state.technique}"]`);
      if (window.innerWidth <= 850) active.scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});
      return;
    }
    if (e.target.closest('[data-reset]')) return reset();
    if (e.target.closest('.about-trigger')) { aboutDialog.showModal(); document.body.classList.add('modal-open'); }
  });
  let searchTimer;
  let resizeTimer,lastOverviewLimit=0;
  new ResizeObserver(()=>{
    clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{
      const next=overviewLimit();
      if(catalog.length&&state.technique==='all'&&next!==lastOverviewLimit){lastOverviewLimit=next;render();}
    },150);
  }).observe($('.catalog-main'));
  $('#search').addEventListener('input', e => {clearTimeout(searchTimer); searchTimer = setTimeout(() => {state.query = e.target.value;render();updateURL();},120);});
  $('#brand-filter').addEventListener('change', e => {state.brand = e.target.value;render();updateURL();});
  $('#reset-filters').addEventListener('click', reset);
  $('#close-example').addEventListener('click', () => adDialog.close());
  $('#close-about').addEventListener('click', () => aboutDialog.close());
  $('#prev-example').addEventListener('click', () => nextCard(-1));
  $('#next-example').addEventListener('click', () => nextCard(1));
  $('#zoom-image').addEventListener('click', () => {const on = adDialog.classList.toggle('image-expanded');$('#zoom-image span').textContent = on ? 'חזרה לניתוח' : 'תמונה מלאה';$('#zoom-image').setAttribute('aria-label',on ? 'חזרה לניתוח' : 'הגדלת התמונה');});
  $('#copy-analysis').addEventListener('click', () => {
    if (!activeCard) return;
    const c = activeCard, g = groupFor(c);
    const caveats=[c.brandStatus==='filename'?'זיהוי המותג מבוסס על שם הקובץ באוסף.':'',c.brandStatus==='unidentified'?'זהות המפרסם אינה מזוהה בוודאות במקור.':'',c.note].filter(Boolean).join(' ');
    const references=(c.externalSources||[]).map(source=>`${source.label}: ${source.url}`).join('\n');
    copy(`${g.name}\n${c.title} | ${c.brand}\n\n${analysisEntries(c).map(([,title,text])=>title+'\n'+text).join('\n\n')}\n\n${isTip(c)?c.articleHeadings.takeaway:'מה לוקחים לבריף הבא'}\n${c.takeaway}\n${caveats ? '\n'+caveats+'\n' : ''}\nמקור: ${c.sourceUrl}${references ? '\n\nמקורות לבדיקה נוספת\n'+references : ''}`);
  });

  $('#page-select').addEventListener('change',e=>{activePage=Number(e.target.value);loadLargeImage(activeCard,activePage);});
  [adDialog, aboutDialog].forEach(d => {
    d.addEventListener('close', () => {if (!adDialog.open && !aboutDialog.open) document.body.classList.remove('modal-open');});
    d.addEventListener('click', e => {if (e.target !== d) return;const r = d.getBoundingClientRect();if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)d.close();});
  });
  document.addEventListener('keydown', e => {
    if ($('#edit-dialog')?.open) return;
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
    if (e.key === '/' && !adDialog.open && !aboutDialog.open && !typing) {e.preventDefault();$('#search').focus();}
    if (adDialog.open && !typing) {if(e.key === 'ArrowLeft')nextCard(1);if(e.key === 'ArrowRight')nextCard(-1);}
  });
  Promise.all([fetch('catalog.json?v=6',{cache:'no-cache'}).then(r => {if(!r.ok)throw Error('catalog');return r.json();}), fetch('creative-generator-overview.txt',{cache:'no-cache'}).then(r => r.ok ? r.text() : ''),fetch('review-candidates.json',{cache:'no-store'}).then(r=>r.ok?r.json():[]).catch(()=>[]),fetch('brand-export-review.json',{cache:'no-store'}).then(r=>r.ok?r.json():[]).catch(()=>[])]).then(async ([data,text,reviewCandidates,brandImports]) => {
    reviewCandidates=reviewCandidates.concat(brandImports);
    window.ImageReviewStore?.read();try{localCardEdits=JSON.parse(localStorage.getItem(LOCAL_CARD_KEY)||'{}')}catch{}
    data.groups=withLessonAdditions(window.AtlasCategories.merge(data.groups,true));
    try{const uploads=await window.AtlasUploads.all();data.groups=data.groups.map(g=>({...g,cards:g.cards.concat(uploads.filter(c=>String(c.techniqueIndex)===String(g.index)))}));}catch(error){console.error('Unable to load uploaded images',error);}
    const existingIds=new Set(data.groups.flatMap(g=>g.cards.map(c=>c.id)));
    let queue={};try{queue=JSON.parse(localStorage.getItem('misha-atlas-unassigned-v1')||'{}')}catch{}
    const candidateIds=new Set(reviewCandidates.map(c=>c.id));reviewCandidates=reviewCandidates.concat(Object.values(queue).filter(c=>!candidateIds.has(c.id)));
    const approved=window.ImageReviewStore?.approvedCards(reviewCandidates,data.groups).filter(c=>!existingIds.has(c.id))||[];
    data.groups=data.groups.map(g=>({...g,cards:g.cards.concat(approved.filter(c=>c.techniqueIndex===g.index))}));
    baseCatalog=data;data=await editor.init(data,{notify,onChange:refreshEditedView});
    window.AtlasManagementData=()=>applyLocalCardEdits(editor.apply(baseCatalog));window.dispatchEvent(new Event('atlas-management-ready'));
    data=visibleGallery(applyLocalCardEdits(data));catalog = data.groups;
    supporting = data.supportingMaterials || [];
    renderHiddenItems();
    overview = text;
    $('#about-text').innerHTML = text.split(/\n\s*\n/).slice(1).map(p => `<p>${esc(p)}</p>`).join('');
    if(data.inventory){
      const inv=data.inventory;
      $('#inventory-details').hidden=false;
      $('#inventory-summary').textContent='פירוט המלאי המקורי בתיקיית DONE';
      $('#inventory-breakdown').innerHTML=`<dl><div><dt>קובצי תמונה</dt><dd>${inv.imageFiles}</dd></div><div><dt>מסמכי PDF</dt><dd>${inv.pdfFiles}</dd></div><div><dt>קיצורי דרך לאתרים</dt><dd>${inv.shortcutFiles}</dd></div></dl><p>במועד הבדיקה המקורית נמנו ${inv.techniqueSources} מקורות בטכניקות ואינפוגרפיקה אחת של מישה. נתונים אלה אינם כוללים תוספות מאוחרות יותר לגלריה. שני קישורי ההשראה משויכים לטכניקות המתאימות ונפתחים ישירות באתר המקור:</p><ul>${inv.excluded.map(f=>`<li><a href="${esc(f.url)}" target="_blank" rel="noopener" dir="auto">${esc(f.title||f.name)}</a><small><a href="?technique=${f.techniqueIndex}#collection">${esc(f.technique)}</a></small></li>`).join('')}</ul><p class="inventory-date">המלאי נבדק ב־${new Intl.DateTimeFormat('he-IL',{timeZone:'Asia/Jerusalem'}).format(new Date(inv.checkedAt))}</p>`;
    }
    const brands = [...new Set(catalog.flatMap(g=>g.cards.concat(g.links||[])).filter(c=>c.brand).map(c=>brandGroup(c.brand)))].sort((a,b)=>a.localeCompare(b,'he'));
    $('#brand-filter').innerHTML = '<option value="">כל המותגים</option>' + brands.map(b => `<option value="${esc(b)}">${esc(b)}</option>`).join('');
    const params = new URLSearchParams(location.search);
    if(data.techniqueAliases?.[params.get('technique')]!==undefined)params.set('technique',data.techniqueAliases[params.get('technique')]);
    if(catalog.some(g => String(g.index) === params.get('technique')) || (supporting.length && params.get('technique') === 'support'))state.technique=params.get('technique');
    if(state.technique==='0'&&params.get('subcategory')==='subversion')state.subcategory='חתרנות פרסומית';
    if(brands.includes(brandGroup(params.get('brand'))))state.brand=brandGroup(params.get('brand'));
    state.query=params.get('q') || '';
    $('#search').value=state.query;$('#brand-filter').value=state.brand;
    render();
    if(params.get('example'))openCard(params.get('example'));
  }).catch(() => {$('#gallery').innerHTML='<div class="empty-state"><h3>האוסף לא נטען.</h3><p>אפשר לרענן את העמוד ולנסות שוב.</p><button class="primary-button" onclick="location.reload()">טעינה מחדש</button></div>';$('#results-count').textContent='טעינת האוסף לא הושלמה';});
})();
