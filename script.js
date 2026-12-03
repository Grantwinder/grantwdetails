const toggle=document.querySelector('.menu-toggle');
const links=document.querySelector('.navlinks');
if(toggle&&links){toggle.addEventListener('click',()=>{const open=links.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}
// Extra functionality: mobile navigation, expandable FAQ answers, and a pre-filled email inquiry.
const form=document.querySelector('#contact-form');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);const subject=encodeURIComponent('Grant W Details inquiry - '+data.get('name'));const body=encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nVehicle: ${data.get('vehicle')}\nService interested in: ${data.get('service')}\n\nMessage:\n${data.get('message')}`);window.location.href=`mailto:Grantwdetails@gmail.com?subject=${subject}&body=${body}`;});}
const year=document.querySelector('[data-year]');if(year)year.textContent=new Date().getFullYear();
