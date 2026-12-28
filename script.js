const produk = [
  ["Padi","Pangan",16000,"Gabah dari lahan di Semarang."],
  ["Jagung","Pangan",10000,"Jagung pipil dari lahan di Demak."],
  ["Kedelai","Pangan",15000,"Kedelai dari lahan di Ungaran."],
  ["Cabai","Hortikultura",20000,"Cabai segar dari lahan di Kendal."],
  ["Tomat","Hortikultura",10000,"Tomat segar dari lahan di Mranggen."],
  ["Bawang Merah","Hortikultura",30000,"Bawang merah dari lahan di Demak."]
];
const $ = id => document.getElementById(id);
const rp = n => "Rp" + n.toLocaleString("id-ID");
let dipilih = 0;

function tampil(){
  const q = $("cari").value.toLowerCase(), k = $("kategori").value;
  $("daftar").innerHTML = produk.map((p,i) => (!p[0].toLowerCase().includes(q) || (k && p[1]!==k)) ? "" :
    `<div class="col-md-4"><div class="card h-100 shadow-sm"><div class="foto"><img src="img/${p[0].toLowerCase()}.jpg" alt="${p[0]}"></div><div class="card-body">
     <span class="badge text-bg-${p[1]==="Pangan"?"primary":"success"}">${p[1]}</span><h5 class="mt-2">${p[0]}</h5><p>${p[3]}</p>
     <div class="d-flex justify-content-between"><b>${rp(p[2])}/kg</b><button class="btn btn-outline-success btn-sm" onclick="detail(${i})">Detail</button></div></div></div></div>`).join("") || "<p>Produk tidak ditemukan.</p>";
}
function detail(i){
  dipilih = i;
  $("judul").textContent = produk[i][0];
  $("info").textContent = produk[i][3] + " Harga " + rp(produk[i][2]) + " per kg.";
  bootstrap.Modal.getOrCreateInstance($("modal")).show();
}
function hitung(){
  const p = produk[$("pilih").value], j = Number($("jumlah").value);
  $("total").value = rp($("pilih").value !== "" && j > 0 ? p[2]*j : 0);
}
produk.forEach((p,i) => $("pilih").add(new Option(p[0], i)));
$("cari").oninput = $("kategori").onchange = tampil;
$("pilih").onchange = $("jumlah").oninput = hitung;
$("pesanIni").onclick = () => { $("pilih").value = dipilih; hitung(); $("pesan").scrollIntoView(); };
$("form").onsubmit = e => {
  e.preventDefault();
  const f = e.target;
  f.classList.add("was-validated");
  if(!f.checkValidity()) return;
  $("hasil").textContent = `Pemesanan berhasil!
Nama: ${$("nama").value}
Email: ${$("email").value}
Telepon: ${$("telp").value}
Produk: ${produk[$("pilih").value][0]}
Jumlah: ${$("jumlah").value} kg
Total: ${$("total").value}
Keterangan: ${$("ket").value || "-"}`;
  $("hasil").classList.remove("d-none");
  f.reset(); f.classList.remove("was-validated"); hitung();
};

const cek = e => {
  const el = e.target;
  el.classList.toggle("is-invalid", !el.checkValidity());
  el.classList.toggle("is-valid", el.checkValidity() && el.required);
};
$("form").addEventListener("input", cek);
$("form").addEventListener("focusout", e => { if(e.target.matches("input,select")) cek(e); });
$("form").addEventListener("reset", () => $("form").querySelectorAll(".is-valid,.is-invalid").forEach(el => el.classList.remove("is-valid","is-invalid")));
tampil();

const layanan = [["Sewa lahan","hektare/musim",3000000],["Sewa traktor","hari",350000],["Sewa pompa air","hari",100000],["Sewa gudang panen","bulan",250000],["Tenaga tanam","orang/hari",90000],["Bibit","kg",25000],["Pupuk","karung",150000]];
$("item").innerHTML = layanan.map((l,i) => `<div class="row g-2 mb-2 align-items-center"><label class="col-8" for="q${i}">${l[0]} <small class="text-muted">${rp(l[2])} per ${l[1]}</small></label><div class="col-4"><input type="number" class="form-control" id="q${i}" min="0" value="0"><div class="invalid-feedback">Isi angka bulat, minimal 0.</div></div></div>`).join("");
const rincian = () => layanan.map((l,i) => ({nama:l[0], qty:Math.max(0, Number($("q"+i).value)), harga:l[2]})).filter(x => x.qty > 0);
const jumlahSewa = () => rincian().reduce((a,x) => a + x.qty*x.harga, 0);

$("sewa").addEventListener("input", cek);
$("sewa").addEventListener("focusout", e => { if(e.target.matches("input")) cek(e); });
$("sewa").addEventListener("input", () => {
  $("totalSewa").textContent = rp(jumlahSewa());
  if(rincian().length) $("itemError").classList.add("d-none");
});

$("sewa").onsubmit = e => {
  e.preventDefault();
  const f = e.target;
  f.classList.add("was-validated");
  const kosong = !rincian().length;
  $("itemError").classList.toggle("d-none", !kosong);
  if(!f.checkValidity() || kosong) return $("nota").classList.add("d-none");
  $("nota").textContent = `Nota sewa\nNama: ${$("penyewa").value}\nMulai: ${$("mulai").value}\n` +
    rincian().map(x => `${x.nama} x ${x.qty} = ${rp(x.qty*x.harga)}`).join("\n") + `\nTotal: ${rp(jumlahSewa())}`;
  $("nota").classList.remove("d-none");
};