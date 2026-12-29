import { gifts, giftCategories } from './gift-catalogue.js'
import { renderCatalogue } from './catalogue-grid.js'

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
const productsById = new Map([
 ...data.map(([en, tm, price, enUnit, taUnit, category, enDescription, taDescription], id) => [
  String(id), {id: String(id), collection: 'flowers', name: [en, tm], price,
   unit: [enUnit, taUnit], category, description: [enDescription, taDescription]}
 ]),
 ...gifts.map(product => [product.id, product])
])
const getProduct = id => productsById.get(String(id))
const storedBag = read('bag', {})
const storedSaved = read('saved', [])
let bag = Object.fromEntries(Object.entries(storedBag).filter(([id, quantity]) =>
 getProduct(id) && Number.isSafeInteger(quantity) && quantity > 0))
let saved = Array.isArray(storedSaved) ? [...new Set(storedSaved.map(String).filter(getProduct))] : []
let ta=Boolean(read('ta',false)),filter='gifts',sort='default',qty=1,photoIndex=0,fulfil='pickup',timer
const panel=$('#panel')
const t=(en,tamil)=>ta?tamil:en, label=x=>x[+ta], nameOf=i=>label(getProduct(i).name),unit=i=>label(getProduct(i).unit),money=n=>'₹'+n.toLocaleString('en-IN')
const giftLabel = () => t('Gifts', 'பரிசுகள்')
const pendingPrice = () => t('Price on request', 'விலையைக் கேட்டறியவும்')
const priceFor = (id, quantity = 1) => {
 const { price } = getProduct(id)
 return price === null ? pendingPrice() : money(price * quantity)
}
const escapeHtml = value => String(value).replace(/[&<>"']/g, char =>
 ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[char])
function persist(){try{for(const [k,v] of Object.entries({ta,bag,saved}))localStorage.setItem('malar-'+k,JSON.stringify(v))}catch{}}
function btn(act,txt,cl='',aria=''){return `<button type="button" data-act="${act}" class="${cl}" ${aria?'aria-label="'+escapeHtml(aria)+'"':''}>${txt}</button>`}
const ib=(a,i,l,c='')=>{
 const button=btn(a,icon(i),'icon '+c,l)
 return a.startsWith('save:') ? button.replace('<button ', '<button aria-pressed="' + c.includes('loved') + '" ') : button
}
function photoProps(id, index = 0, loading = 'lazy') {
 const { images } = getProduct(id)
 if (images) return { tag: 'img', props: {
  class: 'photo gift-photo', src: images[index], alt: nameOf(id), loading, decoding: 'async'
 }}
 return { tag: 'span', props: {
  class: 'photo', role: 'img', 'aria-label': nameOf(id),
  style: `--x:${[.15,50,99.85][id%3]}%;--y:${[.15,50,99.85][Math.floor(id/3)]}%`
 }}
}
function photo(id, index, loading, decorative = false) {
 const { tag, props } = photoProps(id, index, loading)
 if (decorative) props.alt = ''
 const attributes = Object.entries(props).map(([key, value]) => `${key}="${escapeHtml(value)}"`).join(' ')
 return `<${tag} ${attributes}>${tag === 'span' ? '</span>' : ''}`
}
function msg(text){const el=$('#toast');el.textContent=text;el.className='show';clearTimeout(timer);timer=setTimeout(()=>el.className='',1900)}
function count(){return Object.values(bag).reduce((n,v)=>n+v,0)}
function total(){return Object.keys(bag).reduce((n,i)=>n+bag[i]*(getProduct(i).price ?? 0),0)}
function hasPendingPrice(){return Object.keys(bag).some(i=>getProduct(i).price === null)}
function chrome(){
 const badge=count()?'<span class="count">'+count()+'</span>':''
 const links=[['home',t('Home','முகப்பு')],['gifts',giftLabel()],['catalog',t('Shop flowers','மலர்கள்')],['occasions',t('Occasions','நிகழ்வுகள்')],['prices',t('Today’s prices','இன்றைய விலை')]]
 $('#nav').innerHTML=links.map(([a,l],i)=>btn(a,l+(['catalog','occasions'].includes(a)?icon('down'):''),!i?'active':'')).join('')
 $('#actions').innerHTML=btn('lang',t('தமிழ்','English'),'lang')+ib('search','search',t('Search','தேடுக'))+ib('saved','heart',t('Wishlist','விருப்பங்கள்'),'fav '+(saved.length?'loved':''))+btn('bag',icon('bag')+badge,'icon',t('Shopping bag','கூடை')+' '+count())
 $('#dock').innerHTML=[['home','home','Home','முகப்பு'],['gifts','shop','Gifts','பரிசுகள்'],['prices','prices','Prices','விலை'],['saved','heart','Saved','விருப்பம்'],['bag','bag','Bag','கூடை']].map(([a,i,en,tm])=>btn(a,icon(i)+t(en,tm)+(a=='bag'?badge:''))).join('')
 activeNav()
}
function activeNav(){
 const shop=$('#shop').getBoundingClientRect().top<innerHeight*.45
 document.querySelectorAll('#nav button,#dock button').forEach(b=>b.classList.toggle(b.closest('#nav')?'active':'selected',shop ? b.dataset.act === (filter.startsWith('gift') ? 'gifts' : 'catalog') : b.dataset.act === 'home'))
}
window.addEventListener('scroll',activeNav,{passive:true})
function render(){
 document.documentElement.lang=ta?'ta':'en'
 $('#hamburger').innerHTML=icon('menu')
 $('#hamburger').setAttribute('aria-label', t('Menu','பட்டியல்'))
 $('#dock').setAttribute('aria-label', t('Shop navigation','கடை வழிசெலுத்தல்'))
 $('#intro').innerHTML=`<div class="eyebrow">${leaf}${t('Malar Traders','மலர் டிரேடர்ஸ்')}</div><h1>${t('Gifts for<br><em>every occasion.</em>','ஒவ்வொரு விழாவிற்கும்<br><em>அழகிய பரிசுகள்.</em>')}</h1><p>${t('Explore return gifts, festive sets and gift bags.','மறுபரிசுகள், விழாத் தொகுப்புகள், பரிசுப் பைகளைப் பாருங்கள்.')}</p>${btn('gifts',t('Shop gifts','பரிசுகளைப் பாருங்கள்'), 'primary')}`
 $('#categories').innerHTML='<div class="center">'+leaf+'<h2>'+t('Explore flowers','மலர் வகைகள்')+'</h2>'+leaf+'</div><div class="categories">'+cats.map((c,i)=>btn('cat:'+i,photo(i)+label(c))).join('')+'</div>'
 $('#note').textContent=t('Malar Traders · Gifts and flowers','மலர் டிரேடர்ஸ் · பரிசுகளும் மலர்களும்')
 $('#rates').textContent=t('Today’s prices','இன்றைய விலை')
 products();chrome()
}
const order=[0,1,7,2,3,6,4,5,8]
function products({focusFilter = false} = {}){
 let items = order.map(getProduct)
 let heading = t('Fresh picks','இன்றைய மலர்கள்')
 const [key, category] = filter.split(':')
 const giftView = key === 'gifts'
 if (giftView) {
  items = category ? gifts.filter(p => p.category === category) : gifts
  heading = giftLabel()
 }
 if(key === 'cat'){
  items = items.filter(p => p.category === Number(category))
  heading = label(cats[category])
 }
 if(key === 'occasion'){
  items = occasions[category][2].map(getProduct)
  heading = label(occasions[category])
 }
 if(!giftView && sort !== 'default'){
  items.sort((a,b) => (a.price - b.price) * (sort === 'low' ? 1 : -1))
 }
 document.querySelectorAll('.categories button').forEach((b,i) => {
  b.classList.toggle('selected', filter === 'cat:'+i)
 })
 const controls = giftView
  ? '<div class="gift-filters" role="group" aria-label="' + t('Gift categories','பரிசு வகைகள்') + '">' +
    [['gifts',t('All gifts','அனைத்துப் பரிசுகள்')], ...Object.entries(giftCategories).map(([id,names]) =>
     ['gifts:'+id,label(names)])].map(([id,name]) =>
      btn(id,name,'gift-filter').replace('<button ', '<button aria-pressed="' + (id === filter) + '" ')).join('') + '</div>'
  : `<div class="row">${filter === 'all' ? '' : btn('all',t('View all','அனைத்தும்'))}<select id="sort" aria-label="${t('Sort flowers','மலர்களை வரிசைப்படுத்துக')}"><option value="default">${t('Featured','சிறப்புப் பூக்கள்')}</option><option value="low">${t('Price low to high','குறைந்த விலை')}</option><option value="high">${t('Price high to low','அதிக விலை')}</option></select></div>`
 $('#shop').classList.toggle('gift-shop', giftView)
 $('#shop-heading').innerHTML = '<h2 id="catalogue-title">' + heading + '</h2>' + controls
 const sortControl = $('#sort')
 if(sortControl){
  sortControl.value = sort
  sortControl.onchange = event => {
   sort = event.target.value
   products()
   $('#sort').focus()
  }
 }
 $('#catalogue-count').textContent = giftView ? t(items.length + (items.length === 1 ? ' gift' : ' gifts'), items.length + ' பரிசுகள்') : ''
 renderCatalogue($('#product-grid'), items.map(({id, price, description}) => ({
  id, name: nameOf(id), price: priceFor(id), unit: price === null ? '' : unit(id),
  description: giftView ? label(description) : '', photo: photoProps(id), saved: saved.includes(id)
 })), {
  save: t('Save ','சேமி '), unsave: t('Unsave ','நீக்கு '), add: t('Add ','சேர் '),
  heart: icon('heart'), plus: icon('plus')
 })
 if(focusFilter) $('#shop-heading [aria-pressed="true"]')?.focus({preventScroll: true})
 activeNav()
}
function openPanel(title,body){
 panel.innerHTML=`<div class="panelTop"><h2 id="title">${title}</h2>${ib('close','close',t('Close','மூடு'))}</div><div class="inside">${body}</div>`
 if(!panel.open)panel.showModal()
 else panel.querySelector('[data-act="close"]').focus({preventScroll: true})
 panel.scrollTop=0
}
function list(ids){
 return ids.map(i => btn('detail:'+i,photo(i)+'<span class="grow">'+escapeHtml(nameOf(i))+
  '<small>'+priceFor(i)+'</small></span>','line')).join('')
}
function step(i,n,type){return '<div class="counter">'+ib(type+'minus:'+i,'minus',t('Decrease','குறைக்க')+' '+nameOf(i))+'<span aria-live="polite">'+n+'</span>'+ib(type+'plus:'+i,'plus',t('Increase','சேர்க்க')+' '+nameOf(i))+'</div>'}
function detail(i){
 const product = getProduct(i)
 const mainImage = photo(i, photoIndex, 'eager')
 const productImage = product.images
  ? '<div class="product-photo">'+mainImage+'</div>' + (product.images.length > 1
   ? '<div class="gallery" role="group" aria-label="'+t('Product photos','பொருள் படங்கள்')+'">'+
    product.images.map((_,n) => btn('photo:'+i+':'+n, photo(i,n,'eager',true),'thumbnail',
     t('Photo ','படம் ')+(n+1)).replace('<button ', '<button aria-pressed="'+(n === photoIndex)+'" ')).join('')+'</div>'
   : '')
  : '<div class="product-photo">'+mainImage+'<span class="product-seal" aria-hidden="true"></span></div>'
 const reference = product.collection === 'gifts' ? '<p class="muted">'+t('Product code ','பொருள் எண் ')+i.slice(5)+'</p>' : ''
 openPanel(escapeHtml(nameOf(i)),productImage+'<p>'+escapeHtml(label(product.description))+'</p>'+reference+'<div class="price"><div><b>'+priceFor(i)+'</b>'+
  (product.price === null ? '' : ' / '+unit(i))+'</div>'+ib('save:'+i,'heart',(saved.includes(i)?t('Unsave ','நீக்கு '):t('Save ','சேமி '))+nameOf(i),'saveDetail '+(saved.includes(i)?'loved':''))+'</div><div class="price">'+step(i,qty,'q')+
  (product.price === null ? '' : '<b data-detail-total>'+priceFor(i,qty)+'</b>')+'</div>'+btn('buy:'+i,t('Add to bag','கூடையில் சேர்'),'primary'))
}
function showBag(focusAction){
 const rows=Object.keys(bag).map(i=>'<div class="line bag-line" data-bag-item="'+i+'">'+photo(i)+'<div class="grow">'+escapeHtml(nameOf(i))+'<small>'+priceFor(i,bag[i])+' · '+bag[i]+' × '+unit(i)+'</small></div>'+step(i,bag[i],'b')+'</div>').join('')
 const pending = hasPendingPrice()
 openPanel(t('Your bag','உங்கள் கூடை'),rows?rows+
  '<div class="price"><b>'+t('Subtotal','மொத்தம்')+'</b><b>'+(pending ? pendingPrice() : money(total()))+'</b></div>'+
  (pending && total() ? '<p class="muted">'+t('Priced items: ','விலை தெரிந்த பொருட்கள்: ')+money(total())+'</p>' : '')+
  (pending ? '<p class="notice">'+t('Gift prices must be confirmed with the shop before checkout.','தொடர்வதற்கு முன் பரிசுகளின் விலையைக் கடையில் உறுதிப்படுத்தவும்.')+'</p>' :
   btn('checkout',t('Checkout','தொடரவும்'),'primary'))+
  btn('continue',t('Continue shopping','மேலும் வாங்க'),'line'):t('Your bag is empty.','கூடை காலியாக உள்ளது.')+btn('gifts',t('Shop gifts','பரிசுகளைப் பாருங்கள்'),'primary'))
 if (focusAction) (panel.querySelector('[data-act="'+focusAction+'"]') ?? panel.querySelector('.counter button, [data-act="continue"], [data-act="gifts"]'))?.focus()
}
function checkout(){
 const pickup=fulfil=='pickup',fee=pickup?0:50
 openPanel(t('Checkout preview','முன்னோட்டம்'),`<p class="notice">${t('Demo only. No payment, order or message will be sent.','இது மாதிரி மட்டுமே. பணம், ஆர்டர் அல்லது செய்தி அனுப்பப்படாது.')}</p>
 <div class="choices">${btn('pickup',t('Store pickup','நேரில் பெற'),pickup?'selected':'')}${btn('delivery',t('Delivery','டெலிவரி'),pickup?'':'selected')}</div>
 <p>${pickup?t('Collect at Malar','மலர் கடையில் பெறவும்'):t('Sample address · Madurai','மாதிரி முகவரி · மதுரை')}</p>
 <select aria-label="${t('Time','நேரம்')}" id="time"><option>${t('Today','இன்று')} · 5–7 PM</option><option>${t('Tomorrow','நாளை')} · 8–10 AM</option></select>
 <div class="price">${t('Items','பொருட்கள்')}<span>${money(total())}</span></div>
 <div class="price">${t('Delivery fee','டெலிவரி கட்டணம்')}<span>${money(fee)}</span></div>
 <div class="price"><b>${t('Total','மொத்தம்')}</b><b>${money(total()+fee)}</b></div>
 <label><input type="checkbox" id="wa"> ${t('Preview a WhatsApp update','WhatsApp செய்தி முன்னோட்டம்')}</label>${btn('finish',t('Place demo order','மாதிரி ஆர்டர்'),'primary')}${btn('bag',t('Edit bag','கூடையை மாற்றவும்'),'line')}`)
}
function finish(){
 const amount=money(total()+(fulfil=='delivery'?50:0)),time=$('#time').value,wa=$('#wa').checked
 openPanel(t('Demo complete','மாதிரி முடிந்தது'),`<img src="bloom.svg" width="80" height="80" alt="" class="confirmation-flower"><p>${t('Your sample order','மாதிரி ஆர்டர்')} · ${amount} · ${time}</p>${wa?'<p class="notice">WhatsApp · '+t('Preview','முன்னோட்டம்')+'<br><b>Malar · மலர்</b><br>'+t('Your items are confirmed for ','உங்கள் பொருட்கள் உறுதி செய்யப்பட்டன · ')+time+'<br>'+t('Total','மொத்தம்')+' '+amount+'</p>':''}<p class="muted">${t('No real order was placed or message sent.','ஆர்டர் பதிவாகவில்லை. செய்தி அனுப்பப்படவில்லை.')}</p>${btn('home',t('Back to home','முகப்பு'),'primary')}`)
 bag={};persist();chrome()
}
function navigate(action){
 panel.close()
 if(action=='home'){filter='gifts';products();window.scrollTo({top:0});return}
 filter=action;products();$('#shop').scrollIntoView()
}
function action(a, trigger){
 const [key,i,index]=a.split(':')
 switch(key){
 case 'gifts':
  if(i || trigger.classList.contains('gift-filter')){
   filter = a
   return products({focusFilter: true})
  }
  return navigate(a)
 case 'all':case 'home':case 'cat':case 'occasion':return navigate(a)
 case 'continue':case 'close':return panel.close()
 case 'lang':
  panel.close()
  $('#toast').classList.remove('show')
  ta=!ta
  persist()
  render()
  $('#actions [data-act="lang"]').focus({preventScroll: true})
  return
 case 'menu':return openPanel(t('Menu','பட்டியல்'),[['gifts','Gifts','பரிசுகள்'],['all','Shop flowers','மலர்கள்'],['occasions','Occasions','நிகழ்வுகள்'],['prices','Today’s prices','இன்றைய விலை'],['saved','Wishlist','விருப்பங்கள்'],['lang','தமிழ்','English']].map(([a,en,tm])=>btn(a,t(en,tm),'line')).join(''))
 case 'catalog':return openPanel(t('Shop flowers','மலர்கள்'),btn('all',t('All flowers','அனைத்து மலர்களும்'),'line')+cats.map((c,i)=>btn('cat:'+i,photo(i)+label(c),'line')).join(''))
 case 'occasions':return openPanel(t('Occasions','நிகழ்வுகள்'),occasions.map((c,i)=>btn('occasion:'+i,photo(c[2][0])+label(c),'line')).join(''))
 case 'prices':return openPanel(t('Today’s prices','இன்றைய விலை'),'<p class="muted">'+t('Sample prices · Select a flower to see details.','மாதிரி விலை · விவரங்களுக்கு மலரைத் தேர்ந்தெடுக்கவும்.')+'</p>'+list([1,8,4,3,2,0,7,5,6]))
 case 'search': {
  const ids = [...gifts.map(p => p.id), ...order]
  openPanel(t('Find gifts or flowers','பரிசுகள் அல்லது மலர்களைத் தேடுக'),'<input type="search" aria-label="'+t('Search','தேடுக')+'" placeholder="'+t('Try jute or jasmine','சணல் அல்லது மல்லிகை')+'"><div id="results">'+list(ids)+'</div>')
  const input = panel.querySelector('input')
  input.focus()
  input.oninput = () => {
   const query = input.value.trim().toLowerCase()
   const matching = ids.filter(id => {
    const {name, category, collection, description} = getProduct(id)
    const categoryNames = collection === 'gifts' ? giftCategories[category] : cats[category]
    return [id,...name,...categoryNames,...description].join(' ').toLowerCase().includes(query)
   })
   $('#results').innerHTML = list(matching)||'<p>'+t('No products found. Try another name.','வேறு பெயரில் தேடவும்.')+'</p>'
  }
  return
 }
 case 'saved':return openPanel(t('Saved products','விருப்பப் பொருட்கள்'),saved.length?list(saved):t('Tap a heart to save a product.','பொருளைச் சேமிக்க இதயத்தைத் தொடவும்.')+btn('gifts',t('Shop gifts','பரிசுகளைப் பாருங்கள்'),'primary'))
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
 case 'detail':qty=1;photoIndex=0;return detail(i)
 case 'photo':
  photoIndex = Number(index)
  panel.querySelector('.product-photo img').src = getProduct(i).images[photoIndex]
  for (const thumbnail of panel.querySelectorAll('.thumbnail')){
   thumbnail.setAttribute('aria-pressed', String(thumbnail === trigger))
  }
  return
 case 'qminus':case 'qplus': {
  qty = Math.max(1, qty + (key === 'qplus' ? 1 : -1))
  panel.querySelector('.counter span').textContent = qty
  const lineTotal = panel.querySelector('[data-detail-total]')
  if (lineTotal) lineTotal.textContent = priceFor(i, qty)
  return
 }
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
 case 'bplus':case 'bminus': {
  bag[i] += key === 'bplus' ? 1 : -1
  if (!bag[i]) delete bag[i]
  const top = panel.scrollTop
  persist()
  chrome()
  showBag(a)
  if (bag[i]) panel.scrollTop = top
  document.dispatchEvent(new Event('malar:bag'))
  return
 }
 case 'bag':return showBag()
 case 'pickup':case 'delivery':fulfil=key;return checkout()
 case 'checkout':return hasPendingPrice() ? showBag() : checkout()
 case 'finish':return finish()
 }
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b){if(b.matches('a'))e.preventDefault();action(b.dataset.act,b)}if(e.target===panel){const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()}})
render()

import('./animations.js')
