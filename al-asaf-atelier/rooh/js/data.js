/* ====================================================================
   Al-Asaf ATELIER — Data Layer
   Replace image URLs / copy with real catalogue data when ready.
   ==================================================================== */

const IMG = {
  heroWoman1: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&q=80",
  heroWoman1b:"https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1200&q=80",
  woman2:     "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&q=80",
  woman2b:    "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=900&q=80",
  woman3:     "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=900&q=80",
  woman3b:    "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=900&q=80",
  woman4:     "https://images.unsplash.com/photo-1551803091-e20673f15770?w=900&q=80",
  woman4b:    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900&q=80",
  fabric1:    "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=900&q=80",
  fabric1b:   "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900&q=80",
  rack:       "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1200&q=80",
  store:      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1200&q=80",
  detail1:    "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=1100&q=80",
  detail2:    "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=1100&q=80",
  about1:     "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=1200&q=80",
  insta1:     "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&q=80",
  insta2:     "https://images.unsplash.com/photo-1521577352947-9bb58764b69a?w=600&q=80",
  insta3:     "https://images.unsplash.com/photo-1469398715555-76331a6c7c9b?w=600&q=80",
  insta4:     "https://images.unsplash.com/photo-1485125639709-a60c3a500bf1?w=600&q=80",
  insta5:     "https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?w=600&q=80",
  insta6:     "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80",
};

const COLLECTIONS = [
  { slug:"women", name:"Women's House", count:64, img:IMG.woman2 },
  { slug:"unstitched", name:"Unstitched", count:48, img:IMG.fabric1b },
  { slug:"summer", name:"Summer Linen", count:30, img:IMG.woman3 },
  { slug:"winter", name:"Winter Khaddar", count:22, img:IMG.woman4 },
  { slug:"festive", name:"Festive & Bridal", count:24, img:IMG.detail1 },
];

/* Each product: id, name, edit (sub-line), collections[], price, sale, badge,
   img, imgHover, rating, reviews, sizes[], colors[{name,hex}], desc, material, care, isNew, isBest */
