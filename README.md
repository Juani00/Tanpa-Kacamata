# Tanpa Kacamata

Ekstensi browser simple dan ringan yang menerapkan tampilan gelap (dark mode) pada website, untuk membuat pengalaman membaca menjadi lebih nyaman di layar.

## Fitur

- Dark mode otomatis pada website yang dikunjungi
- Tombol aktif/nonaktif untuk semua website
- Pengecualian untuk website yang tidak ingin menerapkan dark mode
- Gambar dan video tetap tampil dengan warna mendekati aslinya

## Cara Instalasi

1. Unduh atau clone repositori ini.
2. Jika menggunakan Google Chrome, Buka bagian `chrome://extensions`
   Jika menggunakan Microsoft Edge, BUka bagian `edge://extensions`).
   "untuk search engine lain, belum dicoba namun seperti nya bisa dengan melakukan cara yang sama".

  <img width="1355" height="202" alt="image" src="https://github.com/user-attachments/assets/6a253b37-e83f-432b-a2f7-51a63c05a8dc" />


3. Aktifkan **Developer mode**.

   
   <img width="184" height="159" alt="image" src="https://github.com/user-attachments/assets/4fa311e0-28d2-4d47-9cf9-9eace01ee0d6" />

4. Klik **Load unpacked**, lalu pilih folder proyek ini.

 
   <img width="183" height="202" alt="image" src="https://github.com/user-attachments/assets/076cbc69-aa2d-4ef5-b154-ba040e54ea09" />
  
    <img width="1340" height="602" alt="Screenshot from 2026-12-25 23-27-32-blurred" src="https://github.com/user-attachments/assets/c9f1ae41-1e55-4536-96a3-f465f28b74f3" />




## Contoh Hasil Penerapan ekstensi
  > Tanpa Dark Mode
 
<img width="1240" height="727" alt="image" src="https://github.com/user-attachments/assets/53ae1460-7f08-4ec6-826b-05877c9e8011" />

  > Dengan Dark Mode

<img width="1240" height="727" alt="image" src="https://github.com/user-attachments/assets/a6c558f5-6386-4ca3-b4fd-08ee5659d72e" />



## Struktur Proyek

```
├── manifest.json   # Konfigurasi ekstensi (Manifest V3)
├── icons/          # Ikon ekstensi
├── popup/          # Menu pengaturan
├── scripts/        # Logika pada halaman web
└── styles/         # Gaya dark mode
```

## Teknologi

HTML, CSS, JavaScript, dan WebExtensions API (Manifest V3).

## Cara Kerja

Warna halaman dibalik dengan filter CSS `invert()` dan `hue-rotate()`, kemudian gambar dan video dibalik kembali.

## Keterbatasan

- Warna pada sebagian website, terutama gambar latar, dapat terlihat tidak wajar/aneh.


## Tentang Proyek

Proyek ini dibuat sebagai sarana belajar dan seru-seruan aja,
pengembangan ekstensi browser masih dalam versi awal 0.1.0 ( MINOR.PATCH )
