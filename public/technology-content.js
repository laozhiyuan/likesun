(function () {
  "use strict";
  fetch("/api/content", {cache:"no-store"}).then(function(r){if(!r.ok)throw new Error("Content unavailable");return r.json();}).then(function(c){
    [{key:"durability",list:"items"},{key:"manufacturing",list:"steps"}].forEach(function(config){
      var data=c[config.key],root=document.getElementById(config.key);if(!data||!root)return;
      var heading=root.querySelector("h2");heading.textContent=data.title||"";heading.style.whiteSpace="pre-line";
      root.querySelector(".section-head > p").textContent=data.description||"";
      if(Array.isArray(data[config.list])){var grid=root.querySelector(".ppt-grid");grid.replaceChildren();data[config.list].forEach(function(item,index){var card=document.createElement("article"),number=document.createElement("span"),title=document.createElement("h3"),text=document.createElement("p");number.className="process-number";number.textContent=String(index+1).padStart(2,"0");title.textContent=item.title||"";text.textContent=item.text||"";if(item.image){var image=document.createElement("img");var url=new URL(item.image,window.location.href);if(/^https?:$/.test(url.protocol)){image.src=url.href;image.alt=item.alt||"";image.loading="lazy";image.className="process-image";card.append(image);}}card.append(number,title,text);grid.append(card);});}
      var figure=root.querySelector(".technology-illustration");
      if(figure){var illustration=figure.querySelector("img"),caption=figure.querySelector("figcaption");if(data.image){var imageUrl=new URL(data.image,window.location.href);if(/^https?:$/.test(imageUrl.protocol))illustration.src=imageUrl.href;}illustration.alt=data.alt||"";caption.textContent=data.imageCaption||"";}
      var imageNote=root.querySelector(".process-image-note");if(imageNote)imageNote.textContent=data.imageNote||"";
      var note=root.querySelector(".evidence-note");if(note)note.textContent=data.note||"";
    });
  }).catch(function(){});
})();