const PRODUCTS = [
  { id:"alasaf-zara", name:"Zara — Ivory Chikankari", edit:"Luxury Lawn '26", collections:["women","summer","new"], price:18500, sale:22000, badge:"new", img:IMG.heroWoman1, imgHover:IMG.heroWoman1b, rating:4.8, reviews:62, sizes:["XS","S","M","L","XL"], colors:[{name:"Ivory",hex:"#EFE6D6"},{name:"Sage",hex:"#A9B79B"}], desc:"A hand-chikankari lawn three-piece, cut for warm-weather elegance with a fluid silhouette that moves with you. Each motif is drawn and stitched by master karigars in our Lahore atelier.", material:"100% Combed Lawn Cotton, hand embroidery thread", care:"Dry clean recommended. Iron on reverse at low heat." , isNew:true },
  { id:"alasaf-meher", name:"Meher — Emerald Silk", edit:"Festive '26", collections:["women","festive"], price:32000, badge:"bestseller", img:IMG.woman2, imgHover:IMG.woman2b, rating:4.9, reviews:108, sizes:["S","M","L"], colors:[{name:"Emerald",hex:"#1E4438"},{name:"Ink",hex:"#211D17"}], desc:"Raw silk kurta with hand-finished tilla border, designed for evenings that call for quiet drama. Fully lined with a fitted bodice and a flared hem.", material:"Pure Raw Silk, tilla thread embroidery", care:"Dry clean only. Store folded in muslin.", isBest:true },
  { id:"alasaf-sahar", name:"Sahar — Golden Heritage", edit:"Bridal Couture", collections:["women","festive"], price:145000, badge:"limited", img:IMG.woman3, imgHover:IMG.woman3b, rating:5.0, reviews:19, sizes:["S","M","L","XL"], colors:[{name:"Gold",hex:"#B6873E"}], desc:"A heritage bridal piece in zardozi and aari work, made in limited editions of fifteen pieces per season. Comes with matching dupatta and hand-finished trousers.", material:"Silk organza base, zardozi & aari embroidery", care:"Professional dry clean only.", isLimited:true },
  { id:"alasaf-aila", name:"Aila — Ecru Linen", edit:"Daywear", collections:["women","summer"], price:9800, badge:"", img:IMG.woman4, imgHover:IMG.woman4b, rating:4.6, reviews:41, sizes:["XS","S","M","L"], colors:[{name:"Ecru",hex:"#EFE6D6"},{name:"Taupe",hex:"#9C9182"}], desc:"An easy linen two-piece for everyday wear, breathable and unfussy with a relaxed straight cut.", material:"100% Linen", care:"Machine wash cold, hang to dry." },
  { id:"alasaf-mira", name:"Mira — Cream Jacquard", edit:"Unstitched '26", collections:["women","unstitched","sale"], price:7400, sale:8900, badge:"sale", img:IMG.fabric1, imgHover:IMG.fabric1b, rating:4.5, reviews:33, sizes:["Unstitched"], colors:[{name:"Cream",hex:"#EFE6D6"},{name:"Rose",hex:"#C9938A"}], desc:"Three-piece unstitched jacquard suiting fabric — shirt, trouser and dupatta — ready for your tailor of choice.", material:"Cotton Jacquard", care:"Hand wash separately in cold water." },
  { id:"alasaf-rida", name:"Rida — Pearl Chiffon", edit:"Luxury Pret", collections:["women","festive"], price:26500, badge:"", img:IMG.woman2b, imgHover:IMG.woman2, rating:4.7, reviews:54, sizes:["XS","S","M","L"], colors:[{name:"Pearl",hex:"#F7F1E8"}], desc:"Layered chiffon kurta with hand-sewn pearl detailing along the neckline, finished with a silk slip.", material:"Pure Chiffon, silk lining", care:"Dry clean only." },
  { id:"alasaf-anaya", name:"Anaya — Sage Cotton", edit:"Daywear", collections:["women","summer"], price:6200, badge:"", img:IMG.woman3b, imgHover:IMG.woman3, rating:4.4, reviews:27, sizes:["XS","S","M","L","XL"], colors:[{name:"Sage",hex:"#A9B79B"},{name:"Ivory",hex:"#EFE6D6"}], desc:"A breathable cotton kurta for warm days, with side slits and a curved hem for easy movement.", material:"100% Cotton", care:"Machine wash cold." },
  { id:"alasaf-laila", name:"Laila — Antique Gold", edit:"Festive '26", collections:["women","festive","new"], price:48000, badge:"new", img:IMG.woman4b, imgHover:IMG.woman4, rating:4.9, reviews:22, sizes:["S","M","L"], colors:[{name:"Gold",hex:"#B6873E"}], desc:"An antique-gold festive set with gota detailing along the sleeves and hem, paired with a net dupatta.", material:"Net & Silk blend, gota embroidery", care:"Dry clean only.", isNew:true },
  { id:"alasaf-tilla", name:"Tilla Unstitched 3pc", edit:"Unstitched '26", collections:["unstitched","women"], price:5600, badge:"", img:IMG.fabric1, imgHover:IMG.fabric1b, rating:4.5, reviews:46, sizes:["Unstitched"], colors:[{name:"Blush",hex:"#C9938A"},{name:"Ivory",hex:"#EFE6D6"}], desc:"Embroidered lawn unstitched three-piece — shirt front, trouser and dupatta.", material:"Lawn Cotton", care:"Hand wash separately." },
  { id:"alasaf-zoya", name:"Zoya — Wool Shawl Set", edit:"Winter '26", collections:["women","winter"], price:16800, badge:"bestseller", img:IMG.store, imgHover:IMG.rack, rating:4.8, reviews:24, sizes:["XS","S","M","L","XL"], colors:[{name:"Slate",hex:"#5b5a55"},{name:"Camel",hex:"#b08a5d"}], desc:"A brushed wool kurta set with a matching hand-woven shawl, designed for layered winter dressing without losing softness.", material:"Wool blend", care:"Dry clean only.", isBest:true },
];

const TESTIMONIALS = [
  { quote:"The finish is extraordinary — every thread feels like a quiet promise. This has become my forever wardrobe house.", name:"Sana Mahmood", loc:"Karachi", rating:5 },
  { quote:"I ordered the festive set for my sister's mehndi and the embroidery work was beyond anything I'd seen at this price point.", name:"Hira Sheikh", loc:"Lahore", rating:5 },
  { quote:"Fast shipping to Dubai, beautifully packaged, and the unstitched lawn tailored perfectly. Will be a repeat customer.", name:"Aleena Raza", loc:"Dubai", rating:4.9 },
];

const REVIEWS_SAMPLE = [
  { name:"Noor F.", rating:5, text:"Beautiful fabric quality and the embroidery is even nicer in person. True to size.", date:"2 weeks ago" },
  { name:"Sarah K.", rating:5, text:"Ordered for Eid and it arrived ahead of schedule, gorgeous packaging too.", date:"1 month ago" },
  { name:"Mahnoor A.", rating:4, text:"Lovely piece, slightly long for my height but the tailoring fixed that easily.", date:"1 month ago" },
];

function formatPKR(n){ return "Rs " + n.toLocaleString("en-PK"); }
function getProduct(id){ return PRODUCTS.find(p=>p.id===id); }
function relatedProducts(p, count=4){
  return PRODUCTS.filter(x=>x.id!==p.id && x.collections.some(c=>p.collections.includes(c))).slice(0,count);
}
