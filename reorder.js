/* Shared pointer + keyboard sorting. Only the editor commits an order change. */
(() => {
  'use strict';
  const key = value => String(value);
  function moveRelative(order, id, target, edge = 'before') {
    if (key(id) === key(target) || !order.some(x => key(x) === key(id)) || !order.some(x => key(x) === key(target))) return [...order];
    const item = order.find(x => key(x) === key(id));
    const next = order.filter(x => key(x) !== key(id));
    const index = next.findIndex(x => key(x) === key(target)) + (edge === 'after' ? 1 : 0);
    next.splice(index, 0, item);
    return next;
  }
  function placement(rects, x, y, grid = false, rtl = true) {
    if (!rects.length) return null;
    if (!grid) {
      const target = rects.find(r => y < (r.top + r.bottom) / 2);
      return target ? {id: target.id, edge: 'before'} : {id: rects.at(-1).id, edge: 'after'};
    }
    const rows = [];
    for (const rect of rects) {
      let row = rows.find(row => Math.abs(row[0].top - rect.top) < 8);
      if (!row) { row = []; rows.push(row); }
      row.push(rect);
    }
    const distance = row => Math.max(row[0].top - y, 0, y - Math.max(...row.map(r => r.bottom)));
    rows.sort((a, b) => distance(a) - distance(b));
    const row = rows[0].sort((a, b) => rtl ? b.left - a.left : a.left - b.left);
    const target = row.find(r => rtl ? x > (r.left + r.right) / 2 : x < (r.left + r.right) / 2);
    return target ? {id: target.id, edge: 'before'} : {id: row.at(-1).id, edge: 'after'};
  }
  function init({canEdit, onMove, announce}) {
    let pending = null, active = null, frame = 0, suppressClick = 0;
    const items = container => [...container.querySelectorAll('[data-sort-id]')];
    const rects = container => items(container).map(el => ({id: el.dataset.sortId, ...bounds(el)}));
    function bounds(el) { const r = el.getBoundingClientRect(); return {top:r.top,bottom:r.bottom,left:r.left,right:r.right,width:r.width,height:r.height}; }
    function say(text) { const el = document.querySelector('#sort-announcement'); if (el) el.textContent = text; }
    function restoreFocus(kind, id) {
      document.querySelector(`[data-sort-kind="${kind}"][data-sort-id="${CSS.escape(key(id))}"] [data-sort-handle]`)?.focus({preventScroll:true});
    }
    function begin(item, keyboard, point) {
      const container = item.closest('[data-sort-container]');
      if (!container || !canEdit()) return;
      const handle = item.querySelector('[data-sort-handle]');
      const label = handle?.dataset.sortLabel || '';
      const marker = document.createElement('div');
      marker.className = 'sort-marker'; marker.setAttribute('aria-hidden','true');
      marker.innerHTML = '<span>שחרור כאן</span>';
      document.body.append(marker);
      active = {item,container,handle,label,keyboard,marker,kind:item.dataset.sortKind,id:item.dataset.sortId,group:item.dataset.sortGroup,grid:container.dataset.sortContainer==='cards',initialSlot:items(container).indexOf(item),rtl:getComputedStyle(container).direction==='rtl',point,slot:items(container).indexOf(item),drop:null};
      item.classList.add('sort-source'); handle?.setAttribute('aria-pressed','true');
      document.body.classList.add('is-sorting');
      if (!keyboard) {
        const ghost = document.createElement('div'); ghost.className = 'sort-ghost'; ghost.setAttribute('aria-hidden','true');
        const img = item.querySelector('img'); if (img) { const thumb = img.cloneNode(); thumb.removeAttribute('id'); ghost.append(thumb); }
        const text = document.createElement('div'); const title = document.createElement('strong'); title.textContent = label;
        const hint = document.createElement('small'); hint.textContent = active.grid ? 'סידור בתוך הטכניקה' : 'סידור הנושאים';
        text.append(title,hint); ghost.append(text); document.body.append(ghost); active.ghost = ghost;
        frame = requestAnimationFrame(tick);
      } else keyboardPlacement();
      say(`נבחר לגרירה: ${label}. השתמשו בחצים למיקום, רווח לאישור או Escape לביטול.`);
    }
    function drawMarker() {
      const a = active; if (!a) return;
      const target = items(a.container).find(el => el.dataset.sortId === a.drop?.id);
      a.marker.hidden = !target;
      if (!target) return;
      const r = bounds(target), c = bounds(a.container);
      const inset = 4;
      if (a.grid) {
        const rightEdge = a.drop.edge === 'before' ? a.rtl : !a.rtl;
        const x = rightEdge ? r.right + inset : r.left - inset;
        const top = Math.max(8,r.top), bottom = Math.min(innerHeight-8,r.bottom);
        a.marker.classList.add('vertical');
        a.marker.classList.toggle('label-left',rightEdge);
        a.marker.style.cssText = `left:${Math.min(innerWidth-8,Math.max(8,x))}px;top:${top}px;width:3px;height:${Math.max(0,bottom-top)}px`;
        a.marker.hidden = bottom <= top;
      } else {
        const wantedY = a.drop.edge === 'before' ? r.top-2 : r.bottom+2;
        const visibleTop=Math.max(c.top,0),visibleBottom=Math.min(c.bottom,innerHeight);
        const y=Math.max(visibleTop+4,Math.min(wantedY,visibleBottom-4));
        a.marker.classList.remove('vertical');
        a.marker.style.cssText = `left:${r.left+3}px;top:${y}px;width:${r.width-6}px;height:3px`;
        a.marker.hidden = r.bottom<=visibleTop || r.top>=visibleBottom;
      }
    }
    function scrollAtEdge() {
      const a = active, {x,y} = a.point, c = bounds(a.container);
      // Do not scroll another section when the pointer leaves this technique.
      if (x < c.left-30 || x > c.right+30 || y < c.top-70 || y > c.bottom+70) return;
      if (a.container.scrollHeight > a.container.clientHeight+3) {
        const delta = y < c.top+45 ? -Math.min(16,(c.top+45-y)/3) : y > c.bottom-45 ? Math.min(16,(y-c.bottom+45)/3) : 0;
        a.container.scrollTop += delta;
      } else {
        const toolbar = document.querySelector('#editor-toolbar');
        const top = Math.max(70, toolbar && !toolbar.hidden ? bounds(toolbar).bottom+35 : 70);
        const delta = y < top ? -Math.min(18,(top-y)/3) : y > innerHeight-70 ? Math.min(18,(y-innerHeight+70)/3) : 0;
        if (delta) window.scrollBy({top:delta,behavior:'instant'});
      }
    }
    function tick() {
      const a = active; if (!a || a.keyboard) return;
      scrollAtEdge();
      const {x,y} = a.point, c = bounds(a.container);
      a.drop = x >= c.left-16 && x <= c.right+16 && y >= c.top-30 && y <= c.bottom+30 ? placement(rects(a.container),x,y,a.grid,a.rtl) : null;
      const ghostWidth = a.ghost.offsetWidth, ghostHeight = a.ghost.offsetHeight;
      a.ghost.style.transform = `translate(${Math.max(10,Math.min(innerWidth-ghostWidth-10,x-ghostWidth-18))}px,${Math.max(10,Math.min(innerHeight-ghostHeight-10,y+18))}px)`;
      a.ghost.classList.toggle('invalid',!a.drop);
      drawMarker(); frame = requestAnimationFrame(tick);
    }
    function finish(commit) {
      const a = active; pending = null; if (!a) return;
      cancelAnimationFrame(frame); active = null;
      a.item.classList.remove('sort-source'); a.handle?.setAttribute('aria-pressed','false');
      a.marker.remove(); a.ghost?.remove(); document.body.classList.remove('is-sorting');
      suppressClick = Date.now()+350;
      if (commit && a.drop && canEdit() && (!a.keyboard || a.slot !== a.initialSlot)) {
        const moved = onMove({kind:a.kind,id:a.id,group:a.group,target:a.drop.id,edge:a.drop.edge});
        if (moved) { say(`המיקום של ${a.label} עודכן. אפשר לבטל את הפעולה או לשמור את השינויים.`); announce('הסדר עודכן בטיוטה'); }
        else say('המיקום נשאר ללא שינוי.');
      } else say('הגרירה בוטלה. הסדר נשאר ללא שינוי.');
      restoreFocus(a.kind,a.id);
    }
    function keyboardPlacement() {
      const a = active, others = items(a.container).filter(el => el !== a.item);
      a.slot = Math.max(0,Math.min(others.length,a.slot));
      const target = others[a.slot] || others.at(-1);
      a.drop = target ? {id:target.dataset.sortId,edge:a.slot<others.length?'before':'after'} : null;
      target?.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
      drawMarker();
    }
    document.addEventListener('pointerdown',e => {
      if (!canEdit() || active || e.button !== 0 || !e.isPrimary) return;
      const item = e.target.closest('[data-sort-id]'); if (!item) return;
      const handle = e.target.closest('[data-sort-handle]');
      if (e.pointerType !== 'mouse' && !handle) return;
      if (e.target.closest('input,textarea,select,a,[data-edit-card]')) return;
      pending = {item,point:{x:e.clientX,y:e.clientY},pointerId:e.pointerId};
    });
    document.addEventListener('pointermove',e => {
      if (pending && e.pointerId === pending.pointerId && !active && Math.hypot(e.clientX-pending.point.x,e.clientY-pending.point.y)>6) {
        begin(pending.item,false,{x:e.clientX,y:e.clientY});
        if (active) { pending.item.setPointerCapture?.(e.pointerId); suppressClick=Date.now()+350; }
      }
      if (active && !active.keyboard) { e.preventDefault(); active.point={x:e.clientX,y:e.clientY}; }
    },{passive:false});
    document.addEventListener('pointerup',e => {
      if (active && !active.keyboard) {
        // Use the release position even when it arrives before the next animation frame.
        const a=active,c=bounds(a.container),x=e.clientX,y=e.clientY;
        a.drop=x>=c.left-16&&x<=c.right+16&&y>=c.top-30&&y<=c.bottom+30?placement(rects(a.container),x,y,a.grid,a.rtl):null;
        finish(true);
      }
      pending=null;
    });
    document.addEventListener('pointercancel',() => finish(false));
    document.addEventListener('click',e => {if (Date.now()<suppressClick) {e.preventDefault();e.stopImmediatePropagation();}},true);
    document.addEventListener('dragstart',e => {if(canEdit() && e.target.closest('[data-sort-id]')) e.preventDefault();});
    document.addEventListener('keydown',e => {
      if (active && e.key==='Escape') {e.preventDefault();e.stopImmediatePropagation();finish(false);return;}
      if (!active) {
        const handle = e.target.closest('[data-sort-handle]');
        if (handle && canEdit() && [' ','Enter'].includes(e.key)) {e.preventDefault();begin(handle.closest('[data-sort-id]'),true);}
        return;
      }
      if (!active.keyboard) return;
      if ([' ','Enter'].includes(e.key)) {e.preventDefault();finish(true);return;}
      if (!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
      e.preventDefault();
      const a=active, list=items(a.container), first=bounds(list[0]);
      const columns=a.grid?list.filter(el=>Math.abs(bounds(el).top-first.top)<8).length:1;
      if(e.key==='Home')a.slot=0;
      else if(e.key==='End')a.slot=list.length-1;
      else if(e.key==='ArrowDown')a.slot+=columns;
      else if(e.key==='ArrowUp')a.slot-=columns;
      else a.slot+=(e.key==='ArrowLeft')===a.rtl?1:-1;
      keyboardPlacement();say(`מיקום ${a.slot+1} מתוך ${list.length}. רווח לאישור, Escape לביטול.`);
    },true);
    window.addEventListener('blur',()=>finish(false));
    return {cancel:()=>finish(false)};
  }
  globalThis.AtlasSort = {init,moveRelative,placement};
})();
