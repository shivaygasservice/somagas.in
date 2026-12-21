(function(){
var WA="919799166460",NAME="Soma Gas Service";
document.querySelectorAll("[data-year]").forEach(function(e){e.textContent=new Date().getFullYear()});
var t=document.querySelector(".nav-toggle"),n=document.getElementById("site-nav");
if(t&&n){t.addEventListener("click",function(){var o=n.classList.toggle("open");t.setAttribute("aria-expanded",o?"true":"false");t.setAttribute("aria-label",o?"Close menu":"Open menu")});
n.querySelectorAll("a").forEach(function(a){a.addEventListener("click",function(){n.classList.remove("open");t.setAttribute("aria-expanded","false")})})}
var f=document.getElementById("booking-form");
if(f){f.addEventListener("submit",function(e){e.preventDefault();var d=new FormData(f),err=f.querySelector(".bk-error");
var name=(d.get("name")||"").trim(),phone=(d.get("phone")||"").trim(),area=d.get("area"),svc=d.get("service");
if(!name||!/^[0-9+ \-]{10,15}$/.test(phone)||!area||!svc){err.hidden=false;return}err.hidden=true;
var msg="Hello "+NAME+", I want to book a service.\n\nName: "+name+"\nMobile: "+phone+"\nArea: "+area+"\nService: "+svc+((d.get("problem")||"").trim()?"\nProblem: "+d.get("problem").trim():"");
window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(msg),"_blank","noopener")})}
var q=document.getElementById("area-search");
if(q){var none=document.getElementById("area-none");q.addEventListener("input",function(){var v=q.value.toLowerCase().trim(),c=0;
document.querySelectorAll("[data-area]").forEach(function(li){var m=!v||li.getAttribute("data-area").toLowerCase().indexOf(v)>-1;li.hidden=!m;if(m)c++});if(none)none.hidden=c>0})}
})();
