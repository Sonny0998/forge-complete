window.addEventListener('scroll',()=>document.getElementById('nav').classList.toggle('scrolled',window.scrollY>40));
/* Connect this form to a real inbox: create a free form at formspree.io,
   then replace FORMSPREE_ID below with your form's ID. Until then, this
   simulates success so the demo still works. */
document.getElementById('joinForm').addEventListener('submit', async e=>{
  e.preventDefault();
  const form = e.target;
  const FORMSPREE = 'FORMSPREE_ID';
  const okBox = document.getElementById('formOk');
  try{
    if(FORMSPREE !== 'FORMSPREE_ID'){
      const res = await fetch(`https://formspree.io/f/${FORMSPREE}`, {
        method:'POST', body:new FormData(form), headers:{Accept:'application/json'}
      });
      if(!res.ok) throw new Error('Formspree error');
    } else {
      await new Promise(r=>setTimeout(r,600));
    }
    okBox.style.display='block';
    form.reset();
  } catch(err){
    alert('Something went wrong sending your request. Please call us directly.');
  }
});
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',function(e){
  const t=document.querySelector(this.getAttribute('href'));
  if(t){e.preventDefault();window.scrollTo({top:t.offsetTop-70,behavior:'smooth'});}
}));
