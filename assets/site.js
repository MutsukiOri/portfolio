document.querySelectorAll('.filter button').forEach(b=>{
  b.addEventListener('click',()=>{
    const k=b.dataset.k;
    document.querySelectorAll('.filter button').forEach(x=>x.setAttribute('aria-pressed',x===b));
    document.querySelectorAll('.tile').forEach(t=>{t.hidden=!(k==='all'||t.dataset.k.split(' ').includes(k));});
  });
});
