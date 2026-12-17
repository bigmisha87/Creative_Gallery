(() => {
 'use strict';
 const KEY='misha-atlas-custom-categories-v1';
 function read(){try{const value=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(value)?value.filter(g=>g&&Number.isSafeInteger(g.index)&&typeof g.name==='string'&&g.name.trim()):[];}catch{return [];}}
 const SETTINGS='misha-atlas-category-settings-v1';
 function settings(){try{return JSON.parse(localStorage.getItem(SETTINGS)||'{}')}catch{return {}}}
 function merge(groups,includeDeleted=false){const custom=read(),existing=new Set(groups.map(g=>String(g.index))),config=settings(),hasVisuals=[...groups,...custom].some(g=>g.name.trim().toLowerCase()==='cool concept visuals');const builtins=hasVisuals?[]:[{index:1000100000,name:'Cool Concept Visuals',cards:[],links:[],intro:'דימויים חזותיים מעניינים להשראה: רעיונות, חיבורים ומשחקים ויזואליים שלא בהכרח נוצרו כמודעות פרסומת.'}];return groups.concat(custom.filter(g=>!existing.has(String(g.index))).map(g=>({...g,cards:[],links:[],intro:'אוסף דוגמאות בקטגוריה שיצרת.'})),builtins).map(g=>{const isBenetton=g.name.trim().toLocaleLowerCase()==='united colors of benetton';return {...g,name:config.names?.[g.index]||g.name,intro:isBenetton?'מבחר קמפיינים מתקופות שונות: Benetton הפכה את שטח הפרסום לבמה לדיון בגזענות, מלחמה, דת, בריאות ושוויון. הדימויים מעוררים מחשבה ושיחה, אך גם ביקורת על שימוש בפרובוקציה ובסבל אנושי לצורך מסחרי.':g.intro,_deleted:(config.deleted||[]).map(String).includes(String(g.index))};}).filter(g=>includeDeleted||!g._deleted);}
 function create(groups,onCreated,initial=''){
  const dialog=document.createElement('dialog');dialog.className='custom-category-dialog';dialog.setAttribute('aria-labelledby','custom-category-heading');
  dialog.innerHTML='<form><h2 id="custom-category-heading">קטגוריה חדשה</h2><label>שם הקטגוריה<input name="categoryName" required maxlength="80" autocomplete="off"></label><p role="alert" class="custom-category-error"></p><div><button type="submit">יצירה ובחירה</button><button type="button" data-cancel>ביטול</button></div></form>';
  document.body.append(dialog);const input=dialog.querySelector('input'),error=dialog.querySelector('.custom-category-error');input.value=initial.trim();
  dialog.querySelector('[data-cancel]').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  dialog.querySelector('form').addEventListener('submit',e=>{e.preventDefault();const name=input.value.trim().replace(/\s+/g,' ');if(!name){error.textContent='יש להזין שם לקטגוריה.';return;}const all=merge(groups);if(all.some(g=>g.name.trim().toLocaleLowerCase('he')===name.toLocaleLowerCase('he'))){error.textContent='כבר קיימת קטגוריה בשם הזה. אפשר לבחור אותה מהרשימה.';return;}const index=Math.max(99999,...merge(groups,true).map(g=>Number.isSafeInteger(g.index)?g.index:0))+1,category={index,name};try{localStorage.setItem(KEY,JSON.stringify([...read(),category]));}catch{error.textContent='לא ניתן לשמור בדפדפן. הקטגוריה לא נוצרה.';return;}dialog.close();onCreated({...category,cards:[],links:[],intro:'אוסף דוגמאות בקטגוריה שיצרת.'});});
  dialog.showModal();input.focus();
 }
 window.AtlasCategories={merge,create,settings,SETTINGS};
})();
