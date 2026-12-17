(() => {
  'use strict';
  const $=s=>document.querySelector(s), esc=(s='')=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const clone=x=>JSON.parse(JSON.stringify(x));
  const DRAFT_KEY='misha-atlas-editor-draft-v1';
  const groupFields=[['displayName','שם בתצוגה'],['principle','ההסבר שמתחת לכותרת'],['recipe','שלבי יצירת הרעיון','list'],['viewerRole','מה הצופה משלים'],['copyRole','תפקיד הקופי'],['craft','החלטות הביצוע'],['variations','וריאציות של המהלך','list'],['whenToUse','מתי כדאי להשתמש','list'],['pitfalls','איפה הרעיון עלול להתפספס','list'],['originalityRules','איך יוצרים רעיון חדש','list'],['creativePrompt','שאלה לבריף הבא']];
  const cardFields=[['title','כותרת'],['brand','מותג'],['observation','מה רואים'],['message','המסר וההבטחה'],['mechanism','איך הרעיון בנוי'],['decode','רגע הפענוח'],['execution','החלטות הביצוע'],['takeaway','מה לוקחים לבריף הבא'],['visibleText','הטקסט שמופיע במודעה'],['note','הערות וייחוס']];
  const tipFields=[['title','כותרת המאמר'],['brand','יוצר האינפוגרפיקה'],['observation','פתיחה'],['message','הומור'],['mechanism','אוכל'],['decode','סכנה'],['execution','סקס'],['takeaway','איך עובדים עם זה?']];
  const siteFields=[['heroTitle','כותרת ראשית'],['heroDescription','תיאור הגלריה'],['collectionTitle','כותרת האוסף'],['projectTitle','כותרת המעבר לבריף'],['projectDescription','תיאור המעבר לבריף'],['detailsLabel','כותרת פירוק הטכניקה']];
  const siteSelectors={heroTitle:'#hero-title',heroDescription:'.hero-description',collectionTitle:'.collection-heading h2',projectTitle:'.project-strip h2',projectDescription:'.project-strip p'};
  let base,notify=()=>{},onChange=()=>{},saved={},draft={},revision=0,admin=false,available=false,editing=false,preview=false,saving=false,editTarget=null;
  const undoStack=[],redoStack=[];
  const canEdit=()=>admin&&available&&editing&&!preview&&!saving;
  const grip='<svg viewBox="0 0 16 24" aria-hidden="true"><g fill="currentColor"><circle cx="5" cy="5" r="1.6"/><circle cx="11" cy="5" r="1.6"/><circle cx="5" cy="12" r="1.6"/><circle cx="11" cy="12" r="1.6"/><circle cx="5" cy="19" r="1.6"/><circle cx="11" cy="19" r="1.6"/></g></svg>';
  const defaults={},originalHTML={};
  function migrate(content){
    const value=clone(content);
    for(const [oldId,newId] of Object.entries(base.techniqueAliases||{})){
      if(value.order)value.order=[...new Set(value.order.map(id=>String(id)===oldId?newId:id))];
      if(value.groups)delete value.groups[oldId];
      if(value.cardOrder?.[oldId]){
        value.cardOrder[newId]=[...new Set([...(value.cardOrder[newId]||[]),...value.cardOrder[oldId]])];
        delete value.cardOrder[oldId];
      }
    }
    if(value.order){const valid=new Set(base.groups.map(g=>g.index));value.order=value.order.filter(id=>valid.has(id));for(const g of base.groups)if(!value.order.includes(g.index))value.order.push(g.index);}
    if(value.cardOrder){const validByGroup=new Map(base.groups.map(g=>[String(g.index),new Set(g.cards.map(c=>c.id))]));const moved=[];for(const [id,order] of Object.entries(value.cardOrder)){const valid=validByGroup.get(id);if(!valid){delete value.cardOrder[id];continue;}for(const card of order)if(!valid.has(card)&&validByGroup.get('31')?.has(card))moved.push(card);value.cardOrder[id]=order.filter(card=>valid.has(card));}if(moved.length)value.cardOrder['31']=[...new Set([...(value.cardOrder['31']||[]),...moved])];}
    return value;
  }
  const dirty=()=>JSON.stringify(saved)!==JSON.stringify(draft);
  function status(message,isError=false){const el=$('#editor-status');if(el){el.textContent=message;el.classList.toggle('error',isError);}}
  function persist(){try{if(dirty())localStorage.setItem(DRAFT_KEY,JSON.stringify({revision,content:draft}));else localStorage.removeItem(DRAFT_KEY);}catch{}}
  function changed(){persist();onChange();toolbar();}
  function edit(change){if(!canEdit())return;undoStack.push(clone(draft));if(undoStack.length>40)undoStack.shift();redoStack.length=0;change();changed();}
  function historyStep(back){if(!canEdit())return;const source=back?undoStack:redoStack,target=back?redoStack:undoStack;if(!source.length)return;target.push(clone(draft));draft=source.pop();changed();notify(back?'הפעולה האחרונה בוטלה':'הפעולה הוחזרה');}
  function toolbar(){
    document.body.classList.toggle('editing',editing&&!preview);
    $('#editor-toolbar').hidden=!editing||preview;
    $('#editor-toggle').hidden=!admin;
    $('#editor-toggle').disabled=!available;
    $('#editor-toggle').textContent=preview?'חזרה לאדמין':editing?'סיום עריכה':'מצב עריכה';
    $('#viewer-role').textContent=preview?'תצוגת אורח':admin?'אדמין':'מנהל מקומי';
    $('#editor-save').disabled=!dirty()||saving;
    $('#editor-discard').disabled=!dirty()||saving;
    $('#editor-undo').disabled=!undoStack.length||saving;
    $('#editor-redo').disabled=!redoStack.length||saving;
    $('#editor-toolbar').classList.toggle('has-changes',dirty());
    if(!saving)status(dirty()?'יש שינויים שלא נשמרו':'כל השינויים שמורים');
  }
  function apply(data){
    const view=clone(data),order=draft.order||view.groups.map(g=>g.index);
    view.groups.sort((a,b)=>order.indexOf(a.index)-order.indexOf(b.index));
    for(const g of view.groups){
      const patch=draft.groups?.[g.index]||{};
      g.originalName=g.name;
      if(patch.displayName!==undefined)g.name=patch.displayName;
      for(const [k,v] of Object.entries(patch))if(k!=='displayName')g.techniqueAnalysis[k]=v;
      const cardOrder=draft.cardOrder?.[g.index]||[];
      if(cardOrder.length)g.cards.sort((a,b)=>{const ai=cardOrder.indexOf(a.id),bi=cardOrder.indexOf(b.id);return (ai<0?1e6:ai)-(bi<0?1e6:bi);});
      for(const c of g.cards)Object.assign(c,draft.cards?.[c.id]||{});
    }
    for(const c of view.supportingMaterials||[])Object.assign(c,draft.cards?.[c.id]||{});
    for(const [key,selector] of Object.entries(siteSelectors)){
      const el=$(selector);if(!el)continue;
      if(draft.site?.[key]!==undefined)el.textContent=draft.site[key];else if(originalHTML[key]!==undefined)el.innerHTML=originalHTML[key];
    }
    return view;
  }
  function groupOrder(){return draft.order||base.groups.map(g=>g.index);}
  function reorder({kind,id,group,target,edge}){
    if(!canEdit())return false;
    const order=kind==='group'?groupOrder():apply(base).groups.find(g=>g.index===Number(group))?.cards.map(c=>c.id);
    if(!order)return false;
    const next=window.AtlasSort.moveRelative(order,id,target,edge);
    if(JSON.stringify(order)===JSON.stringify(next))return false;
    edit(()=>{if(kind==='group')draft.order=next;else(draft.cardOrder??={})[group]=next;});return true;
  }
  function handle(label){return `<button type="button" class="sort-handle" data-sort-handle data-sort-label="${esc(label)}" aria-label="שינוי סדר: ${esc(label)}" aria-describedby="sort-help" aria-pressed="false" title="גררו לשינוי הסדר. במקלדת: רווח ואז חצים">${grip}</button>`;}
  function navItem(g,html){
    if(!editing||preview)return html;
    return `<div class="nav-edit-row" data-sort-kind="group" data-sort-id="${g.index}">${html}${handle(g.name)}</div>`;
  }
  function groupControls(g){return editing&&!preview&&typeof g.index==='number'?`<button class="edit-button" data-edit-group="${g.index}">✎ עריכת הטכניקה</button>`:'';}
  function cardControls(c,g,inGallery=false){
    if(!editing||preview)return '';
    return `<div class="card-edit-controls"><button class="edit-button" data-edit-card="${esc(c.id)}">✎ ${c.contentType==='creative-tip'?'עריכת המאמר':'עריכת המודעה'}</button>${inGallery&&typeof g.index==='number'?handle(c.title):''}</div>`;
  }
  function cardAttributes(c,g){return editing&&!preview&&typeof g.index==='number'?` data-sort-kind="card" data-sort-id="${esc(c.id)}" data-sort-group="${g.index}"`:'';}
  function openEdit(kind,id){
    if(!canEdit())return;
    const view=apply(base);let values,fields,title;
    if(kind==='groups'){
      const g=view.groups.find(g=>g.index===Number(id));if(!g)return;
      values={displayName:g.name,...g.techniqueAnalysis};fields=groupFields;title='עריכת הטכניקה: '+g.name;
    }else if(kind==='cards'){
      values=view.groups.flatMap(g=>g.cards).concat(view.supportingMaterials||[]).find(c=>c.id===id);if(!values)return;
      fields=values.contentType==='creative-tip'?tipFields:cardFields;title=(values.contentType==='creative-tip'?'עריכת מאמר: ':'עריכת מודעה: ')+values.title;
    }else{values={...defaults,...draft.site};fields=siteFields;title='עריכת טקסטים בעמוד';}
    editTarget={kind,id,fields};
    $('#edit-title').textContent=title;
    $('#edit-fields').innerHTML=fields.map(([key,label,type])=>`<label class="edit-field" for="edit-field-${key}"><span>${label}</span>${type==='list'?'<small>כל שורה היא פריט נפרד</small>':''}<textarea id="edit-field-${key}" aria-label="${label}" name="${key}" rows="${['title','brand','displayName','detailsLabel','heroTitle'].includes(key)?2:4}" maxlength="${['title','brand','displayName','detailsLabel','heroTitle'].includes(key)?400:12000}" ${['title','brand','displayName','detailsLabel','heroTitle','recipe'].includes(key)?'required':''}>${esc(type==='list'?(values[key]||[]).join('\n'):values[key]||'')}</textarea></label>`).join('');
    $('#edit-dialog').showModal();
  }
  async function save(){
    if(!admin||!dirty()||saving)return;
    saving=true;toolbar();status('שומר את השינויים באתר…');
    try{
      const r=await fetch('/api/content',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({revision,content:draft})});
      const result=await r.json();if(!r.ok)throw Error(result.error||'השמירה נכשלה');
      saved=clone(result.content);draft=clone(saved);revision=result.revision;persist();onChange();notify('השינויים נשמרו באתר');
      saving=false;toolbar();status('נשמר באתר. השינויים זמינים גם לאורחים.');
    }catch(error){saving=false;toolbar();status(error.message,true);}
  }
  async function init(data,options){
    base=data;notify=options.notify;onChange=options.onChange;
    for(const [key,selector] of Object.entries(siteSelectors)){defaults[key]=$(selector)?.innerText||'';originalHTML[key]=$(selector)?.innerHTML||'';}
    defaults.detailsLabel='פירוק הטכניקה ושיטת העבודה';
    const result=await Promise.allSettled([Promise.reject(),fetch('published-content.json',{cache:'no-cache'}).then(r=>r.ok?r.json():Promise.reject())]);
    if(result[0].status==='fulfilled')admin=result[0].value.isAdmin===true;
    if(result[1].status==='fulfilled'){saved=migrate(result[1].value.content);draft=clone(saved);revision=result[1].value.revision;available=true;}
    let restored=false;
    if(admin&&available){try{const pending=JSON.parse(localStorage.getItem(DRAFT_KEY)||'null');if(pending&&pending.revision===revision){draft=migrate(pending.content);restored=dirty();}}catch{}}
    toolbar();if(restored){editing=true;toolbar();status('שוחזרה הטיוטה מהדפדפן. יש לשמור כדי לפרסם אותה.');}
    window.AtlasSort.init({canEdit,onMove:reorder,announce:notify});
    if(!available){$('#editor-availability').hidden=true;}
    return apply(data);
  }
  document.addEventListener('click',event=>{
    const target=event.target.closest('button');if(!target)return;
    if(target.id==='editor-toggle'){
      if(!admin||!available)return;
      if(preview){preview=false;editing=true;}else editing=!editing;
      onChange();toolbar();return;
    }
    if(target.id==='editor-preview'){preview=true;onChange();toolbar();return;}
    if(target.id==='editor-save')return save();
    if(target.id==='editor-discard'){edit(()=>{draft=clone(saved);});return;}
    if(target.id==='editor-undo')return historyStep(true);
    if(target.id==='editor-redo')return historyStep(false);
    if(target.id==='editor-site')return openEdit('site','site');
    if(target.id==='edit-cancel')return $('#edit-dialog').close();
    if(!canEdit())return;
    if(target.dataset.editGroup!==undefined)return openEdit('groups',target.dataset.editGroup);
    if(target.dataset.editCard)return openEdit('cards',target.dataset.editCard);
  });
  document.addEventListener('submit',event=>{
    if(event.target.id!=='edit-form')return;event.preventDefault();
    if(!editTarget||!canEdit())return;
    const patch={};for(const [key,,type] of editTarget.fields){const value=event.target.elements[key].value.trim();patch[key]=type==='list'?value.split('\n').map(v=>v.trim()).filter(Boolean):value;}
    edit(()=>{if(editTarget.kind==='site')draft.site={...draft.site,...patch};else(draft[editTarget.kind]??={})[editTarget.id]=patch;});
    $('#edit-dialog').close();notify('הטיוטה עודכנה. לחצו על שמירת שינויים לפרסום.');
  });
  window.addEventListener('beforeunload',e=>{if(admin&&dirty()){e.preventDefault();e.returnValue='';}});
  window.AtlasEditor={init,apply,navItem,groupControls,cardControls,cardAttributes,collectionTitle:()=>draft.site?.collectionTitle??defaults.collectionTitle??'לכל רעיון יש שיטה.',detailsLabel:()=>draft.site?.detailsLabel||defaults.detailsLabel||'פירוק הטכניקה ושיטת העבודה'};
})();
