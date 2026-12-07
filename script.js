(function(){
var KEY='blm_enq',mem=[];
function $(s){return document.querySelector(s)}
function load(){try{return JSON.parse(localStorage.getItem(KEY))||[]}catch(e){return mem}}
function save(a){mem=a;try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}}
function byId(id){return PRODUCTS.filter(function(p){return p.id===id})[0]}
function card(p){return '<article class="card">'+(p.ph?'<div class="ph">'+p.ph+'</div>':'<img src="images/'+p.img+'" alt="'+p.name+'" loading="lazy">')+'<div class="b"><h3>'+p.name+'</h3><p>'+p.desc+'</p><button class="btn sm" data-id="'+p.id+'"></button></div></article>'}

document.querySelectorAll('img[data-fb]').forEach(function(i){
  function fb(){var s=document.createElement('span');s.className='wm';s.textContent=i.dataset.fb;i.replaceWith(s)}
  i.addEventListener('error',fb);if(i.complete&&!i.naturalWidth)fb();
});
var m=$('.menu');if(m)m.addEventListener('click',function(){$('.top').classList.toggle('open')});
var y=$('#yrs');if(y)y.textContent=new Date().getFullYear()-2014;

var badge=document.createElement('a');badge.className='enq';badge.href='contact.html#quote';document.body.appendChild(badge);
function renderEnq(){
  var el=$('#enq-list');if(!el)return;
  var a=load().map(byId).filter(Boolean);
  el.innerHTML=a.length?a.map(function(p){return '<li>'+p.name+'<button type="button" data-rm="'+p.id+'">Remove</button></li>'}).join(''):'<li>No items yet. <a href="products.html">Browse products</a> and add what you need.</li>';
}
function refresh(){
  var a=load();badge.textContent='Enquiry list ('+a.length+')';
  document.querySelectorAll('button[data-id]').forEach(function(b){var on=a.indexOf(b.dataset.id)>-1;b.textContent=on?'Added, tap to remove':'Add to enquiry';b.classList.toggle('on',on)});
  renderEnq();
}
document.addEventListener('click',function(e){
  var b=e.target.closest('button[data-id]'),r=e.target.closest('button[data-rm]'),a=load(),i;
  if(b){i=a.indexOf(b.dataset.id);if(i>-1)a.splice(i,1);else a.push(b.dataset.id);save(a);refresh()}
  if(r){save(a.filter(function(x){return x!==r.dataset.rm}));refresh()}
});

var ft=$('#featured');
if(ft)ft.innerHTML=['ct','usg','carm1','lumixs4'].map(function(id){return card(byId(id))}).join('');

var g=$('#grid');
if(g){
  var cat='All',q='',chips=$('#chips');
  var cats=['All'].concat(PRODUCTS.map(function(p){return p.cat}).filter(function(c,i,a){return a.indexOf(c)===i}));
  chips.innerHTML=cats.map(function(c){return '<button type="button" class="'+(c==='All'?'on':'')+'">'+c+'</button>'}).join('');
  function draw(){
    var l=PRODUCTS.filter(function(p){return (cat==='All'||p.cat===cat)&&(p.name+' '+p.desc+' '+p.cat).toLowerCase().indexOf(q)>-1});
    g.innerHTML=l.map(card).join('');
    $('#count').textContent=l.length?l.length+' products':'No match. Try another word, or ask us on the contact page.';
    refresh();
  }
  chips.addEventListener('click',function(e){if(e.target.tagName!=='BUTTON')return;cat=e.target.textContent;Array.prototype.forEach.call(chips.children,function(b){b.classList.toggle('on',b===e.target)});draw()});
  $('#search').addEventListener('input',function(){q=this.value.trim().toLowerCase();draw()});
  draw();
}

var f=$('#quote-form');
if(f)f.addEventListener('submit',function(e){
  e.preventDefault();
  var names=load().map(byId).filter(Boolean).map(function(p){return p.name});
  if(f.product.value.trim())names.push(f.product.value.trim());
  var b='Name: '+f.name.value+'\nPhone: '+f.phone.value+'\n\nEquipment:\n'+(names.length?names.map(function(n){return '- '+n}).join('\n'):'- Not specified')+'\n\n'+f.message.value;
  $('#sent').hidden=false;
  location.href='mailto:blmedicalsolutions@yahoo.com?subject='+encodeURIComponent('Quotation request: '+(names.length?names.length+' item(s)':'Medical equipment'))+'&body='+encodeURIComponent(b);
});
refresh();
})();
