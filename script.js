const CONFIG = {
  waNumber: "6285896240043",         
  address: "Marinasi.in · Pringsewu, Lampung", 
  hours: "Pre-order Senin–Selasa (antar Kamis) dan Kamis–Jumat (antar Minggu/Senin)", 
  instagram: "",    
};
const AYAM = ["Ayam Ungkep Kuning","Ayam Bakar Pedes Manis","Ayam Bawang Putih"];
const IKAN = ["Nila","Lele"];
const PRODUCTS = [
  { id:1, img:"img/PACK HEMAT.png", cat:"Ayam", name:"Ayam Marinasi – Pack Hemat", desc:"Isi 2 potong, pas untuk satu dua porsi. Pilih bumbu favoritmu, tinggal masak.", weight:"isi 2 potong", price:16000,
    choices:[{label:"Pilih bumbu", opts:AYAM}] },
  { id:3, img:"img/IKAN NILA BUMBU KUNING.png", cat:"Ikan", name:"Ikan Nila Bumbu Kuning", desc:"Nila segar dengan bumbu kuning yang meresap. Tinggal goreng.", weight:"isi 2 / 4 ekor", price:23000, price4:42000,
    choices:[{label:"Pilih isi", opts:["Isi 2 ekor","Isi 4 ekor"]}] },
  { id:4, img:"img/LELE OKE LE.jpg", cat:"Ikan", name:"Lele Bumbu Kuning", desc:"Lele segar dengan bumbu kuning yang meresap. Tinggal goreng.", weight:"isi 2 / 4 ekor (1 kg isi 8–10 ekor)", price:15000, price4:27000,
    choices:[{label:"Pilih isi", opts:["Isi 2 ekor","Isi 4 ekor"]}] },
  { id:2, img:"img/AYAM UNGKEP.jpg", cat:"Ayam", name:"Ayam Marinasi – Pack Keluarga", desc:"Isi 4 potong, cukup untuk makan bersama. Pilih bumbu favoritmu, tinggal masak.", weight:"isi 4 potong", price:28000,
    choices:[{label:"Pilih bumbu", opts:AYAM}] },
  { id:5, img:"img/ANAK KOST.png", cat:"Paket Bundling", name:"Bundling Anak Kos (Combo Personal)", desc:"1 pack ayam isi 2 potong + 1 pack ikan.", weight:"1 ayam + 1 ikan", price:30000, priceNila:37000, save:"Lele hemat Rp1.000 · Nila hemat Rp2.000",
    choices:[{label:"Bumbu ayam", opts:AYAM},{label:"Ikan", opts:IKAN}] },
  { id:6, img:"img/DUO LAUK.png", cat:"Paket Bundling", name:"Bundling Duo Lauk (Combo Praktis)", desc:"1 pack ayam isi 4 potong + 1 pack ikan.", weight:"1 ayam + 1 ikan", price:41000, priceNila:49000, save:"Hemat Rp2.000",
    choices:[{label:"Bumbu ayam", opts:AYAM},{label:"Ikan", opts:IKAN}] },
  { id:7, img:"img/STOK KELUARGA.png", cat:"Paket Bundling", name:"Bundling Stok Keluarga (4 Pack)", desc:"2 pack ayam isi 4 potong + 2 pack ikan. Mau beda bumbu atau ikan? Tulis di chat WhatsApp.", weight:"2 ayam + 2 ikan", price:83000, priceNila:98000, save:"Lele hemat Rp3.000 · Nila hemat Rp4.000",
    choices:[{label:"Bumbu ayam", opts:AYAM},{label:"Ikan", opts:IKAN}] },
  /* Produk baru: isi harga, hapus tanda komentar di awal baris.
  { id:8, img:"img/mujair.jpg", cat:"Ikan", name:"Mujair Bumbu Kuning", desc:"Mujair berbumbu kuning. Tinggal goreng.", weight:"isi ? ekor", price:0 },
  { id:9, img:"img/tahu-tempe.jpg", cat:"Lauk", name:"Tahu Tempe Ungkep", desc:"Tahu dan tempe berbumbu kuning.", weight:"isi ? potong", price:0 },
  */
];
/* =============================================== */

const rupiah = n => "Rp " + n.toLocaleString("id-ID");
const priceOf = (p, v) => {
  if (p.price4 && v.includes("Isi 4 ekor")) return p.price4;
  if (p.priceNila && v.includes("Nila")) return p.priceNila;
  return p.price;
};
const $ = id => document.getElementById(id);
let cart = {};          // { "id|pilihan1|pilihan2": qty }
let category = "Semua";

function parseKey(k){
  const [id, ...v] = k.split("|");
  return { p: PRODUCTS.find(x => x.id == id), v };
}

