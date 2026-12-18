(function(){
var sec=document.getElementById("message");if(!sec)return;
var ASK={"fix": "What would you fix first?", "call": "Can we set up a discovery call on Upwork this week?", "price": "Can you send me a price and timeline?"},NEED={"": "", "page": " I need help with a landing or product page.", "store": " I want to redesign my store.", "email": " I want help with email and SMS."},LINES={"": "Shopify pages that turn more visitors into buyers, and retention marketing that brings those buyers back.", "page": "I build landing and product pages that turn more of your visitors into buyers.", "store": "I redesign Shopify stores so they’re easier to shop and easier to buy from.", "email": "I run Klaviyo email and SMS that bring past buyers back."},ORDER={"": ["estates", "simply", "ollie", "anvanda"], "page": ["simply", "ollie", "anvanda", "estates"], "store": ["estates", "anvanda", "simply", "ollie"], "email": ["estates", "simply", "ollie", "anvanda"]};
var q=new URLSearchParams(location.search).get("job"),job=Object.prototype.hasOwnProperty.call(ORDER,q||"")?(q||""):"";
try{if(job)sessionStorage.setItem("job",job);else job=sessionStorage.getItem("job")||""}catch(e){}
if(!ORDER[job])job="";
var line=document.querySelector("[data-line]");if(line&&job)line.textContent=LINES[job];
if(job){var cards=document.querySelector(".cards");if(cards)ORDER[job].forEach(function(k){var c=cards.querySelector('[data-case="'+k+'"]');if(c)cards.appendChild(c)})}
var src=sec.dataset.src,want=sec.dataset.default,need=job;
var url=sec.querySelector("[data-url]"),out=sec.querySelector("[data-msg]"),st=sec.querySelector("[data-status]");
function text(open){return "Hi Jose, "+open+"."+NEED[need]+" My store: "+(url.value.trim()||"(your store link)")+". "+ASK[want]}
function reply(){return text("I read your proposal"+(src?" and your "+src+" case study":""))}
function draw(){out.textContent=reply();st.textContent="This copies your message and opens your job posts on Upwork.";sec.querySelectorAll("[data-chip]").forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.chip===want))})}
sec.querySelectorAll("[data-chip]").forEach(function(b){b.addEventListener("click",function(){want=b.dataset.chip;draw()})});
document.querySelectorAll("[data-need]").forEach(function(a){a.addEventListener("click",function(){need=a.dataset.need||job;draw()})});
url.addEventListener("input",draw);
sec.querySelectorAll("[data-copy]").forEach(function(a){a.addEventListener("click",function(){
var own=a.dataset.copy==="proposal",t=own?reply():text("I saw your work"),ok=function(){st.textContent=own?"Copied. Open my proposal on Upwork and paste it in.":"Copied. Click Message on my profile and paste it in."};
function old(){var x=document.createElement("textarea");x.value=t;x.style.position="fixed";x.style.opacity="0";document.body.appendChild(x);x.select();try{if(document.execCommand("copy"))ok()}catch(e){}x.remove()}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,old)}else{old()}
})});
draw();
})();
(function(){
var ol=document.querySelector(".steps");if(!ol)return;
var lis=[].slice.call(ol.children),raf=0;ol.classList.add("tl-js");
function up(){raf=0;var r=ol.getBoundingClientRect(),mid=innerHeight*0.6,p=(mid-r.top-22)/Math.max(1,r.height-44);
ol.style.setProperty("--p",Math.min(1,Math.max(0,p)).toFixed(4));
lis.forEach(function(li){var d=li.querySelector(".dot").getBoundingClientRect();li.classList.toggle("on",d.top+d.height/2<=mid)})}
addEventListener("scroll",function(){if(!raf)raf=requestAnimationFrame(up)},{passive:true});addEventListener("resize",up);up();
})();
