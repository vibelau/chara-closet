const menus = [...document.querySelectorAll('.tools details')]
document.addEventListener('click',event=>{
  for(const menu of menus) {
    if (!menu.contains(event.target) || event.target.closest('a')) menu.open=false
  }
})
document.addEventListener('keydown',event=>{
  if(event.key!=='Escape') return
  for(const menu of menus) {
    if(!menu.open) continue
    menu.open=false
    menu.querySelector('summary').focus()
  }
})
for(const menu of menus) {
  menu.addEventListener('focusout',event=>{
    if(event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open=false
  })
}

function openAnswer(){
  const target=document.getElementById(location.hash.slice(1))
  if(target?.matches('.faq details')) target.open=true
}
window.addEventListener('hashchange',openAnswer)
openAnswer()
