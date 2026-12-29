import photos from './product-images/products.json'

export const giftCategories = {
 combos: ['Gift sets', 'பரிசுத் தொகுப்புகள்'],
 bags: ['Gift bags', 'பரிசுப் பைகள்'],
 budget: ['Budget sets', 'சிக்கனத் தொகுப்புகள்'],
 bottles: ['Bottles & flasks', 'குடுவைகள்']
}

const categoryIds = {
 'Combo packs': 'combos',
 Bag: 'bags',
 'Budget Friendly Combos': 'budget',
 Bottles: 'bottles'
}

// One entry per source SKU. Set prices in rupees here after owner confirmation.
export const giftPrices = {}

const copy = {
 128: ['வரலட்சுமி தொகுப்பு 3', 'A purple drawstring pouch paired with haldi and kumkum.', 'மஞ்சள், குங்குமத்துடன் ஊதா நிறச் சுருக்குப் பை.'],
 129: ['வரலட்சுமி தொகுப்பு 4', 'A printed gift bag paired with a small festive tray.', 'சிறிய விழாத் தட்டுடன் அச்சிட்ட பரிசுப் பை.'],
 130: ['வரலட்சுமி தொகுப்பு 5', 'A patterned pouch with bangles and festive accessories.', 'வளையல்கள், விழாப் பொருட்களுடன் அச்சிட்ட பை.'],
 131: ['வரலட்சுமி தொகுப்பு 6', 'A pale patterned pouch with a printed tin and festive accessories.', 'அச்சிட்ட டின், விழாப் பொருட்களுடன் வெளிர் நிறப் பை.'],
 132: ['வரலட்சுமி தொகுப்பு 7', 'A handled gift bag alongside a ribbed canister and festive accessories.', 'கைப்பிடிப் பை, வரிக்கோடுள்ள குடுவை மற்றும் விழாப் பொருட்கள்.'],
 134: ['வரலட்சுமி தொகுப்பு 11', 'A festive handled bag with an orange pouch and accessories.', 'ஆரஞ்சு நிறச் சிறுபை, விழாப் பொருட்களுடன் கைப்பிடிப் பை.'],
 142: ['லேசர் தனிப்பயன் டின் தொகுப்பு', 'A patterned tin and a blue-handled bag. Confirm engraving options with the shop.', 'அச்சிட்ட டின், நீலக் கைப்பிடிப் பை. லேசர் வடிவத்தை கடையில் உறுதி செய்யவும்.'],
 143: ['ஜெர்மன் சில்வர் பரிசுப் பைத் தொகுப்பு', 'An illustrated gift bag paired with a round tray.', 'வட்டத் தட்டுடன் ஓவியம் அச்சிட்ட பரிசுப் பை.'],
 147: ['நகைப் பெட்டி தொகுப்பு', 'A floral thank-you bag paired with a patterned keepsake box.', 'அச்சிட்ட நகைப் பெட்டியும் மலர் வடிவ நன்றிப் பையும்.'],
 148: ['8 அங்குல ஜெர்மன் சில்வர் தொகுப்பு', 'An 8-inch German silver gift set with colourful packaging options shown.', 'வண்ணப் பரிசுப் பை வடிவங்களுடன் 8 அங்குல ஜெர்மன் சில்வர் தொகுப்பு.'],
 149: ['சாளரக் குடுவைத் தொகுப்பு', 'A windowed canister paired with a floral gift bag.', 'உள்ளே தெரியும் குடுவையுடன் மலர் அச்சுப் பரிசுப் பை.'],
 156: ['லேசர் அச்சு நைஸ் குடுவைத் தொகுப்பு', 'A bottle and illustrated gift bag. Confirm laser-print options with the shop.', 'குடுவையும் ஓவியப் பையும். லேசர் அச்சு விருப்பங்களை கடையில் உறுதி செய்யவும்.'],
 162: ['துருப்பிடிக்காத எஃகுத் தட்டுத் தொகுப்பு 1', 'A square steel plate paired with a kolam-print bag.', 'கோல அச்சுப் பையுடன் சதுர எஃகுத் தட்டு.'],
 164: ['துருப்பிடிக்காத எஃகுத் தட்டுத் தொகுப்பு 3', 'A square steel plate paired with an illustrated gift bag.', 'ஓவியம் அச்சிட்ட பரிசுப் பையுடன் சதுர எஃகுத் தட்டு.'],
 165: ['வளைகாப்புப் பரிசுத் தொகுப்பு 1', 'A blue-handled baby shower bag paired with a floral tin.', 'மலர் வடிவ டின்னுடன் நீலக் கைப்பிடி வளைகாப்புப் பை.'],
 166: ['வளைகாப்புப் பரிசுத் தொகுப்பு 2', 'A baby shower bag with gold footprints and a square steel plate.', 'தங்க நிறப் பாத அச்சுப் பையும் சதுர எஃகுத் தட்டும்.'],
 74: ['மறுபரிசுத் தொகுப்பு 1', 'A red-handled thank-you bag paired with a patterned tin.', 'அச்சிட்ட டின்னுடன் சிவப்புக் கைப்பிடி நன்றிப் பை.'],
 78: ['மறுபரிசுத் தொகுப்பு 5', 'A purple drawstring pouch with bangles and festive accessories.', 'வளையல்கள், விழாப் பொருட்களுடன் ஊதாச் சுருக்குப் பை.'],
 80: ['மறுபரிசுத் தொகுப்பு 6', 'A red-trimmed gift bag paired with a pink bottle.', 'இளஞ்சிவப்புக் குடுவையுடன் சிவப்பு ஓரமுள்ள பரிசுப் பை.'],
 81: ['வளைகாப்புப் பரிசுத் தொகுப்பு', 'A footprint-print baby shower bag paired with a festive tin.', 'விழா டின்னுடன் பாத அச்சு வளைகாப்புப் பை.'],
 157: ['கோல வடிவ நெய்யாத பை', 'A non-woven bag with a traditional kolam print.', 'பாரம்பரியக் கோலம் அச்சிட்ட நெய்யாத பை.'],
 158: ['முருகன் நெய்யாத பை', 'A handled non-woven bag with an illustration of Murugan.', 'முருகன் ஓவியம் அச்சிட்ட கைப்பிடியுள்ள நெய்யாத பை.'],
 159: ['பிச்வாய் நெய்யாத பை', 'A Pichwai-print gift bag shown with bright contrasting handles.', 'மாறுபட்ட வண்ணக் கைப்பிடிகளுடன் பிச்வாய் அச்சுப் பை.'],
 160: ['நன்றி அச்சிட்ட நெய்யாத பை', 'A non-woven thank-you bag with a floral wreath design.', 'மலர் வளையத்துடன் நன்றி அச்சிட்ட நெய்யாத பை.'],
 161: ['வளைகாப்பு நெய்யாத பை', 'A non-woven baby shower bag with playful pink and blue motifs.', 'இளஞ்சிவப்பு, நீல வடிவங்களில் நெய்யாத வளைகாப்புப் பை.'],
 170: ['12 × 12 சணல் பை', 'A square jute bag with decorative borders and colourful handles.', 'அலங்கார ஓரங்களும் வண்ணக் கைப்பிடிகளும் கொண்ட சதுரச் சணல் பை.'],
 171: ['மெட்ராஸ் கட்டம் சணல் பை', 'A jute bag in bright Madras checks with contrasting trim.', 'வண்ணமயமான மெட்ராஸ் கட்டங்களும் மாறுபட்ட ஓரமும் கொண்ட சணல் பை.'],
 172: ['மலர் வடிவ நன்றிப் பை', 'A purple-handled non-woven bag with a floral thank-you print.', 'மலர் நன்றி அச்சும் ஊதாக் கைப்பிடியும் கொண்ட நெய்யாத பை.'],
 173: ['விநாயகர் நெய்யாத பை', 'A non-woven gift bag with a Vinayagar motif in several colours.', 'பல வண்ணங்களில் காட்டப்பட்ட விநாயகர் அச்சு நெய்யாத பை.'],
 174: ['முருகன் கேன்வாஸ் பை', 'A canvas gift bag featuring an illustrated Murugan design.', 'முருகன் ஓவியம் கொண்ட கேன்வாஸ் பரிசுப் பை.'],
 175: ['வளைகாப்பு கேன்வாஸ் பை', 'A printed baby shower canvas bag shown in blue and pink designs.', 'நீலம், இளஞ்சிவப்பு வடிவங்களில் காட்டப்பட்ட கேன்வாஸ் வளைகாப்புப் பை.'],
 176: ['வளைகாப்பு நெய்யாத கைப்பிடிப் பை', 'A non-woven party bag with matching handles and baby shower prints.', 'பொருத்தமான கைப்பிடியும் வளைகாப்பு அச்சும் கொண்ட நெய்யாத பை.'],
 51: ['நன்றி அச்சிட்ட காகிதப் பை', 'A handled paper gift bag with an all-over print.', 'முழுவதும் அச்சிட்ட கைப்பிடியுள்ள காகிதப் பரிசுப் பை.'],
 52: ['வடிவ அச்சுக் காகித நன்றிப் பை', 'A printed paper bag with cord handles for thank-you gifts.', 'நன்றிப் பரிசுகளுக்கான கயிற்றுக் கைப்பிடியுள்ள அச்சுக் காகிதப் பை.'],
 53: ['முழுச் சணல் கட்டைப் பை', 'A traditional jute katta pai shown in assorted prints.', 'பல அச்சு வடிவங்களில் காட்டப்பட்ட பாரம்பரியச் சணல் கட்டைப் பை.'],
 54: ['7 × 9 பிவிசி நன்றிப் பை', 'A PVC thank-you bag with a floral print and rounded handles.', 'மலர் அச்சும் வளைந்த கைப்பிடிகளும் கொண்ட பிவிசி நன்றிப் பை.'],
 55: ['10 × 12 சாளரப் பை', 'A handled bag with a clear front window and decorative trim.', 'தெளிவான முன்சாளரமும் அலங்கார ஓரமும் கொண்ட கைப்பிடிப் பை.'],
 56: ['8 × 10 சாளரப் பை', 'A compact handled bag with a clear front window.', 'தெளிவான முன்சாளரமுள்ள சிறிய கைப்பிடிப் பை.'],
 57: ['8 × 10 அச்சிட்ட சணல் பை', 'A patterned jute gift bag shown with several handle colours.', 'பல கைப்பிடி வண்ணங்களில் காட்டப்பட்ட அச்சிட்ட சணல் பை.'],
 87: ['விநாயகர் சணல் பை', 'A jute gift bag with a Vinayagar print and contrasting handles.', 'விநாயகர் அச்சும் மாறுபட்ட வண்ணக் கைப்பிடிகளும் கொண்ட சணல் பை.'],
 88: ['கலம்காரி சணல் பை', 'A jute bag with a Kalamkari-patterned panel.', 'கலம்காரி வடிவப் பகுதியுடன் கூடிய சணல் பை.'],
 89: ['வளைகாப்பு சணல் பை', 'A jute baby shower bag shown in purple and natural tones.', 'ஊதா, இயற்கைச் சணல் வண்ணங்களில் காட்டப்பட்ட வளைகாப்புப் பை.'],
 90: ['அச்சிட்ட பரிசுப் பைகள்', 'A selection of handled bags with all-over prints.', 'முழுவதும் அச்சிட்ட கைப்பிடிப் பரிசுப் பை வடிவங்கள்.'],
 28: ['3 அங்குல டின் தொகுப்பு', 'A 3-inch tin with a gift bag, haldi and kumkum.', 'பரிசுப் பை, மஞ்சள், குங்குமத்துடன் 3 அங்குல டின்.'],
 29: ['6 அங்குல டின் தொகுப்பு', 'A 6-inch tin with a gift bag, haldi and kumkum.', 'பரிசுப் பை, மஞ்சள், குங்குமத்துடன் 6 அங்குல டின்.'],
 33: ['6oup கண்ணாடிக் குடுவை', 'A glass bottle shown with coloured sleeves and matching lids.', 'வண்ண உறைகளும் பொருத்தமான மூடிகளும் கொண்ட கண்ணாடிக் குடுவை.'],
 34: ['நைஸ் கண்ணாடிக் குடுவை', 'A glass bottle shown in a range of pastel finishes.', 'பல வெளிர் நிறங்களில் காட்டப்பட்ட கண்ணாடிக் குடுவை.'],
 35: ['யூத் குடுவை', 'A slim bottle with a contrasting lid, shown in several colours.', 'மாறுபட்ட மூடியுடன் பல வண்ணங்களில் காட்டப்பட்ட மெலிந்த குடுவை.'],
 36: ['பன்னி குடுவை', 'A compact bottle with a bunny-style lid in assorted colours.', 'பல வண்ணங்களில் முயல் வடிவ மூடியுடன் சிறிய குடுவை.'],
 40: ['வெற்றிட பிளாஸ்க் தொகுப்பு', 'A boxed vacuum flask set with matching cups.', 'பொருத்தமான கோப்பைகளுடன் பெட்டியில் வரும் வெற்றிட பிளாஸ்க் தொகுப்பு.']
}

const featured = ['147', '159', '28', '40']
const displayNames = {
 52: 'Patterned thank-you paper bag',
 156: 'Nice bottle combo with laser print'
}

export const gifts = [
 ...featured.map(id => photos.find(product => product.id === id)),
 ...photos.filter(product => !featured.includes(product.id))
].map(({id, name, category, images}) => {
 const [tamilName, enDescription, taDescription] = copy[id]
 return {
  id: 'gift-' + id,
  collection: 'gifts',
  category: categoryIds[category],
  name: [displayNames[id] ?? name, tamilName],
  description: [enDescription, taDescription],
  unit: ['item', 'பொருள்'],
  price: giftPrices[id] ?? null,
  images: images.map(path => 'product-images/' + path)
 }
})
