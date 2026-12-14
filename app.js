const recipes = [
 {id:"ayam-saus",name:"Ayam Saus Gurih",category:"Lauk",time:30,difficulty:"Mudah",portions:3,featured:1,image:"assets/ayam-saus.jpg",description:"Potongan ayam berbalut saus manis gurih dengan bawang bombai. Nikmat untuk lauk nasi hangat.",ingredients:[["ayam fillet, potong kecil",350,"g"],["bawang bombai, iris",1,"buah"],["bawang putih, cincang",3,"siung"],["saus tomat",3,"sdm"],["saus sambal",1,"sdm"],["kecap manis",2,"sdm"],["garam dan lada",1,"secukupnya"],["tepung maizena",2,"sdm"]],steps:["Bumbui ayam dengan garam dan lada, lalu baluri tipis dengan maizena.","Goreng ayam hingga matang dan berwarna keemasan. Tiriskan.","Tumis bawang putih dan bawang bombai sampai harum dan sedikit layu.","Masukkan saus tomat, saus sambal, kecap manis, dan sedikit air. Aduk rata.","Masukkan ayam, aduk sampai saus melapisi ayam. Cicipi dan sajikan hangat."]},
 {id:"mac-cheese",name:"Mac and Cheese Creamy",category:"Makanan utama",time:25,difficulty:"Mudah",portions:2,featured:2,image:"assets/mac-cheese.jpg",description:"Makaroni dengan saus keju lembut dan creamy. Comfort food praktis untuk makan siang atau malam.",ingredients:[["makaroni",180,"g"],["susu cair",250,"ml"],["keju cheddar parut",100,"g"],["mentega",1,"sdm"],["tepung terigu",1,"sdm"],["bawang putih bubuk",0.5,"sdt"],["garam dan lada",1,"secukupnya"]],steps:["Rebus makaroni dalam air mendidih hingga al dente, lalu tiriskan.","Lelehkan mentega dengan api kecil. Tambahkan tepung dan aduk sekitar satu menit.","Tuang susu sedikit demi sedikit sambil diaduk agar tidak menggumpal.","Masukkan keju dan bawang putih bubuk. Aduk sampai saus mengental dan keju meleleh.","Masukkan makaroni, bumbui dengan garam dan lada, lalu sajikan selagi hangat."]},
 {id:"tempe-mendoan",name:"Tempe Goreng Daun Bawang",category:"Camilan",time:20,difficulty:"Mudah",portions:3,featured:3,image:"assets/tempe-mendoan.jpg",description:"Tempe berbalut adonan berbumbu dan daun bawang. Enak untuk camilan sore atau pendamping makan.",ingredients:[["tempe, iris tipis",250,"g"],["tepung terigu",100,"g"],["tepung beras",2,"sdm"],["daun bawang, iris",2,"batang"],["bawang putih, haluskan",2,"siung"],["ketumbar bubuk",0.5,"sdt"],["air",150,"ml"],["garam",0.5,"sdt"],["minyak untuk menggoreng",1,"secukupnya"]],steps:["Campurkan tepung terigu, tepung beras, bawang putih, ketumbar, garam, dan air hingga menjadi adonan.","Masukkan irisan daun bawang, lalu aduk rata.","Celupkan tempe ke adonan hingga terlapisi.","Goreng dalam minyak panas dengan api sedang hingga bagian luar keemasan. Untuk tekstur mendoan yang lembut, jangan terlalu lama.","Tiriskan dan sajikan bersama cabai rawit atau sambal kecap."]},
 {id:"tempe-kacang-panjang",name:"Tumis Tempe Kacang Panjang",category:"Lauk",time:20,difficulty:"Mudah",portions:3,featured:4,image:"assets/tempe-kacang-panjang.jpg",description:"Tumis rumahan yang hemat dan mengenyangkan, dengan kacang panjang renyah serta tempe gurih.",ingredients:[["tempe, potong dadu",200,"g"],["kacang panjang, potong",200,"g"],["bawang merah, iris",4,"siung"],["bawang putih, iris",2,"siung"],["cabai merah, iris",2,"buah"],["kecap manis",2,"sdm"],["air",100,"ml"],["garam dan gula",1,"secukupnya"],["minyak",1,"sdm"]],steps:["Goreng tempe sebentar sampai permukaannya sedikit kecokelatan, lalu sisihkan.","Tumis bawang merah, bawang putih, dan cabai hingga harum.","Masukkan kacang panjang dan aduk selama beberapa menit.","Tambahkan tempe, kecap manis, air, garam, dan sedikit gula.","Masak hingga kacang panjang matang tetapi masih sedikit renyah. Koreksi rasa sebelum disajikan."]},
 {id:"kwetiau-goreng",name:"Kwetiau Goreng Rumahan",category:"Makanan utama",time:20,difficulty:"Mudah",portions:2,featured:5,image:"assets/kwetiau-goreng.jpg",description:"Kwetiau gurih dengan telur, sayuran, dan bumbu sederhana. Cepat dibuat saat ingin makan yang praktis.",ingredients:[["kwetiau basah",300,"g"],["telur",2,"butir"],["sawi hijau",1,"ikat kecil"],["kol, iris",100,"g"],["bawang putih, cincang",2,"siung"],["kecap manis",2,"sdm"],["saus tiram",1,"sdm"],["lada dan garam",1,"secukupnya"],["minyak",1,"sdm"]],steps:["Pisahkan kwetiau perlahan agar tidak menggumpal. Jika terlalu kaku, bilas sebentar dengan air hangat lalu tiriskan.","Panaskan minyak, tumis bawang putih sampai harum.","Masukkan telur dan orak-arik. Tambahkan kol dan sawi, masak hingga sedikit layu.","Masukkan kwetiau, kecap manis, saus tiram, lada, dan garam.","Aduk cepat dengan api sedang sampai bumbu merata dan kwetiau panas. Sajikan segera."]},
 {id:"nasi-goreng",name:"Nasi Goreng Sosis",category:"Makanan utama",time:15,difficulty:"Mudah",portions:2,featured:6,image:"assets/nasi-goreng.jpg",description:"Menu andalan dari nasi sisa semalam, telur, dan sosis. Bumbunya fleksibel sesuai stok dapur.",ingredients:[["nasi putih dingin",400,"g"],["sosis, iris",2,"buah"],["telur",2,"butir"],["bawang putih, cincang",2,"siung"],["bawang merah, iris",3,"siung"],["kecap manis",2,"sdm"],["cabai, iris (opsional)",2,"buah"],["garam dan lada",1,"secukupnya"],["minyak",1,"sdm"]],steps:["Panaskan minyak. Tumis bawang putih, bawang merah, dan cabai sampai harum.","Masukkan sosis, tumis sampai sedikit kecokelatan.","Geser bahan ke sisi wajan, masukkan telur, lalu orak-arik sampai matang.","Masukkan nasi dingin dan kecap manis. Aduk sambil memecah gumpalan nasi.","Bumbui dengan garam dan lada. Aduk sampai panas merata, lalu sajikan dengan sayuran segar jika ada."]},
 {id:"cookies-cokelat",name:"Cookies Choco Chip",category:"Camilan",time:30,difficulty:"Sedang",portions:8,featured:7,image:"assets/cookies-cokelat.jpg",description:"Cookies rumahan dengan pinggiran keemasan dan potongan cokelat. Diamkan sebentar setelah dipanggang agar teksturnya set.",ingredients:[["tepung terigu",180,"g"],["mentega suhu ruang",100,"g"],["gula palem",80,"g"],["gula pasir",40,"g"],["telur",1,"butir"],["chocolate chips",100,"g"],["baking soda",0.5,"sdt"],["vanila",0.5,"sdt"],["garam",1,"sejumput"]],steps:["Panaskan oven ke 175°C. Siapkan loyang beralas kertas panggang.","Aduk mentega, gula palem, dan gula pasir sampai tercampur lembut.","Masukkan telur dan vanila, lalu aduk rata.","Campur tepung, baking soda, dan garam. Masukkan ke adonan, aduk secukupnya, lalu tambahkan chocolate chips.","Bentuk bulatan adonan dan beri jarak di loyang. Panggang 10–13 menit sampai pinggirnya keemasan.","Diamkan di loyang beberapa menit sebelum dipindahkan agar cookies tidak mudah hancur."]},
 {id:"martabak-mini",name:"Martabak Mini Manis",category:"Camilan",time:35,difficulty:"Sedang",portions:6,featured:8,image:"assets/martabak-mini.jpg",description:"Martabak mini dengan topping cokelat, kacang, atau keju. Cocok dibuat untuk camilan bersama keluarga.",ingredients:[["tepung terigu",200,"g"],["gula pasir",40,"g"],["telur",1,"butir"],["susu cair atau air",250,"ml"],["baking powder",0.5,"sdt"],["ragi instan",0.5,"sdt"],["garam",1,"sejumput"],["margarin",2,"sdm"],["meses, keju atau kacang",1,"secukupnya"],["susu kental manis",1,"secukupnya"]],steps:["Campur tepung, gula, baking powder, ragi, telur, dan susu. Aduk sampai licin.","Diamkan adonan sekitar 30 menit hingga muncul gelembung kecil.","Panaskan cetakan atau teflon kecil dengan api kecil. Olesi tipis margarin.","Tuang adonan. Tunggu hingga lubang-lubang terbentuk dan bagian atas mulai mengering.","Taburi sedikit gula, tutup sebentar sampai matang, lalu angkat.","Olesi margarin dan tambahkan topping pilihan serta susu kental manis."]},
 {id:"blue-lemonade",name:"Blue Lemonade Sparkling",category:"Minuman",time:5,difficulty:"Mudah",portions:2,featured:9,image:"assets/blue-lemonade.jpg",description:"Minuman lemon dingin berwarna biru dengan sensasi segar. Gunakan sirup biru nonalkohol dan soda untuk efek sparkling.",ingredients:[["sirup blue curaçao nonalkohol / sirup biru",4,"sdm"],["air lemon",2,"sdm"],["air soda dingin",400,"ml"],["es batu",1,"secukupnya"],["irisan lemon",2,"iris"]],steps:["Isi dua gelas dengan es batu.","Bagi sirup biru dan air lemon ke dalam gelas.","Tuang air soda dingin perlahan, lalu aduk ringan.","Hias dengan irisan lemon dan sajikan segera. Sesuaikan sirup dengan tingkat manis yang diinginkan."]},
 {id:"es-kuwut",name:"Es Kuwut Melon",category:"Minuman",time:10,difficulty:"Mudah",portions:2,featured:10,image:"assets/es-kuwut.jpg",description:"Minuman segar dengan melon, jeruk nipis, biji selasih, dan es. Pas untuk cuaca panas.",ingredients:[["melon, serut",200,"g"],["air matang dingin",400,"ml"],["air jeruk nipis",2,"sdm"],["biji selasih, rendam",1,"sdm"],["sirup melon atau gula cair",3,"sdm"],["es batu",1,"secukupnya"],["daun mint (opsional)",2,"lembar"]],steps:["Rendam biji selasih dalam air sampai mengembang, lalu tiriskan.","Masukkan melon serut ke dalam gelas atau wadah.","Tambahkan air dingin, air jeruk nipis, dan sirup melon. Aduk rata.","Masukkan biji selasih dan es batu.","Cicipi, sesuaikan rasa manis dan asam, lalu beri daun mint bila suka."]},
];

