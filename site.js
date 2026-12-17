
(function(){var t=document.getElementById("toast"),tm;
function say(m){t.textContent=m;t.classList.add("on");clearTimeout(tm);tm=setTimeout(function(){t.classList.remove("on")},2600)}
function legacy(s){var x=document.createElement("textarea");x.value=s;x.style.position="fixed";x.style.opacity="0";document.body.appendChild(x);x.select();var ok=false;try{ok=document.execCommand("copy")}catch(e){}document.body.removeChild(x);return ok}
document.addEventListener("click",function(e){var a=e.target.closest('a[href^="mailto:"]');if(!a)return;e.preventDefault();var s=a.getAttribute("href").slice(7);
var done=function(){say("Email 已複製成功")},fail=function(){legacy(s)?done():say("請手動複製："+s)};
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(s).then(done,fail)}else fail()})})();
