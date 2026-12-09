
(() => {
 const input=document.getElementById('may-show-comparator');
 if(input){input.checked=false;input.addEventListener('change',()=>document.documentElement.classList.toggle('may-show-reference',input.checked));}
})();
