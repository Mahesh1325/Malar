const $=s=>document.querySelector(s)
const icons={
 menu:'<path d="M3 6h18M3 12h15M3 18h18"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
 heart:'<path d="M20.6 5.6c-2.3-2.4-6.1-2.4-8.6.4-2.5-2.8-6.3-2.8-8.6-.4C.8 8.4 1.9 12.3 4.7 15L12 21l7.3-6c2.8-2.7 3.9-6.6 1.3-9.4Z"/>',
 bag:'<path d="M4 7h16l1 14H3L4 7Z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',
 home:'<path d="M3 10 12 3l9 7v11h-6v-7H9v7H3Z"/>',
 shop:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
 prices:'<path d="M3 3h9l10 10-9 9L3 12Z"/><circle cx="8" cy="8" r="1.3"/>'
}
function icon(name){return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round">${icons[name]}</svg>`}
const leaf='<svg aria-hidden="true" viewBox="0 0 48 26" fill="currentColor"><path d="M2 20Q22 19 43 7" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M16 18Q13 9 4 10q4 7 12 8M27 14Q24 5 15 4q1 6 12 10M31 13Q33 2 46 3Q42 11 31 13M21 17Q26 25 36 20Q32 15 21 17"/></svg>'
const data=[
 ['Blush Garden','இளஞ்சிவப்பு ரோஜா',649,'bouquet','பூங்கொத்து',0,'Pink and peach roses with delicate white blooms, wrapped in blush paper.','இளஞ்சிவப்பு மற்றும் பீச் நிற ரோஜாக்களுடன் சிறிய வெள்ளைப் பூக்கள்.'],
 ['Madurai Jasmine','மதுரை மல்லிகை',80,'muzham','முழம்',1,'A fragrant string of tightly woven jasmine buds.','நறுமணமிக்க மல்லிகை மொட்டுகளால் தொடுத்த சரம்.'],
 ['Wedding Garlands','திருமண மாலை',1499,'pair','ஜோடி',2,'A matching pair of traditional white garlands with red rose accents.','சிவப்பு ரோஜா கலந்த வெள்ளை மலர் மாலைகள்.'],
 ['Pooja Flowers','பூஜைப் பூக்கள்',159,'pack','பொதி',3,'A mix of golden marigolds and pink lotus. Brass plate for display only.','சாமந்தி மற்றும் தாமரைப் பூக்கள். பித்தளைத் தட்டு சேர்க்கப்படவில்லை.'],
 ['Pink Lotus','இளஞ்சிவப்பு தாமரை',35,'stem','பூ',4,'A single pink lotus for an offering or a small vase.','பூஜைக்கு ஏற்ற இளஞ்சிவப்பு தாமரை மலர்.'],
 ['Lavender Haze','ஊதா மலர்ப் பெட்டி',1199,'box','பெட்டி',5,'A keepsake box with lilac roses and soft purple hydrangeas.','ஊதா ரோஜாக்கள் மற்றும் ஹைட்ரேஞ்சா மலர்கள் நிறைந்த பரிசுப் பெட்டி.'],
 ['Velvet Roses','சிவப்பு ரோஜா',799,'bouquet','பூங்கொத்து',0,'Deep red roses and delicate white filler flowers with a satin ribbon.','அடர் சிவப்பு ரோஜாக்களும் சிறிய வெள்ளை மலர்களும்.'],
 ['Sunlit Daisies','சூரியகாந்தி பூங்கொத்து',549,'bouquet','பூங்கொத்து',0,'Sunny yellow sunflowers with a cloud of little white daisies.','சூரியகாந்திப் பூக்களுடன் சிறிய வெள்ளை டெய்சி மலர்கள்.'],
 ['Kanakambaram','கனகாம்பரம்',95,'100 g','100 கிராம்',4,'Loose orange crossandra flowers for stringing or decoration.','சரம் தொடுக்கவும் அலங்காரத்திற்கும் ஏற்ற கனகாம்பரப் பூக்கள்.']
]
const cats=[['Bouquets','பூங்கொத்து'],['Jasmine','மல்லிகை'],['Garlands','மாலைகள்'],['Pooja','பூஜை'],['Loose flowers','உதிரிப்பூ'],['Flower boxes','பரிசுப் பெட்டி']]
const occasions=[['Birthdays','பிறந்த நாள்',[7,0,5]],['Anniversaries','திருமண நாள்',[6,5,0]],['Weddings','திருமணம்',[2,1,8]],['Daily rituals','தின பூஜை',[3,4,8,1]]]
function read(k,v){try{return JSON.parse(localStorage.getItem('malar-'+k))??v}catch{return v}}
let ta=read('ta',false),bag=read('bag',{}),saved=read('saved',[]),filter='all',sort='default',qty=1,fulfil='pickup',timer
const panel=$('#panel')
const t=(en,tamil)=>ta?tamil:en, label=x=>x[+ta], nameOf=i=>label(data[i]),unit=i=>data[i][3+Number(ta)],money=n=>'₹'+n.toLocaleString('en-IN')
function persist(){try{for(const [k,v] of Object.entries({ta,bag,saved}))localStorage.setItem('malar-'+k,JSON.stringify(v))}catch{}}
function btn(act,txt,cl='',aria=''){return `<button type="button" data-act="${act}" class="${cl}" ${aria?'aria-label="'+aria+'"':''}>${txt}</button>`}
const ib=(a,i,l,c='')=>{
 const button=btn(a,icon(i),'icon '+c,l)
 return a.startsWith('save:') ? button.replace('<button ', '<button aria-pressed="' + c.includes('loved') + '" ') : button
}
function photo(i){return `<span role="img" aria-label="${nameOf(i)}" class="photo" style="--x:${[.15,50,99.85][i%3]}%;--y:${[.15,50,99.85][Math.floor(i/3)]}%"></span>`}
function msg(text){const el=$('#toast');el.textContent=text;el.className='show';clearTimeout(timer);timer=setTimeout(()=>el.className='',1900)}
function count(){return Object.values(bag).reduce((n,v)=>n+v,0)}
function total(){return Object.keys(bag).reduce((n,i)=>n+bag[i]*data[i][2],0)}
function chrome(){
 const badge=count()?'<span class="count">'+count()+'</span>':''
 const links=[['home',t('Home','முகப்பு')],['catalog',t('Shop flowers','மலர்கள்')],['occasions',t('Occasions','நிகழ்வுகள்')],['prices',t('Today’s prices','இன்றைய விலை')]]
 $('#nav').innerHTML=links.map(([a,l],i)=>btn(a,l+([1,2].includes(i)?icon('down'):''),!i?'active':'')).join('')
 $('#actions').innerHTML=btn('lang',t('தமிழ்','English'),'lang')+ib('search','search',t('Search','தேடுக'))+ib('saved','heart',t('Wishlist','விருப்பங்கள்'),'fav '+(saved.length?'loved':''))+btn('bag',icon('bag')+badge,'icon',t('Shopping bag','கூடை')+' '+count())
 $('#dock').innerHTML=[['home','home','Home','முகப்பு'],['all','shop','Shop','கடை'],['prices','prices','Prices','விலை'],['saved','heart','Saved','விருப்பம்'],['bag','bag','Bag','கூடை']].map(([a,i,en,tm])=>btn(a,icon(i)+t(en,tm)+(a=='bag'?badge:''))).join('')
 activeNav()
}
function activeNav(){
 const shop=$('#shop').getBoundingClientRect().top<innerHeight*.45
 document.querySelectorAll('#nav button,#dock button').forEach(b=>b.classList.toggle(b.closest('#nav')?'active':'selected',shop?['all','catalog'].includes(b.dataset.act):b.dataset.act=='home'))
}
window.addEventListener('scroll',activeNav,{passive:true})
function render(){
 document.documentElement.lang=ta?'ta':'en'
 $('#hamburger').innerHTML=icon('menu')
 $('#hamburger').setAttribute('aria-label', t('Menu','பட்டியல்'))
 $('#dock').setAttribute('aria-label', t('Shop navigation','கடை வழிசெலுத்தல்'))
 $('#intro').innerHTML=`<div class="eyebrow">${leaf}${t('Hand-tied with love','அன்புடன் தொடுத்தது')}</div><h1>${t('Flowers for<br><em>every moment.</em>','மனம் போல<br><em>மலரட்டும்.</em>')}</h1><p>${t('From fragrant jasmine to hand-tied bouquets.','மல்லிகை முதல் பூங்கொத்து வரை.')}</p>${btn('all',t('Shop flowers','மலர்களை வாங்க'), 'primary')}`
 $('#categories').innerHTML='<div class="center">'+leaf+'<h2>'+t('Shop by category','வகைகள்')+'</h2>'+leaf+'</div><div class="categories">'+cats.map((c,i)=>btn('cat:'+i,photo(i)+label(c))).join('')+'</div>'
 $('#note').textContent=t('Malar design preview · Sample catalogue and prices','மலர் முன்னோட்டம் · மாதிரி தயாரிப்புகள் மற்றும் விலைகள்')
 $('#rates').textContent=t('Today’s prices','இன்றைய விலை')
 products();chrome()
}
const order=[0,1,7,2,3,6,4,5,8]
function products(){
 let items=[...order],heading=t('Fresh picks','இன்றைய மலர்கள்')
 const [key,x]=filter.split(':')
 if(key=='cat'){items=items.filter(i=>data[i][5]==x);heading=label(cats[x])}
 if(key=='occasion'){items=[...occasions[x][2]];heading=label(occasions[x])}
 if(sort!='default')items.sort((a,b)=>(data[a][2]-data[b][2])*(sort=='low'?1:-1))
 document.querySelectorAll('.categories button').forEach((b,i)=>b.classList.toggle('selected',filter=='cat:'+i))
 $('#shop').innerHTML=`<div class="heading"><h2>${heading}</h2><div class="row">${filter=='all'?'':btn('all',t('View all','அனைத்தும்'))}<select id="sort" aria-label="${t('Sort flowers','மலர்களை வரிசைப்படுத்துக')}"><option value="default">${t('Featured','சிறப்புப் பூக்கள்')}</option><option value="low">${t('Price low to high','குறைந்த விலை')}</option><option value="high">${t('Price high to low','அதிக விலை')}</option></select></div></div><div class="grid">${items.map(i=>`<article class="card">${btn('detail:'+i,photo(i),'art')}${ib('save:'+i,'heart',(saved.includes(i)?t('Unsave ','நீக்கு '):t('Save ','சேமி '))+nameOf(i),'save '+(saved.includes(i)?'loved':''))}${btn('detail:'+i,nameOf(i),'name')}<div class="price"><div><b>${money(data[i][2])}</b> <small>/ ${unit(i)}</small></div>${ib('add:'+i,'plus',t('Add ','சேர் ')+nameOf(i),'plus')}</div></article>`).join('')}</div>`
 $('#sort').value=sort
 $('#sort').onchange=e=>{sort=e.target.value;products()}
}
function openPanel(title,body){
 panel.innerHTML=`<div class="panelTop"><h2 id="title">${title}</h2>${ib('close','close',t('Close','மூடு'))}</div><div class="inside">${body}</div>`
 if(!panel.open)panel.showModal()
 panel.scrollTop=0
}
function list(ids){return ids.map(i=>btn('detail:'+i,photo(i)+'<span class="grow">'+nameOf(i)+'<small>'+unit(i)+'</small></span>'+money(data[i][2]),'line')).join('')}
function step(i,n,type){return '<div class="counter">'+ib(type+'minus:'+i,'minus',t('Decrease','குறைக்க')+' '+nameOf(i))+'<span>'+n+'</span>'+ib(type+'plus:'+i,'plus',t('Increase','சேர்க்க')+' '+nameOf(i))+'</div>'}
function detail(i){
 const productImage = '<div class="product-photo">' + photo(i) +
   '<span class="product-seal" aria-hidden="true"></span></div>'
 openPanel(nameOf(i),productImage+'<p>'+data[i][6+Number(ta)]+'</p><div class="price"><div><b>'+money(data[i][2])+'</b> / '+unit(i)+'</div>'+ib('save:'+i,'heart',(saved.includes(i)?t('Unsave ','நீக்கு '):t('Save ','சேமி '))+nameOf(i),'saveDetail '+(saved.includes(i)?'loved':''))+'</div><div class="price">'+step(i,qty,'q')+'<b>'+money(data[i][2]*qty)+'</b></div>'+btn('buy:'+i,t('Add to bag','கூடையில் சேர்'),'primary'))
}
function showBag(){
 const rows=Object.keys(bag).map(i=>'<div class="line" data-bag-item="'+i+'">'+photo(i)+'<div class="grow">'+nameOf(i)+'<small>'+money(data[i][2]*bag[i])+' · '+bag[i]+' × '+unit(i)+'</small></div>'+step(i,bag[i],'b')+'</div>').join('')
 openPanel(t('Your bag','உங்கள் கூடை'),rows?rows+'<div class="price"><b>'+t('Subtotal','மொத்தம்')+'</b><b>'+money(total())+'</b></div>'+btn('checkout',t('Checkout','தொடரவும்'),'primary')+btn('continue',t('Continue shopping','மேலும் வாங்க'),'line'):t('Your bag is empty.','கூடை காலியாக உள்ளது.')+btn('all',t('Shop flowers','மலர்களை வாங்க'),'primary'))
}
function checkout(){
 const pickup=fulfil=='pickup',fee=pickup?0:50
 openPanel(t('Checkout preview','முன்னோட்டம்'),`<p class="notice">${t('Demo only. No payment, order or message will be sent.','இது மாதிரி மட்டுமே. பணம், ஆர்டர் அல்லது செய்தி அனுப்பப்படாது.')}</p>
 <div class="choices">${btn('pickup',t('Store pickup','நேரில் பெற'),pickup?'selected':'')}${btn('delivery',t('Delivery','டெலிவரி'),pickup?'':'selected')}</div>
 <p>${pickup?t('Collect at Malar','மலர் கடையில் பெறவும்'):t('Sample address · Madurai','மாதிரி முகவரி · மதுரை')}</p>
 <select aria-label="${t('Time','நேரம்')}" id="time"><option>${t('Today','இன்று')} · 5–7 PM</option><option>${t('Tomorrow','நாளை')} · 8–10 AM</option></select>
 <div class="price">${t('Flowers','மலர்கள்')}<span>${money(total())}</span></div>
 <div class="price">${t('Delivery fee','டெலிவரி கட்டணம்')}<span>${money(fee)}</span></div>
 <div class="price"><b>${t('Total','மொத்தம்')}</b><b>${money(total()+fee)}</b></div>
 <label><input type="checkbox" id="wa"> ${t('Preview a WhatsApp update','WhatsApp செய்தி முன்னோட்டம்')}</label>${btn('finish',t('Place demo order','மாதிரி ஆர்டர்'),'primary')}${btn('bag',t('Edit bag','கூடையை மாற்றவும்'),'line')}`)
}
function finish(){
 const amount=money(total()+(fulfil=='delivery'?50:0)),time=$('#time').value,wa=$('#wa').checked
 openPanel(t('Demo complete','மாதிரி முடிந்தது'),`<img src="bloom.svg" width="80" height="80" alt="" class="confirmation-flower"><p>${t('Your sample order','மாதிரி ஆர்டர்')} · ${amount} · ${time}</p>${wa?'<p class="notice">WhatsApp · '+t('Preview','முன்னோட்டம்')+'<br><b>Malar · மலர்</b><br>'+t('Your flowers are confirmed for ','உங்கள் மலர்கள் உறுதி செய்யப்பட்டன · ')+time+'<br>'+t('Total','மொத்தம்')+' '+amount+'</p>':''}<p class="muted">${t('No real order was placed or message sent.','ஆர்டர் பதிவாகவில்லை. செய்தி அனுப்பப்படவில்லை.')}</p>${btn('home',t('Back to home','முகப்பு'),'primary')}`)
 bag={};persist();chrome()
}
function navigate(action){
 panel.close()
 if(action=='home'){filter='all';products();window.scrollTo({top:0});return}
 filter=action;products();$('#shop').scrollIntoView()
}
function action(a, trigger){
 const [key,num]=a.split(':'),i=Number(num)
 switch(key){
 case 'all':case 'home':case 'cat':case 'occasion':return navigate(a)
 case 'continue':case 'close':return panel.close()
 case 'lang':panel.close();ta=!ta;persist();return render()
 case 'menu':return openPanel(t('Menu','பட்டியல்'),[['all','Shop flowers','மலர்கள்'],['occasions','Occasions','நிகழ்வுகள்'],['prices','Today’s prices','இன்றைய விலை'],['saved','Wishlist','விருப்பங்கள்'],['lang','தமிழ்','English']].map(([a,en,tm])=>btn(a,t(en,tm),'line')).join(''))
 case 'catalog':return openPanel(t('Shop flowers','மலர்கள்'),btn('all',t('All flowers','அனைத்து மலர்களும்'),'line')+cats.map((c,i)=>btn('cat:'+i,photo(i)+label(c),'line')).join(''))
 case 'occasions':return openPanel(t('Occasions','நிகழ்வுகள்'),occasions.map((c,i)=>btn('occasion:'+i,photo(c[2][0])+label(c),'line')).join(''))
 case 'prices':return openPanel(t('Today’s prices','இன்றைய விலை'),'<p class="muted">'+t('Sample prices · Select a flower to see details.','மாதிரி விலை · விவரங்களுக்கு மலரைத் தேர்ந்தெடுக்கவும்.')+'</p>'+list([1,8,4,3,2,0,7,5,6]))
 case 'search':
 openPanel(t('Find flowers','மலர்களைத் தேடுக'),'<input type="search" aria-label="'+t('Search','தேடுக')+'" placeholder="'+t('Try roses or மல்லிகை','மல்லிகை அல்லது roses')+'"><div id="results">'+list(order)+'</div>')
 panel.querySelector('input').focus()
 panel.querySelector('input').oninput=e=>{const q=e.target.value.trim().toLowerCase();$('#results').innerHTML=list(order.filter(i=>[...data[i].slice(0,2),...cats[data[i][5]],...data[i].slice(6)].join(' ').toLowerCase().includes(q)))||'<p style="margin-top:18px">'+t('No flowers found. Try another name.','வேறு பெயரில் தேடவும்.')+'</p>'}
 return
 case 'saved':return openPanel(t('Saved flowers','விருப்ப மலர்கள்'),saved.length?list(saved):t('Tap a heart to save your favourite flowers.','விருப்ப மலர்களைச் சேமிக்க இதயத்தைத் தொடவும்.')+btn('all',t('Shop flowers','மலர்களை வாங்க'),'primary'))
 case 'save': {
  const loved = !saved.includes(i)
  saved = loved ? [...saved, i] : saved.filter(id => id !== i)
  persist()
  chrome()
  for (const button of document.querySelectorAll('[data-act="save:' + i + '"]')) {
   button.classList.toggle('loved', loved)
   button.setAttribute('aria-label', (loved ? t('Unsave ', 'நீக்கு ') : t('Save ', 'சேமி ')) + nameOf(i))
   button.setAttribute('aria-pressed', String(loved))
  }
  if (!panel.open) msg(loved ? t('Saved to favourites','சேமிக்கப்பட்டது') : t('Removed from favourites','நீக்கப்பட்டது'))
  if (loved) document.dispatchEvent(new CustomEvent('malar:wishlist', {detail: trigger}))
  return
 }
 case 'detail':qty=1;return detail(i)
 case 'qminus':case 'qplus':
  qty = Math.max(1, qty + (key === 'qplus' ? 1 : -1))
  panel.querySelector('.counter span').textContent = qty
  panel.querySelector('.counter + b').textContent = money(data[i][2] * qty)
  return
 case 'add':case 'buy': {
  const photo = trigger.closest('.card, .inside')?.querySelector('.photo')
  bag[i] = (bag[i] || 0) + (key === 'buy' ? qty : 1)
  persist()
  chrome()
  const change = {photo, bounds: photo?.getBoundingClientRect(), item: i, inPanel: key === 'buy'}
  if (change.inPanel) showBag()
  else msg(nameOf(i) + t(' added to bag',' கூடையில் சேர்க்கப்பட்டது'))
  document.dispatchEvent(new CustomEvent('malar:bag', {detail: change}))
  return
 }
 case 'bplus':case 'bminus':bag[i]+=key=='bplus'?1:-1;if(!bag[i])delete bag[i];persist();chrome();showBag();document.dispatchEvent(new Event('malar:bag'));return
 case 'bag':return showBag()
 case 'pickup':case 'delivery':fulfil=key;return checkout()
 case 'checkout':return checkout()
 case 'finish':return finish()
 }
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b)action(b.dataset.act,b);if(e.target===panel){const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()}})
render()