const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
let activeCategory = "Semua";
let searchTerm = "";
let sortMode = "featured";
let currentRecipe = null;
let servings = 2;
let toastTimer;
let favorites = new Set();
try { favorites = new Set(JSON.parse(localStorage.getItem("dapurRasaFavorites") || "[]")); } catch(e) {}

function escapeHTML(value){return String(value).replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function saveFavorites(){try{localStorage.setItem("dapurRasaFavorites",JSON.stringify([...favorites]));}catch(e){}}
function showToast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2300);}
function visibleRecipes(){
 let list=recipes.filter(r=>{
  const matchesCategory=activeCategory==="Semua"||r.category===activeCategory;
  const haystack=(r.name+" "+r.category+" "+r.description+" "+r.ingredients.map(i=>i[0]).join(" ")).toLowerCase();
  return matchesCategory&&haystack.includes(searchTerm.toLowerCase());
 });
 if(sortMode==="az") list.sort((a,b)=>a.name.localeCompare(b.name,"id"));
 else if(sortMode==="time") list.sort((a,b)=>a.time-b.time);
 else list.sort((a,b)=>a.featured-b.featured);
 return list;
}
function cardHTML(r){
 return `<article class="recipe-card" tabindex="0" role="button" data-open-recipe="${r.id}" aria-label="Buka resep ${escapeHTML(r.name)}">
  <div class="card-image"><img src="${r.image}" alt="${escapeHTML(r.name)}" loading="lazy"><span class="card-category">${escapeHTML(r.category)}</span><button class="heart-button ${favorites.has(r.id)?"saved":""}" data-favorite="${r.id}" aria-label="${favorites.has(r.id)?"Hapus dari":"Simpan ke"} favorit" aria-pressed="${favorites.has(r.id)}">${favorites.has(r.id)?"♥":"♡"}</button></div>
  <div class="card-info"><div class="card-overline"><span>RESEP ${String(r.featured).padStart(2,"0")}</span><span>${r.difficulty.toUpperCase()}</span></div><h3>${escapeHTML(r.name)}</h3><p>${escapeHTML(r.description)}</p><div class="card-bottom"><span>◷ ${r.time} menit · ${r.portions} porsi</span><span class="card-arrow">↗</span></div></div>
 </article>`;
}
function renderRecipes(){
 const list=visibleRecipes();
 $("#recipe-grid").innerHTML=list.map(cardHTML).join("");
 $("#result-count").textContent=`${list.length} resep ${list.length===1?"ditemukan":"ditemukan"}`;
 $("#empty-state").hidden=list.length!==0;
 $("#recipe-grid").hidden=list.length===0;
 $("#fav-count").textContent=favorites.size;
 renderFavorites();
}
function renderFavorites(){
 const list=recipes.filter(r=>favorites.has(r.id));
 $("#favorites-intro").textContent=list.length?`${list.length} resep sudah kamu simpan. Siap dibuka lagi kapan saja.`:"Tekan ikon hati pada resep untuk menyimpannya di sini.";
 $("#favorite-strip").innerHTML=list.length?list.map(r=>`<article class="favorite-mini" data-open-recipe="${r.id}" tabindex="0" role="button"><img src="${r.image}" alt="" loading="lazy"><div><strong>${escapeHTML(r.name)}</strong><span>${r.time} menit · ${escapeHTML(r.category)}</span></div></article>`).join(""):`<div class="favorite-empty">♡ <span>Resep yang kamu simpan akan muncul di sini.</span></div>`;
}
function toggleFavorite(id){
 if(favorites.has(id)){favorites.delete(id);showToast("Resep dihapus dari favorit.");}
 else{favorites.add(id);showToast("Resep tersimpan di favorit.");}
 saveFavorites();renderRecipes();
 if(currentRecipe&&currentRecipe.id===id)updateModalFavorite();
}
function formatAmount(amount, unit, factor){
 if(unit==="secukupnya"||unit==="sejumput") return unit;
 const value=amount*factor;
 const rounded=Math.round(value*100)/100;
 return `${Number.isInteger(rounded)?rounded:rounded.toLocaleString("id-ID",{maximumFractionDigits:2})} ${unit}`;
}
function openRecipe(id){
 const r=recipes.find(item=>item.id===id);if(!r)return;
 currentRecipe=r;servings=r.portions;
 $("#modal-image").src=r.image;$("#modal-image").alt=r.name;
 $("#modal-category").textContent=r.category.toUpperCase()+" · RESEP "+String(r.featured).padStart(2,"0");
 $("#modal-title").textContent=r.name;$("#modal-description").textContent=r.description;
 $("#modal-time").textContent=`◷ ${r.time} menit`;$("#modal-difficulty").textContent=`● ${r.difficulty}`;$("#modal-portions").textContent=`↗ ${r.portions} porsi`;
 renderIngredients();$("#modal-steps").innerHTML=r.steps.map(step=>`<li>${escapeHTML(step)}</li>`).join("");
 updateModalFavorite();$("#copy-feedback").textContent="";
 $("#recipe-modal").hidden=false;document.body.style.overflow="hidden";$("#modal-close").focus();
}
function renderIngredients(){
 if(!currentRecipe)return;
 const factor=servings/currentRecipe.portions;
 $("#serving-count").textContent=servings;
 $("#ingredient-count").textContent=`(${currentRecipe.ingredients.length})`;
 $("#modal-ingredients").innerHTML=currentRecipe.ingredients.map((item,i)=>`<label class="ingredient-item"><input type="checkbox"><span>${escapeHTML(formatAmount(item[1],item[2],factor))} ${escapeHTML(item[0])}</span></label>`).join("");
 $("#modal-portions").textContent=`↗ ${servings} porsi`;
}
function updateModalFavorite(){
 if(!currentRecipe)return;
 const saved=favorites.has(currentRecipe.id);
 $("#modal-favorite").textContent=saved?"♥ Tersimpan":"♡ Simpan";
 $("#modal-favorite").style.color=saved?"var(--orange)":"";
}
function closeRecipe(){$("#recipe-modal").hidden=true;document.body.style.overflow="";currentRecipe=null;}
function recipeText(){
 if(!currentRecipe)return "";
 const factor=servings/currentRecipe.portions;
 return `${currentRecipe.name}\n${currentRecipe.description}\nPorsi: ${servings} | Waktu: ${currentRecipe.time} menit\n\nBAHAN-BAHAN\n${currentRecipe.ingredients.map(i=>"- "+formatAmount(i[1],i[2],factor)+" "+i[0]).join("\n")}\n\nLANGKAH MEMASAK\n${currentRecipe.steps.map((s,i)=>(i+1)+". "+s).join("\n")}`;
}
$("#recipe-grid").addEventListener("click",e=>{
 const fav=e.target.closest("[data-favorite]");
 if(fav){e.stopPropagation();toggleFavorite(fav.dataset.favorite);return;}
 const card=e.target.closest("[data-open-recipe]");if(card)openRecipe(card.dataset.openRecipe);
});
$("#recipe-grid").addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches(".recipe-card")){e.preventDefault();openRecipe(e.target.dataset.openRecipe);}});
$("#favorite-strip").addEventListener("click",e=>{const card=e.target.closest("[data-open-recipe]");if(card)openRecipe(card.dataset.openRecipe);});
$("#favorite-strip").addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-open-recipe]"))openRecipe(e.target.dataset.openRecipe);});
$$(".filter").forEach(btn=>btn.addEventListener("click",()=>{$$(".filter").forEach(b=>b.classList.toggle("active",b===btn));activeCategory=btn.dataset.category;renderRecipes();}));
$("#search-input").addEventListener("input",e=>{searchTerm=e.target.value.trim();renderRecipes();});
$("#sort-select").addEventListener("change",e=>{sortMode=e.target.value;renderRecipes();});
$("#reset-search").addEventListener("click",()=>{$("#search-input").value="";searchTerm="";activeCategory="Semua";$$(".filter").forEach(b=>b.classList.toggle("active",b.dataset.category==="Semua"));renderRecipes();});
$("#modal-close").addEventListener("click",closeRecipe);
$("#recipe-modal").addEventListener("click",e=>{if(e.target===$("#recipe-modal"))closeRecipe();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#recipe-modal").hidden)closeRecipe();});
$("#serving-minus").addEventListener("click",()=>{if(servings>1){servings--;renderIngredients();}});
$("#serving-plus").addEventListener("click",()=>{if(servings<20){servings++;renderIngredients();}});
$("#modal-favorite").addEventListener("click",()=>{if(currentRecipe)toggleFavorite(currentRecipe.id);});
$("#print-recipe").addEventListener("click",()=>window.print());
$("#copy-ingredients").addEventListener("click",async()=>{
 if(!currentRecipe)return;
 const text=recipeText();
 try{await navigator.clipboard.writeText(text);$("#copy-feedback").textContent="Resep berhasil disalin.";}
 catch(e){const ta=document.createElement("textarea");ta.value=text;document.body.appendChild(ta);ta.select();try{document.execCommand("copy");$("#copy-feedback").textContent="Resep berhasil disalin.";}catch(err){$("#copy-feedback").textContent="Salin manual dari daftar bahan.";}ta.remove();}
});
$$("[data-open-recipe]").filter(el=>!el.closest("#recipe-grid")&&!el.closest("#favorite-strip")).forEach(el=>el.addEventListener("click",()=>openRecipe(el.dataset.openRecipe)));
$("#menu-toggle").addEventListener("click",()=>{const nav=$(".main-nav");const open=nav.classList.toggle("open");$("#menu-toggle").setAttribute("aria-expanded",String(open));$("#menu-toggle").textContent=open?"×":"☰";});
$$(".main-nav a").forEach(a=>a.addEventListener("click",()=>{$(".main-nav").classList.remove("open");$("#menu-toggle").setAttribute("aria-expanded","false");$("#menu-toggle").textContent="☰";}));
renderRecipes();
