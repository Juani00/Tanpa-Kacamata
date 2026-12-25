// Berjalan di setiap website yang dibuka
const root = document.documentElement;
const site = location.hostname;

// mengecek Apakah website ini memang sudah gelap
// seperti hal nya dengan hidup kamu ? (◞‸◟)💧
function isAlreadyDark() {
  for (const el of [document.body, root]) {
    if (!el) continue;
    const warna = getComputedStyle(el).backgroundColor.match(/[\d.]+/g) || [];
    const [r, g, b, a = 1] = warna.map(Number);
    if (a > 0) return 0.299 * r + 0.587 * g + 0.114 * b < 128; // tingkat kecerahan
  }

  return false; 
}

// merubah website menjadi gelap jika diaktifkan di popup
async function apply() {
  const { enabled = true, excluded = [] } =
    await chrome.storage.sync.get(["enabled", "excluded"]);

  root.classList.remove("dm-on"); // lepas dulu agar warna asli bisa dicek
  if (!enabled || excluded.includes(site)) return;
  if (document.readyState !== "loading" && isAlreadyDark()) return;
  root.classList.add("dm-on");
}


/* cek ulang saat pertama kali dibuka
   karena DOMContentLoaded tidak akan dipicu jika halaman sudah selesai dimuat
   jadi kita harus memanggilnya/apply secara manual
   dan juga untuk menghindari bug di beberapa website yang tidak memicu DOMContentLoaded
   seperti hal nya dengan hidup kamu ? (◞‸◟)💧 
*/
apply(); 
document.addEventListener("DOMContentLoaded", apply); 
chrome.storage.onChanged.addListener(apply); 