function renderProducts(){
  $("grid").innerHTML = PRODUCTS
    .filter(p => category === "Semua" || p.cat === category)
    .map(p => `
      <article class="card">
        <div class="ph card-img">
          ${p.img ? `<img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.remove()">` : ""}
          <span>Foto ${p.name}</span>
        </div>
        <div class="card-body">
          <div class="meta"><span class="tag">${p.cat}</span><span>${p.weight}</span></div>
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
          ${(p.choices||[]).map(c => `
            <label class="opt">${c.label}
              <select>${c.opts.map(o => `<option>${o}</option>`).join("")}</select>
            </label>`).join("")}
          ${p.save ? `<div class="save">${p.save}</div>` : ""}
          <div class="buy">
            <span class="price">${p.price4 ? "Isi 2: " + rupiah(p.price) + "<br>Isi 4: " + rupiah(p.price4) : p.priceNila ? "Lele " + rupiah(p.price) + "<br>Nila " + rupiah(p.priceNila) : rupiah(p.price)}</span>
            <button class="add" data-id="${p.id}">Tambah</button>
          </div>
        </div>
      </article>`).join("");
}

function renderCart(){
  const items = Object.keys(cart).map(k => ({ k, q: cart[k], ...parseKey(k) }));
  const count = items.reduce((s,i) => s + i.q, 0);
  const total = items.reduce((s,i) => s + i.q * priceOf(i.p, i.v), 0);
  $("cartCount").textContent = count;
  $("cartTotal").textContent = rupiah(total);
  $("cartFab").hidden = count === 0;
  $("cartList").innerHTML = items.length
    ? items.map(i => `
      <li>
        <div><div class="ci-name">${i.p.name}</div><div class="ci-price">${i.v.length ? i.v.join(" · ") + " · " : ""}${rupiah(priceOf(i.p, i.v))}</div></div>
        <div class="qty">
          <button data-dec="${i.k}" aria-label="Kurangi">−</button>
          <span>${i.q}</span>
          <button data-inc="${i.k}" aria-label="Tambah">+</button>
        </div>
      </li>`).join("")
    : `<li class="empty">Belum ada pesanan. Pilih produk dulu, ya.</li>`;
  if(!items.length) toggleDrawer(false);
}

function toggleDrawer(open){
  $("drawer").classList.toggle("open", open);
  $("scrim").classList.toggle("show", open);
  $("drawer").setAttribute("aria-hidden", String(!open));
  $("drawer").inert = !open;
}

function waLink(text){
  return `https://wa.me/${CONFIG.waNumber}?text=${encodeURIComponent(text)}`;
}

function checkout(){
  const items = Object.keys(cart).map(k => ({ k, q: cart[k], ...parseKey(k) }));
  if(!items.length) return;
  const lines = items.map(i => `• ${i.p.name}${i.v.length ? " (" + i.v.join(", ") + ")" : ""} x${i.q} = ${rupiah(priceOf(i.p, i.v) * i.q)}`);
  const total = items.reduce((s,i) => s + i.q * priceOf(i.p, i.v), 0);
  const msg = `Halo Marinasi.in, saya mau pesan:\n${lines.join("\n")}\n\nTotal: ${rupiah(total)}\n\nNama:\nAlamat:`;
  window.open(waLink(msg), "_blank", "noopener");
}

// Events
$("grid").addEventListener("click", e => {
  const btn = e.target.closest(".add");
  if(!btn) return;
  const picks = [...btn.closest(".card").querySelectorAll("select")].map(s => s.value);
  const key = [btn.dataset.id, ...picks].join("|");
  cart[key] = (cart[key] || 0) + 1;
  btn.classList.remove("pop"); void btn.offsetWidth; btn.classList.add("pop");
  renderCart();
});
$("cartList").addEventListener("click", e => {
  const inc = e.target.dataset.inc, dec = e.target.dataset.dec;
  if(inc) cart[inc]++;
  if(dec && --cart[dec] <= 0) delete cart[dec];
  renderCart();
});
document.querySelectorAll(".filter").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".filter").forEach(x => x.classList.remove("active"));
  b.classList.add("active");
  category = b.dataset.cat;
  renderProducts();
}));
$("cartFab").onclick = () => toggleDrawer(true);
$("closeDrawer").onclick = $("scrim").onclick = () => toggleDrawer(false);
$("clearCart").onclick = () => { cart = {}; renderCart(); };
$("checkout").onclick = checkout;
const general = () => window.open(waLink("Halo Marinasi.in, saya mau tanya produk."), "_blank", "noopener");
$("navWa").onclick = $("stepsWa").onclick = general;
document.addEventListener("keydown", e => { if(e.key === "Escape") toggleDrawer(false); });

$("footAddr").textContent = CONFIG.address;
$("footHours").textContent = CONFIG.hours;
if(CONFIG.instagram){ $("footIg").href = CONFIG.instagram; $("footIg").hidden = false; }
renderProducts();
renderCart();
// Ganti foto kartu ayam sesuai bumbu yang dipilih
const FOTO_BUMBU = {
  "Ayam Bakar Pedes Manis": "img/AYAM BAKAR.jpg",
  "Ayam Bawang Putih": "img/AYAM BAWANG PUTIH.jpg"
};
$("grid").addEventListener("change", e => {
  const card = e.target.closest(".card");
  const p = PRODUCTS.find(x => x.id === Number(card.querySelector(".add").dataset.id));
  const img = card.querySelector(".card-img img");
  if(p.cat !== "Ayam" || !img) return;
  img.src = FOTO_BUMBU[e.target.value] || p.img;
  img.alt = e.target.value;
});