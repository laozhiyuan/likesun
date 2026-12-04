(function(){
 "use strict";
 var root=document.getElementById("studio");if(!root)return;
 fetch("/api/content",{cache:"no-store"}).then(function(r){if(!r.ok)throw new Error("Content unavailable");return r.json();}).then(function(c){
 var studio=c.studio;if(!studio)return;
 if(typeof studio.title==="string")root.querySelector("h2").textContent=studio.title;
 var link=root.querySelector("a");if(typeof studio.label==="string")link.textContent=studio.label.replace(/^Explor Architectural Consulting & Sourcing Services/,"Explore Architectural Consulting & Sourcing Services");
 try{var url=new URL(studio.url);if(/^https?:$/.test(url.protocol)){link.href=url.href;link.removeAttribute("aria-disabled");}else{link.removeAttribute("href");link.setAttribute("aria-disabled","true");}}catch(e){link.removeAttribute("href");link.setAttribute("aria-disabled","true");}
 }).catch(function(){});
})();
