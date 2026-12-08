const menu=document.getElementById("menu"), menuBtn=document.getElementById("menuBtn");
menuBtn.addEventListener("click",()=>{const open=menu.classList.toggle("hidden")===false;menuBtn.setAttribute("aria-expanded",open)});
const root=document.documentElement, themeBtn=document.getElementById("themeBtn");
function applyTheme(d){root.classList.toggle("dark",d);themeBtn.textContent=d?"Mode terang":"Mode gelap"}
let dark=false;try{dark=localStorage.getItem("theme")==="dark"}catch(e){}
applyTheme(dark);
themeBtn.addEventListener("click",()=>{dark=!dark;applyTheme(dark);try{localStorage.setItem("theme",dark?"dark":"light")}catch(e){}});
