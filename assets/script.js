function showToast(msg){const t=document.getElementById('toast');if(!t)return;t.textContent=msg;t.style.display='block';clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.style.display='none',3500)}
function order(item){showToast(item+' selected. Online ordering is a demonstration and is not connected to a live ordering system yet.')}
function submitForm(e){e.preventDefault();showToast('Thank you. This reservation form is a demo and has not sent your booking. Please call 0706 118 1431 to confirm.');e.target.reset()}
function toggleMenu(){const p=document.querySelector('.mobile-panel');if(!p)return;p.classList.toggle('open')}
document.addEventListener('click',e=>{const p=document.querySelector('.mobile-panel'),b=document.querySelector('.menu-toggle');if(p&&p.classList.contains('open')&&!p.contains(e.target)&&!b.contains(e.target))p.classList.remove('open')});
