(function(){
  function text(parent,tag,value){var node=document.createElement(tag);node.textContent=value||'';parent.appendChild(node);return node;}
  fetch('/api/content',{cache:'no-store'}).then(function(response){if(!response.ok)throw new Error('Unavailable');return response.json();}).then(function(content){
    var data=content.profileParameters;if(!data)throw new Error('Unavailable');
    ['title','intro','notes','request'].forEach(function(key){document.getElementById('profile-'+key).textContent=data[key]||'';});
    var series=document.getElementById('profile-series');
    (data.series||[]).forEach(function(item){var card=document.createElement('article');text(card,'h3',item.name);text(card,'p',item.application);text(card,'p',item.construction);text(card,'p',item.details);series.appendChild(card);});
    var table=document.getElementById('profile-evidence');
    (data.evidence||[]).forEach(function(item){var row=document.createElement('tr');['name','value','scope','source'].forEach(function(key){text(row,'td',item[key]);});table.appendChild(row);});
  }).catch(function(){document.getElementById('profile-status').textContent='Unable to load specifications. Please refresh or contact us for the selected section drawings.';});
})();
