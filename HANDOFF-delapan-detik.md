# HANDOFF: Delapan Detik (Remotion)

Terakhir diperbarui: setelah pengiriman CTA (`CTA.tsx`, `2d/CtaPanel`), semua scene sudah ditulis. Sebelumnya: P3 Jaminan (`P3Jaminan.tsx`, `3d/ThumbsUp`, `2d/Chip` diperluas). Sebelumnya: P2 Harga (`P2Harga.tsx`, `2d/PriceCard`). Sebelumnya: P1 Reveal (`P1Reveal.tsx`, `3d/SitoInView`, `2d/LogoReveal`). Sebelumnya: S5 Twist (`S5Twist.tsx`, `2d/CheckCard`, `2d/CeoSprite` diperluas). Sebelumnya: S4 Hasil kosong (`S4HasilKosong.tsx`, `2d/Countdown`, `3d/Phone` diperluas). Sebelumnya: S3 Mencari (`S3Mencari.tsx`, `3d/Lobby`, `3d/Phone`), S2 CEO yakin (`S2CeoYakin.tsx`, `3d/MeetingRoom`, `2d/CeoSprite`, `2d/Chip`). Sebelumnya: S1 Hook (`S1Hook.tsx`, `3d/CityScene`, `3d/Digit8`, `3d/Contract`, `components/SkyBackdrop`). Scaffold sebelumnya: struktur, theme, composition, Root, index, 9 scene placeholder.

## 1. Instruksi untuk Claude penerus
- Pakai skill **/siteworthy-remotion** dan ikuti **mode lanjutan** di SKILL.md.
- Baca file ini dan `src/` terbaru **sebelum** menulis kode. Kalau Josh belum mengunggah zip `src/` terbaru, **minta dulu**. Jangan merekonstruksi dari ingatan.
- Jangan mengubah scene ✅, theme, atau komponen bersama tanpa diminta. Jangan kirim ulang kit.
- Jangan menjalankan render/npm di server. Jangan membuat VO, SFX, atau musik (Josh membuat sendiri).
- Gaya jawab: Indonesia santai ("bro"), emoji, penjelasan dengan analogi.
- Kerjakan mulai dari 🟡/⬜ pertama kecuali Josh minta scene lain. Setelah selesai, kirim kode + HANDOFF yang diperbarui.

## 2. Konsep lengkap (disalin utuh)

# 🎬 Delapan Detik — Paket Produksi Lengkap (Siteworthy)

---

## 1. Ringkasan

| Item | Isi |
|---|---|
| **Judul** | Delapan Detik |
| **Tujuan** | Dapat klien (hardselling) + naikkan followers |
| **Durasi** | 30 detik = **900 frame** @ 30 fps |
| **Rasio** | Landscape 16:9 (1920×1080) |
| **Penawaran** | **Landing Page, mulai Rp500.000, 7 hari, revisi 1x** |
| **CTA** | "DM Siteworthy" (besar, diucapkan, tampil 4 detik) |
| **Karakter** | **Sito** (3D) dan **CEO** (2D, tanpa nama, dibuat seolah 3D) |
| **Jenis hook** | Angka janggal + mulai dari akhir |

**Perubahan dari ide awal:**
- Payoff diganti dari Business Website menjadi **Landing Page**.
- Pemilik bisnis **tidak dinamai**, cukup disebut **"CEO"**. Calon klien juga tanpa nama.
- Environment dibuat **hidup** (lalu lintas, awan, bayangan bergeser, daun bergoyang) dengan **warna realistis** seperti kota di pagi hari. Palet lama (Coral/Plum) dibuang.

**Asumsi (bisa Josh tolak):**
1. Karena hardselling, Siteworthy baru muncul di **detik 16.0**, bukan 3-5 detik terakhir. 3 detik pertama tetap bersih dari unsur iklan.
2. Cerita **fiktif**, dan angka "Rp2 miliar" hanya ilustrasi. Jangan dibingkai sebagai kisah klien nyata.
3. Tidak ada klaim hasil pasti dan tidak ada klaim "slot terbatas".
4. Font tetap font brand (Manrope + Inter), ukuran dibesarkan.

---

## 2. Hook detik 0

**Teks di layar (frame 0, langsung penuh, tanpa fade):** `8 detik. Kontrak Rp2 miliar pindah.` (6 kata)

**Visual frame 0:** kamera terbang cepat menyusuri jalan di antara gedung kaca pagi hari. Angka **"8" 3D raksasa** di tengah sudah retak dan serpihannya berhamburan. Selembar **kontrak 3D** (kertas putih krem + segel merah) melesat dari gedung kiri ke gedung kanan. Mobil, awan, dan bayangan sudah bergerak sejak frame 0.

**Kenapa menghentikan scroll:**
- **Angka janggal:** "8 detik" bertabrakan dengan "Rp2 miliar", jadi otak langsung bertanya "kok bisa secepat itu?".
- **Mulai dari akhir:** penonton melihat akibatnya (kontrak pindah) tapi sebabnya disembunyikan.
- Bisa dipahami **tanpa suara**, dan ada gerakan besar di frame 0.
- VO dramatis mulai di **frame 0** dan menceritakan persis yang terjadi di layar.

---

## 3. Peta rantai penasaran

| Loop | Pertanyaan | Dibuka | Ditutup |
|---|---|---|---|
| L1 | Kok kontrak Rp2 miliar bisa pindah dalam 8 detik? | 0.0 dtk | 16.0 dtk (hitung mundur habis, kontrak mendarat) |
| L2 | CEO yakin menang, lalu kenapa kalah? | 2.5 dtk | 14.0 dtk |
| L3 | Calon klien mencari apa, dan ketemu apa? | 5.5 dtk | 8.0-12.0 dtk |
| L4 | Dalam sisa waktu itu, ia pilih siapa? | 8.0 dtk | 12.0-16.0 dtk |
| L5 | Apa bedanya perusahaan yang menang? | 12.0 dtk | 14.0 dtk ("bukti") |
| L6 | Bagaimana caranya punya bukti itu? | 14.0 dtk | 16.0 dtk (Siteworthy muncul) |
| L7 | Berapa harganya dan berapa lama? | 16.0 dtk | 19.5-26.0 dtk |

Tidak ada detik yang kosong tanpa loop terbuka. Hitung mundur **8 → 0 berjalan dari detik 8.0 sampai 16.0** sebagai "jam pasir" yang menahan penonton.

---

## 4. Scene breakdown (900 frame)

| Scene | Detik | Frame (30fps) | Visual (2D/3D) | Teks di layar | VO | Pertanyaan di kepala penonton | SFX |
|---|---|---|---|---|---|---|---|
| **S1 Hook** | 0.0-2.5 | 0-75 (75) | **3D:** kota pagi, angka "8" retak, kontrak melesat antar gedung | "8 detik. Kontrak Rp2 miliar pindah." | "Delapan detik. Kontrak pindah." | Kok bisa 8 detik? | #1, #2, #3 |
| **S2 CEO yakin** | 2.5-5.5 | 75-165 (90) | **3D:** ruang rapat berjendela kota. **2D fake-3D:** CEO di kursi, mengetuk meja, melirik jam. Kursi tamu kosong | "CEO ini yakin menang." + chip kecil "Proposal terlengkap" | "CEO ini yakin menang." | Kalau yakin menang, kenapa kalah? | #4 |
| **S3 Mencari** | 5.5-8.0 | 165-240 (75) | **3D:** kamera turun ke depan lobi kaca. Ponsel 3D melayang, kolom pencarian mengetik | "Calon klien mencari perusahaannya." | "Calon klien mencari perusahaannya." | Ketemu apa? | #5 |
| **S4 Hasil kosong** | 8.0-12.0 | 240-360 (120) | **3D:** ponsel miring, layar menampilkan satu kartu "akun lama" dan halaman kosong. **2D fake-3D:** angka hitung mundur **8 → 4** | "Hanya akun lama. Dua tahun tanpa kabar." | "Hanya akun lama. Dua tahun tanpa kabar." | Lalu ia pilih siapa? Sisa waktunya berapa? | #6 (tick x4), #7 |
| **S5 Twist** | 12.0-16.0 | 360-480 (120) | **2D fake-3D:** hitung mundur **4 → 0**, tiga kartu ✓ (Layanan, Portofolio, Kontak) menyala satu per satu. **3D:** kontrak meluncur melintasi kota dan mendarat di gedung seberang saat angka 0. CEO 2D menunduk di sudut (1 detik terakhir) | "Bukan harga. Bukan kualitas. Tapi **bukti**." | "Bukan harga. Bukan kualitas. Tapi bukti." | Gimana caranya punya bukti itu? | #6 (tick x4), #8, #9 |
| **P1 Reveal** | 16.0-19.5 | 480-585 (105) | **3D:** Sito melompat masuk ke kota yang sama. **2D:** logo Siteworthy (muncul pertama kali) | "Siteworthy" + "Bisnis Anda mudah dicek." | "Siteworthy membuat bisnis Anda mudah dicek." | Apa yang ditawarkan? Berapa? | #10 |
| **P2 Harga** | 19.5-23.0 | 585-690 (105) | **2D fake-3D:** kartu "Landing Page" melayang miring, harga besar. **3D:** Sito menunjuk kartu | "Landing Page" + "Mulai **Rp500.000**" | "Landing Page, mulai lima ratus ribu." | Butuh waktu berapa lama? | #11 |
| **P3 Jaminan** | 23.0-26.0 | 690-780 (90) | **2D fake-3D:** dua chip "7 hari" dan "Revisi 1x" pop. **3D:** Sito mengacungkan jempol | "**7 hari**" + "**Revisi 1x**" | "Tujuh hari. Revisi satu kali." | Gimana mulainya? | #12 |
| **CTA** | 26.0-30.0 | 780-900 (120) | **2D fake-3D:** panel + tombol biru besar. **3D:** Sito menunjuk tombol. Kota tetap bergerak, di-blur ringan | "**DM Siteworthy**" + tombol "Kirim DM Sekarang" | "Bisnis Anda mudah dicek? DM Siteworthy sekarang." | (semua loop tertutup) | #13, #14 |

**Cek total:** 75+90+75+120+120+105+105+90+120 = **900 frame** ✅ (30.0 detik)

**Cek tes "bukan iklan" (0-16 dtk):** tidak ada logo, kata "website", "Siteworthy", harga layanan, "DM", atau mockup halaman. Kartu ✓ di S5 sengaja berupa kartu abstrak, bukan tampilan website.

---

## 5. Tipografi dan teks (landscape 1920×1080)

| Jenis teks | Font | Ukuran | Warna | Animasi |
|---|---|---|---|---|
| Hook (S1) | Manrope ExtraBold 800 | 130-150 px, 2 baris | Navy `#101F38` di atas panel kaca putih 85% | **Langsung penuh di frame 0.** Setelah itu hanya pop kecil 1.0 → 1.06 → 1.0 |
| Headline scene | Manrope ExtraBold | 110-130 px | Navy (di atas panel putih) atau putih + bayangan lembut (di atas gelap) | Muncul per kata, `spring` ringan |
| Kata penekanan ("bukti") | Manrope ExtraBold | 140-160 px | Electric Blue `#0755E8` | Scale pop |
| Hitung mundur 8→0 | Manrope ExtraBold | 380-420 px | Putih dengan bayangan berlapis. **3 detik terakhir berubah merah sinyal `#E5322D`** | Flip kecil tiap detik, getar halus di 3-2-1 |
| Caption / subtitle | Inter SemiBold 600 | 60-72 px | Mengikuti kontras latar | Sinkron dengan VO |
| Harga "Rp500.000" | Manrope ExtraBold | 220-260 px | Electric Blue di kartu putih | Slide + scale spring |
| Chip "7 hari" / "Revisi 1x" | Manrope ExtraBold | 96 px | Putih di chip biru / navy | Pop bergantian |
| "DM Siteworthy" | Manrope ExtraBold | 170-190 px | Navy di panel putih | Scale-in lalu tetap diam terbaca 2+ detik |
| Tombol CTA | Inter SemiBold | 72 px | Putih di `#0755E8`, sudut membulat | Tekan (scale 0.96) di f840 |

Teks selalu di tengah-bawah dan tetap di dalam area aman layar. Semua teks penting memakai **panel kaca** agar terbaca di atas environment yang ramai.

---

## 6. Palet dan gaya visual (realistis dan hidup)

**Prinsip:** kota bisnis di **pagi hari**, hangat dan cerah. Warna mengikuti benda aslinya. Warna brand hanya dipakai di Sito, tombol CTA, dan kata penekanan, supaya Sito menonjol terhadap latar yang hangat.

| Elemen | Warna | Hex |
|---|---|---|
| Langit (gradasi atas → horizon) | Biru muda → putih hangat | `#8EC5F0` → `#EAF4FB` |
| Cahaya matahari | Kuning hangat | `#FFD9A0` |
| Gedung kaca | Biru-abu kaca | `#5F8FA8` |
| Beton dan trotoar | Abu beton | `#B9BEC4` |
| Aspal dan marka | Abu gelap + putih | `#3A3D42` / `#F4F4F0` |
| Pepohonan | Hijau daun | `#4E9A4E` |
| Taksi | Kuning taksi | `#F2B705` |
| Bus / mobil merah | Merah bata | `#C94A3F` |
| Ruang rapat: lantai dan meja | Kayu hangat | `#A9744A` |
| Ruang rapat: dinding | Putih tulang | `#F4F1EA` |
| Kursi | Abu arang | `#2F3A45` |
| Kertas kontrak | Putih krem | `#F7F5F0` |
| Segel kontrak | Merah segel | `#B83232` |
| Angka hitung mundur akhir | Merah sinyal | `#E5322D` |
| **Sito** | Biru brand / Navy | `#0755E8` / `#101F38` |
| **Tombol CTA** | Biru brand | `#0755E8` |

**Cara membuat environment terasa hidup (semuanya murah dirender):**
- **Lalu lintas:** 8-10 mobil low-poly memakai `InstancedMesh`, berjalan looping di dua lajur.
- **Awan:** 4-5 bidang awan lembut bergeser pelan.
- **Bayangan dan cahaya:** arah cahaya matahari bergeser sedikit sepanjang video, jadi bayangan gedung ikut merayap.
- **Pohon dan tanaman:** goyangan halus `sin(frame)` pada daun.
- **Lobi:** pintu putar berputar pelan.
- **Ruang rapat:** debu halus di sinar matahari (maks. 60 partikel), kertas bergoyang tertiup AC, jarum jam bergerak.
- **Kamera:** tidak pernah diam. Selalu ada dolly pelan atau getar tangan mikro.
- **CEO 2D:** animasi napas, mengetuk meja, melirik jam.

**Gaya:** realistis-stylized (low-poly bersih, material sederhana), bukan fotorealistis, agar ringan di GTX 1650 Ti.

---

## 7. Naskah VO (Google AI Studio)

Gaya: **pencerita yang tegang**, bukan penyiar iklan. Pakai "Anda". Estimasi = jumlah kata × 0,4 detik + jeda. **Batas aman = durasi scene − 0,3 detik.**

```
[S1, 0.0-2.5 dtk | ±1,8 dtk | batas 2,2] (dramatis, rendah, mulai di frame 0)
"Delapan detik. Kontrak pindah."

[S2, 2.5-5.5 dtk | ±2,0 dtk | batas 2,7] (datar, sedikit ironis)
"CEO ini yakin menang."

[S3, 5.5-8.0 dtk | ±1,9 dtk | batas 2,2] (pelan, tegang)
"Calon klien mencari perusahaannya."

[S4, 8.0-12.0 dtk | ±3,1 dtk | batas 3,7] (dingin, jeda setelah titik pertama)
"Hanya akun lama. Dua tahun tanpa kabar."

[S5, 12.0-16.0 dtk | ±3,0 dtk | batas 3,7] (tegas, jeda tiap titik, tekan kata "bukti")
"Bukan harga. Bukan kualitas. Tapi bukti."

[P1, 16.0-19.5 dtk | ±2,5 dtk | batas 3,2] (nada naik, hangat, mantap)
"Siteworthy membuat bisnis Anda mudah dicek."

[P2, 19.5-23.0 dtk | ±2,6 dtk | batas 3,2] (jelas, tiap kata terdengar)
"Landing Page, mulai lima ratus ribu."

[P3, 23.0-26.0 dtk | ±2,2 dtk | batas 2,7] (cepat, yakin)
"Tujuh hari. Revisi satu kali."

[CTA, 26.0-30.0 dtk | ±3,1 dtk | batas 3,7] (mantap, perlahan di "DM Siteworthy")
"Bisnis Anda mudah dicek? DM Siteworthy sekarang."
```

**Total:** 49 kata.

**Tips supaya VO tidak melewati scene (belajar dari video sebelumnya):**
1. Generate **per scene**, jangan satu file panjang.
2. Cek durasi tiap file. Kalau melebihi batas, **percepat 5-10%** atau pangkas satu kata, jangan biarkan menumpuk ke scene berikutnya.
3. Di Remotion, pasang `<Audio>` per scene di dalam `Sequence`-nya, jadi kalau kelebihan akan terpotong di batas scene dan langsung ketahuan.
4. Tulis angka sebagai ucapan ("lima ratus ribu"), dan cek ucapan "DM" (kalau kurang jelas, pakai "D-M").

---

## 8. Daftar SFX (prompt Gemini, bahasa Inggris)

| # | Waktu | Nama file | Deskripsi prompt | Durasi |
|---|---|---|---|---|
| 1 | f0 (0:00) | `01-kontrak-whoosh.mp3` | "Fast cinematic whoosh with a paper swish, a document gliding through the air between buildings, sharp and clean, 1.2 seconds" | 1,2 dtk |
| 2 | f0 (0:00) | `02-angka-retak.mp3` | "Deep sub-bass hit with a glass crack and small debris scatter, dramatic, impactful, 1.5 seconds" | 1,5 dtk |
| 3 | f0 → f75 | `03-kota-pagi.mp3` | "Morning city ambience, distant traffic, light breeze, a few birds, soft and natural, seamless loop, 30 seconds" (**ambience dasar, volume rendah di semua scene**) | 30 dtk |
| 4 | f75 (0:02.5) | `04-ruang-rapat.mp3` | "Quiet modern meeting room ambience with soft air conditioning hum and a faint clock ticking, calm but slightly tense, 3 seconds" | 3 dtk |
| 5 | f165 (0:05.5) | `05-ketik-ponsel.mp3` | "Quick soft smartphone keyboard tapping, six taps, followed by a light search whoosh, 1.5 seconds" | 1,5 dtk |
| 6 | f240, 270, 300, … f450 (tiap 30 frame, 8x) | `06-tick.mp3` | "Clean digital countdown tick with a soft low beep, tense, crisp, 0.3 second" (diulang 8 kali, tick ke-8 di f450) | 0,3 dtk |
| 7 | f255 (0:08.5) | `07-kosong.mp3` | "Hollow low blip like an empty result, soft and disappointing, 0.8 second" | 0,8 dtk |
| 8 | f390, f405, f420 | `08-centang.mp3` | "Three quick checkmark pings with rising pitch, bright and satisfying, 0.3 second each" | 0,3 dtk x3 |
| 9 | f480 (0:16.0) | `09-kontrak-mendarat.mp3` | "Heavy rubber stamp thud with paper settling, decisive, 0.8 second" | 0,8 dtk |
| 10 | f480 (0:16.0) | `10-sito-muncul.mp3` | "Bouncy cartoon whoosh followed by a short bright pop, playful, clean, 1 second" (pakai ulang SFX Sito yang sudah ada) | 1 dtk |
| 11 | f585 (0:19.5) | `11-kartu-harga.mp3` | "Light modern UI card slide with a subtle coin chime, premium, 0.7 second" | 0,7 dtk |
| 12 | f690, f720 | `12-chip-pop.mp3` | "Two quick bubbly pops, cheerful, 0.5 second" | 0,5 dtk x2 |
| 13 | f780 (0:26.0) | `13-cta-muncul.mp3` | "Light UI button appear with a positive chime, crisp, 0.6 second" | 0,6 dtk |
| 14 | f840 (0:28.0) | `14-tombol-klik.mp3` | "Soft satisfying button click with a gentle confirm tone, 0.4 second" | 0,4 dtk |

Volume SFX di bawah VO. Ambience #3 paling pelan.

---

## 9. Musik

- **Mood:** modern, tegas, optimis. Tegang-minimal di awal, lalu terang di payoff.
- **Tempo:** sekitar **120 BPM**. Satu tick hitung mundur (1 detik) = 2 ketukan, jadi tick pas dengan ritme.
- **Titik energi:**
  - **0.0-16.0:** denyut rendah dan minimal, perlahan naik tensinya selama hitung mundur.
  - **16.0 (Sito muncul):** lagu **naik atau drop**.
  - **26.0 (CTA):** puncak energi, lalu tahan sampai akhir.
- Volume musik jauh di bawah VO. Kalau akun TikTok-nya akun bisnis, pilih dari **library musik komersial TikTok**.

---

## 10. CTA

- **Mulai:** detik **26.0 (f780)**. **Tampil penuh 4 detik** (minimal 2 detik sesuai aturan).
- **Isi layar:** teks "**DM Siteworthy**" sangat besar (170-190 px) di panel putih, dan tombol biru "Kirim DM Sekarang" di bawahnya.
- **Gerak:** panel scale-in di f780, tombol "ditekan" di f840 (SFX klik), Sito menunjuk tombol.
- **VO:** "Bisnis Anda mudah dicek? DM Siteworthy sekarang." (nama dan kata DM diucapkan jelas).
- Tidak ada elemen lain yang bersaing di layar. Tagline dan alamat website tidak dipakai di CTA, supaya fokus ke satu tindakan: **DM**.

---

## 11. Catatan implementasi Remotion

**Komposisi:** `1920×1080`, `30 fps`, `durationInFrames = 900`. Susun dengan `Series` memakai durasi: **75, 90, 75, 120, 120, 105, 105, 90, 120**.

**File yang disarankan:**
- `theme.ts`: warna realistis di bagian 6, font Manrope dan Inter lewat `@remotion/google-fonts`
- `Main.tsx`: `Series` semua scene + audio
- `scenes/S1Hook.tsx` sampai `scenes/CTA.tsx`
- `3d/CityScene.tsx`: kota dipakai ulang di S1, S3, S5, P1-CTA (ganti kamera per scene)
- `3d/MeetingRoom.tsx`: khusus S2
- `3d/Digit8.tsx`: angka 8 dari **2 `TorusGeometry`** ditumpuk, lalu dipisah dan diberi serpihan untuk efek retak
- `3d/Contract.tsx`: kotak tipis putih krem + batang abu tipis (garis teks) + silinder merah (segel)
- `3d/Phone.tsx`: `RoundedBox`
- `3d/SitoMesh.tsx`: **pakai ulang yang sudah ada**, jangan bangun ulang
- `2d/Countdown.tsx`, `2d/CeoSprite.tsx`, `2d/PriceCard.tsx`, `2d/Chips.tsx`, `2d/CtaPanel.tsx`: semua faux-3D

**Pembagian 3D dan 2D (supaya ringan):**
- **3D:** kota, angka 8, kontrak, ruang rapat, ponsel, Sito.
- **2D yang dibuat seolah 3D** (bagian kurang penting dan CTA): hitung mundur, CEO, kartu ✓, kartu harga, chip, panel dan tombol CTA. Caranya:
  - `perspective` + `rotateX/rotateY` ringan di CSS
  - bayangan berlapis (`box-shadow` 3-4 lapis)
  - sisi tebal palsu dari elemen duplikat yang digeser 6-10 px
  - gerak melayang pelan dengan `sin(frame)`

**Tips performa (laptop GTX 1650 Ti, RAM 16 GB):**
- Maksimal **satu `ThreeCanvas` aktif** per scene. Pakai `MeshLambertMaterial`/`MeshStandardMaterial` sederhana.
- Gedung dibuat dari kotak, dengan **satu `CanvasTexture`** untuk pola jendela.
- Mobil pakai `InstancedMesh`. Bayangan cukup **1 directional light, shadow map 1024**.
- Tanpa post-processing berat (bloom, DOF). Blur CTA pakai CSS `backdrop-filter`.
- Render dengan `npx remotion render --gl=angle` dan turunkan `--concurrency` (misalnya 3-4) kalau RAM penuh.
- Uji dulu preview di skala 50% sebelum render penuh.

**Audio:** satu `<Audio>` musik (volume rendah), satu ambience, satu VO per scene di dalam `Sequence`-nya, dan satu SFX pada frame sesuai bagian 8.

**Aset yang perlu disiapkan Josh:**
- `public/vo/` (9 file VO per scene)
- `public/sfx/` (14 prompt, 14 file)
- `public/music/` (musik TikTok)
- `SitoMesh.tsx` yang sudah ada
- **Tidak butuh** screenshot demo atau model 3D eksternal. Semuanya kode murni.

---

## 12. Deskripsi TikTok

**Caption (tidak membocorkan twist):**

> 8 detik. Itu saja waktu yang dibutuhkan satu kontrak untuk pindah. 👀 Tebak penyebabnya sebelum video habis. (Cerita fiktif sebagai ilustrasi.)
> Bisnis Anda sudah mudah dicek calon klien? DM Siteworthy. 📩

**Hashtag:**
`#landingpage` `#jasawebsite` `#bisnisindonesia` `#pebisnis` `#websitebisnis` `#siteworthy`

---

## ✅ Checklist akhir
- [x] Latar bisnis, tanpa warung, tanpa nama orang (hanya "CEO" dan "calon klien")
- [x] CTA jelas: ajakan + DM + Siteworthy, besar dan diucapkan
- [x] Frame 0 sudah berisi teks hook + gerakan, tanpa intro logo
- [x] 3 detik pertama lolos tes "bukan iklan"
- [x] Tiap scene punya pertanyaan terbuka sebelum payoff
- [x] Siteworthy pertama muncul di detik 16.0 (hardselling, disengaja)
- [x] VO tiap scene di bawah durasi scene (batas scene − 0,3 dtk)
- [x] Total 900 frame cocok dengan tabel
- [x] Harga, durasi, revisi sesuai data (Landing Page mulai Rp500.000, 7 hari, 1x revisi)
- [x] Tidak ada klaim palsu, hasil pasti, atau serangan ke kompetitor


---

## 3. Keputusan teknis
- Folder video: `src/videos/delapan-detik/` · id komposisi: `DelapanDetik` · slug: `delapan-detik`
- 1920×1080 (landscape, sesuai konsep; kit bawaan 9:16) · 30 fps · `TOTAL_FRAMES = 900`
- Susunan: `Sequence from=` absolut dari `scenes.ts` (hasil sama dengan `Series` di konsep karena tidak ada tumpang tindih)
- Font: Manrope 800 (heading) + Inter 600 (body/tombol) lewat `@remotion/google-fonts`
- Warna: semua dari konsep bagian 6, di `theme.ts` (`world`, `brand`, `theme.colors`). Slot kit: bg `#EAF4FB`, surface `#FFFFFF` (dipakai 85%), text/secondary `#101F38`, primary `#0755E8`, accent `#E5322D`
- Ukuran teks: `theme.type` = headline 120, emphasis 150, caption 66, number 400, button 72; tambahan di `extraType`: hook 140, price 240, chip 96, cta 180
- Safe zone landscape (perkiraan): top 72, bottom 84, left 96, right 96 (`safeZone.ts` milik video, bukan kit)
- Watermark: versi landscape di `components/Watermark.tsx`; tampil dari frame 0 (`WATERMARK_FROM = 0`, bisa 480)
- Audio: VO per scene `vo/scene-01..09.mp3` (dipotong di batas scene), 14 baris SFX di `audio.ts`, musik nonaktif
- Paket: `@remotion/google-fonts`, `three` + `@react-three/fiber` + `@react-three/drei` (RoundedBox) untuk 3D nanti; maksimal satu `ThreeCanvas` per scene
- Gaya motion: tegas, impact di S1 (tanpa fade, langsung penuh di frame 0); easing halus, stagger, parallax kamera, glow hemat di scene lain. Semua dihitung dari `useCurrentFrame()`
- Perubahan Josh di luar konsep: belum ada

## 4. Tabel status scene
Legenda: ⬜ belum · 🟡 placeholder (scaffold saja, isi asli belum) · ✅ selesai dan sudah dikirim

| # | File | Mulai | Durasi | Isi singkat | Status |
|---|---|---|---|---|---|
| 1 | `scenes/S1Hook.tsx` | 0 | 75 | Kota pagi 3D, angka 8 retak, kontrak melesat | ✅ (kode dikirim; belum dipreview Josh) |
| 2 | `scenes/S2CeoYakin.tsx` | 75 | 90 | Ruang rapat 3D, CEO 2D mengetuk meja | ✅ (kode dikirim; belum dipreview Josh) |
| 3 | `scenes/S3Mencari.tsx` | 165 | 75 | Lobi kaca, ponsel 3D, kolom pencarian mengetik | ✅ (kode dikirim; belum dipreview Josh) |
| 4 | `scenes/S4HasilKosong.tsx` | 240 | 120 | Ponsel miring, akun lama, hitung mundur 8→4 | ✅ (kode dikirim; belum dipreview Josh) |
| 5 | `scenes/S5Twist.tsx` | 360 | 120 | Hitung mundur 4→0, 3 kartu ✓, kontrak mendarat | ✅ (kode dikirim; belum dipreview Josh) |
| 6 | `scenes/P1Reveal.tsx` | 480 | 105 | Sito melompat masuk, logo Siteworthy | ✅ (kode dikirim; belum dipreview Josh) |
| 7 | `scenes/P2Harga.tsx` | 585 | 105 | Kartu Landing Page, Rp500.000 | ✅ (kode dikirim; belum dipreview Josh) |
| 8 | `scenes/P3Jaminan.tsx` | 690 | 90 | Chip "7 hari" dan "Revisi 1x" | ✅ (kode dikirim; belum dipreview Josh) |
| 9 | `scenes/CTA.tsx` | 780 | 120 | Panel "DM Siteworthy" + tombol | ✅ (kode dikirim; belum dipreview Josh) |

## 5. Yang sudah dibuat
| File | Fungsi |
|---|---|
| `src/index.ts` | `registerRoot(RemotionRoot)` |
| `src/Root.tsx` | `RemotionRoot`, mendaftarkan komposisi `DelapanDetik` |
| `composition.tsx` | `DelapanDetik`: ThemeProvider, daftar scene dalam `Sequence`, `Watermark`, `AudioLayer` (dua yang terakhir di luar Sequence) |
| `scenes.ts` | `FPS, WIDTH, HEIGHT, sec(), TOTAL_FRAMES, scenes{s1..cta}, SceneKey, WATERMARK_FROM` + pengecek total frame |
| `theme.ts` | `theme` (tipe `Theme` kit), `world` (warna dunia), `brand`, `extraType` |
| `fonts.ts` | `fonts {heading, body, button}` |
| `safeZone.ts` | `CANVAS` 1920×1080, `SAFE`, `SAFE_BOX` (landscape) |
| `audio.ts` | `audioEnabled`, `voCues` (9), `sfxCues` (14 baris, tick 8x), `music = null` |
| `components/Watermark.tsx` | props: `logoFile, ringText?, size?, barTop?, stampTop?, opacity?, visibleFrom?` |
| `components/ScenePlaceholder.tsx` | props: `code, title, from, duration, onScreen[], needs[], countdownFrom?`. Dibuang bertahap saat scene asli jadi |
| `scenes/*.tsx` | 9 scene placeholder berisi `ScenePlaceholder` dengan teks layar persis dari konsep |
| `3d/`, `2d/` | folder kosong (`.gitkeep`) untuk komponen konsep |
| `siteworthy-kit/` | kit standar, tidak diubah: `ThemeProvider/useTheme`, `AudioLayer`, `WordsIn`, `PopIn`, `CtaButton`, `Watermark` (9:16, tidak dipakai), `safeZone` (9:16, tidak dipakai) |

### Dikirim di pengiriman S1 (semua di `src/videos/delapan-detik/`)
| File | Fungsi, props, dan catatan pemakaian ulang |
|---|---|
| `scenes/S1Hook.tsx` | Scene asli (placeholder dibuang). Layer: `SkyBackdrop` -> `ThreeCanvas` (CityCamera + CityScene + Digit8 + Contract) -> panel teks 2D. `camPose(f)` dan `contractAt(f)` adalah fungsi murni dari frame lokal. |
| `3d/CityScene.tsx` | Ekspor: `CityScene {worldFrame, anchorZ}`, `CityCamera {pose}`, `cameraBasis(pose)`, tipe `CameraPose {position, target, roll?, fov?}`. **Dipakai ulang di S3, S5, P1-CTA: cukup ganti `pose`, jangan bangun ulang kotanya.** `worldFrame` = frame GLOBAL (`scenes.sX.from + frame`), `anchorZ` = z kamera (untuk cahaya dan awan). Jalan memanjang di sumbu z (z +62 ... -175), lebar jalan 10, dinding gedung di x = ±8.5, lajur di x = ±2.5. Isi: 32 gedung (satu CanvasTexture jendela), trotoar, 30 pohon, 10 kendaraan `InstancedMesh`, 5 awan, 1 directional light + shadow 1024, kabut `skyHorizon` 45-150. |
| `3d/Digit8.tsx` | props: `frame` (lokal), `height` (default 28), `position`. 2 `TorusGeometry` dipotong jadi 11 busur + 40 serpihan. |
| `3d/Contract.tsx` | props: `position, rotation, scale, ghost?, opacity?`. Dipakai ulang di S5 (mendarat f480). |
| `components/SkyBackdrop.tsx` | props: `worldFrame`. Langit gradasi + matahari 2D di belakang canvas transparan. Pakai ulang di scene 3D lain yang memakai `CityScene`. |

### Dikirim di pengiriman S2
| File | Fungsi, props, dan catatan pemakaian ulang |
|---|---|
| `scenes/S2CeoYakin.tsx` | Scene asli. Kamera `camPose(f)` (fov 40, dolly pelan + getar mikro). `project(pose, titikDunia, w, h)` memproyeksikan titik 3D ke piksel layar dengan kamera yang sama, dipakai untuk menempelkan CEO 2D ke kursi 3D. Kota di luar jendela = `CityScene` dibungkus `<group position={[0,-26,0]}>` (seolah lantai tinggi). |
| `3d/MeetingRoom.tsx` | Ekspor: `MeetingRoom {frame}` dan konstanta `ROOM` (posisi kursi CEO, tepi meja, jam, dst.). Isi: cangkang ruangan, dinding jendela + 3 sekat, meja, kursi CEO (skala 1.5) dan kursi tamu KOSONG, tumpukan kertas + selembar kertas bergoyang (AC), jam dinding (jarum detik melompat tiap 5 frame), 50 partikel debu. |
| `2d/CeoSprite.tsx` | props: `frame, hip{x,y}, pxPerUnit, clipY, handL{x,y}, handR{x,y}, size?=1.35, glance?=[46,56,72,82]`. SVG faux-3D, 2 layer komplementer di `clipY` (badan di atas garis tepi meja, lengan di bawahnya). IK dua tulang untuk lengan. Animasi: napas, kedip (tiap 90 frame di f38-41), ketuk meja (tangan kanan), melirik jam (kepala + mata ke kanan f46-82). Pakai ulang di scene lain yang menampilkan CEO (S5: menunduk) dengan mengubah timeline/props. |
| `2d/Chip.tsx` | props: `label, delay?, fontSize?, rotate?, tone?("navy"\|"blue"), depth?, floatAmp?`. Chip faux-3D (sisi tebal palsu + bayangan berlapis + melayang). **Pakai ulang di P3 untuk "7 hari" dan "Revisi 1x"** (fontSize 96). |

### Dikirim di pengiriman S3
| File | Fungsi, props, dan catatan pemakaian ulang |
|---|---|
| `scenes/S3Mencari.tsx` | Scene asli. `camPose(f)`: kamera turun y 14.5 -> 1.7 (easing out-cubic, f0-58) menghadap lobi di sisi kiri jalan (x negatif), lalu dolly pelan sampai f74. fov 40. Layer: `SkyBackdrop` -> `ThreeCanvas` (`CityCamera` + `CityScene` + `Lobby` + `Phone`) -> panel teks (110 px, 2 baris). |
| `3d/Lobby.tsx` | Ekspor: `Lobby {worldFrame}` dan konstanta `LOBBY {z:-20, xBack, xFront, width, floorY, height}`. Kotak kaca + rangka, atap beton, lantai kayu, meja resepsionis, tanaman, pintu putar berputar. Di sisi x negatif, z = -20 (menghindari pohon di z -12 dan -28). Tanpa teks. |
| `3d/Phone.tsx` | Ekspor: `Phone {pose, frame}`, `SEARCH_TEXT`. `RoundedBox` navy + layar `CanvasTexture` yang digambar ulang tiap frame oleh `drawSearchScreen(canvas, f)`: kolom pencarian mengetik f10-34, "cari" di f40, lalu titik memuat + kerangka abu. Ponsel menempel di ruang kamera (jarak 4.2, kanan 1.0, atas 0.45). **Dipakai ulang di S4**: tambahkan layar baru (akun lama + halaman kosong) dan prop `tilt` untuk miring; jangan bangun ulang ponselnya. |

### Dikirim di pengiriman S4
| File | Fungsi, props, dan catatan pemakaian ulang |
|---|---|
| `scenes/S4HasilKosong.tsx` | Scene asli. `camPose(f)` melanjutkan pose akhir S3 (fase sin() disambung dengan `g = f + 75`), lalu dolly mundur-ke-depan z -10.6 -> -12.8. Layer: `SkyBackdrop` -> `ThreeCanvas` (`CityCamera` + `CityScene` + `Lobby` + `Phone variant=\"results\"`) -> `Countdown from={8}` (kiri, left 440 top 150) -> panel teks dua `WordsIn` (\"Hanya akun lama.\" delay 6, \"Dua tahun tanpa kabar.\" delay 36, 110 px). |
| `2d/Countdown.tsx` | props: `from, perSecond?=30, fontSize?=400, depth?=12`. Angka = `from - floor(frameLokal/perSecond)` (min 0). Faux-3D: perspective + rotateY -14, 12 lapisan sisi tebal navy, bayangan berlapis, flip kecil 9 frame tiap detik, melayang `sin`, **merah sinyal + getar saat angka <= 3**. **Pakai ulang di S5: `<Countdown from={4} />`** (tampil 4,3,2,1; angka 0 tidak tampil di S5, lihat Masalah terbuka). |
| `3d/Phone.tsx` (DIPERLUAS, kompatibel dengan S3) | Prop baru opsional: `variant?: \"search\"\|\"results\"`, `offset?{r,u}`, `scale?`, `extraTilt?[x,y,z]`, `enterFrames?` (0 = tanpa meluncur masuk), `timeOffset?`. Ekspor baru: `drawResultsScreen` (kartu \"akun lama\" abu redup meluncur f6-20, halaman kosong putus-putus + kaca pembesar dicoret f18-32). Pemanggilan S3 tidak berubah. |

### Dikirim di pengiriman S5
| File | Fungsi, props, dan catatan pemakaian ulang |
|---|---|
| `scenes/S5Twist.tsx` | Scene asli. `camPose(f)` melanjutkan pose akhir S4 (menghadap lobi, fase sin `g = f + 195`), lalu `pan(f)` (f46-112, inOut-cubic) menyapu target ke titik pendaratan `LAND` sambil naik sedikit + roll. `contractAt(f)` = fungsi murni: melayang di depan lobi (grow f48-58), meluncur f58-116 (busur 3 unit), mendarat menempel fasad kanan (x 8.45, y 8.5, z = tengah gedung kanan yang memuat z -26, dihitung `landingZ()` dengan rumus `buildCity` yang sama) dan tahan sampai f119. 3 \"ghost\" contract sebagai jejak. Kartu centang kolom kanan (left 1230, top 104). `Countdown from={4}` di posisi sama dengan S4. `CeoSprite` kanan-bawah (hip x 1770, y 1000), masuk f78-90, menunduk f90-108. Panel teks: baris A (\"Bukan harga.\" f4, \"Bukan kualitas.\" f28) diganti baris B (\"Tapi\" f64 + \"bukti\" pop f74, 150 px biru) di panel yang sama. |
| `2d/CheckCard.tsx` | props: `label, appearAt, litAt, index?, width?=560, height?=150` (frame LOKAL scene). Kartu faux-3D abstrak (bukan tampilan website): meluncur masuk redup di `appearAt`, \"menyala\" di `litAt` (centang biru tergambar, pop, cincin glow). Label Inter 600 66 px. (Konsep menyebut `2d/Chips` untuk ini; nama file jadi `CheckCard` supaya tidak bentrok dengan `Chip`.) |
| `2d/CeoSprite.tsx` (DIPERLUAS, kompatibel dengan S2) | Prop baru opsional: `down?` (0..1: kepala+wajah turun, mata ke bawah, mulut datar, badan sedikit merosot) dan `tap?` (false = tidak mengetuk). Tanpa meja: `clipY = 1080` supaya semua (badan + lengan) tergambar di layer badan; `glance=[1000,1001,1002,1003]` mematikan lirikan jam. Perilaku S2 tidak berubah. |

### Dikirim di pengiriman P1
| File | Fungsi, props, dan catatan pemakaian ulang |
|---|---|
| `scenes/P1Reveal.tsx` | Scene asli. `camPose(f)`: mulai persis di pose akhir S5 (fase sin `g = f + 315`, kontrak masih menempel di `LAND`), berayun f3-31 ke pandangan jalan (position [0.9, 2.1, -13.8], target [0.9, 3, -55]), lalu dolly pelan. `sitoAt(f)`: lompatan besar dari kiri (f0-22, parabola + putar rotY), mendarat dengan pegas squash (kaki dikompensasi), lompatan kecil f30-46, lalu melayang + berkedip f66-69. Konstanta `SITO {dist 9, scale 1.5, landR 3.0, landU 0.35}`. Glow biru 2D di titik layar Sito. `LogoReveal` kiri-tengah (left 200, top 120, delay 6). Tagline "Bisnis Anda mudah dicek." (110 px) di panel bawah mulai f34. |
| `3d/SitoInView.tsx` | Ekspor: `SitoInView {pose, dist, r, u, scale, sito?, fill?}` dan `viewToScreen(dist, r, u, fov, w, h)`. Menempelkan `SitoMesh` Josh (TIDAK diubah) di ruang kamera (kamera + depan*dist + kanan*r + atas*u, menghadap lensa) + satu `pointLight` kecil (distance 5.5, decay 0) agar muka Sito tidak gelap. `sito` = `SitoPose` tanpa x/y/scale (squashX/Y, rotY, rotZ, blink, lookX, lookY). **Pakai ulang di P2 (menunjuk kartu), P3 (jempol), CTA (menunjuk tombol)**: ganti `r`, `u`, `sito`. |
| `2d/LogoReveal.tsx` | props: `delay?, markWidth?=210, wordSize?=130, file?=LOGO_FILE`. Panel kaca faux-3D berisi tanda "S" (dipotong dari PNG 191x190, tanda hanya mengisi (24,44)-(168,153)) dengan pop + putar + glow biru, dan kata "Siteworthy" via `WordsIn`. `LOGO_FILE = "brand/Logo_No_BG.png"`. |

### Dikirim di pengiriman P2
| File | Fungsi, props, dan catatan pemakaian ulang |
|---|---|
| `scenes/P2Harga.tsx` | Scene asli. `camPose(f)` melanjutkan pose akhir P1 (fase sin `g = f + 420`, dolly z -16.2 -> -18.6). `sitoAt(f)`: Sito pindah dari (r 3.0, u 0.35) ke kanan-bawah (r 3.9, u -1.1) f0-20 dengan lompat kecil + squash, lalu "menunjuk": badan menghadap kartu (rotY -0.5, miring rotZ), menyodok pelan tiap 28 frame mulai f26. SitoMesh tidak punya lengan, jadi menunjuk = menghadap + menyodok. Layer: `SkyBackdrop` -> `ThreeCanvas` (`CityCamera` + `CityScene` + `Lobby` + `SitoInView`) -> `PriceCard` (left 130, top 150). Kontrak P1 tidak dipasang lagi (di luar frame). |
| `2d/PriceCard.tsx` | props: `title, lead, price, delay?, priceSize?=220, titleSize?, depth?=8` (frame LOKAL). Kartu putih faux-3D (perspective, rotateY -9, 8 lapis sisi tebal navy, bayangan 3 lapis, melayang sin). Ukuran mengikuti isi. Stagger: kartu slide+spring (delay) -> judul `WordsIn` (+8) -> garis aksen biru (+16) -> `lead` pop (+20) -> harga slide dari kanan + scale spring (+24), glow biru tipis di teks harga. |

### Dikirim di pengiriman P3
| File | Fungsi, props, dan catatan pemakaian ulang |
|---|---|
| `scenes/P3Jaminan.tsx` | Scene asli. `camPose(f)` melanjutkan P2 (g = f + 525, dolly z -18.6 -> -20.7). `sitoAt(f)`: dari pose "menunjuk" P2 ke menghadap lensa (f0-14), lompat kecil + squash di f0, f30 (chip 2), f44 (jempol). Chip \"7 hari\" (left 250, top 300, biru, delay 0) dan \"Revisi 1x\" (left 640, top 580, navy, delay 30), fontSize 96, `heading`. `ThumbsUp` muncul f44 (spring overshoot), menyentak di f56 dan f72. |
| `3d/ThumbsUp.tsx` | props: `pose, dist, r, u, scale?, appear?, pulse?, rotY?, rotZ?`. Tangan jempol low-poly (RoundedBox + silinder, biru/navy) di ruang kamera seperti `SitoInView`. Pakai ulang kalau butuh tangan lain. |
| `2d/Chip.tsx` (DIPERLUAS, kompatibel dengan S2) | Prop baru opsional `heading?: boolean` (true = Manrope 800, sesuai konsep; default tetap Inter 600). |

### Dikirim di pengiriman CTA
| File | Fungsi, props, dan catatan pemakaian ulang |
|---|---|
| `scenes/CTA.tsx` | Scene asli. `camPose(f)` melanjutkan P3 (g = f + 615, dolly z -20.7 -> -22.5). `sitoAt(f)`: pindah ke kanan-bawah (r 4.15, u -1.4, scale 1.3) f0-16, menghadap tombol, menyodok f46-60, lompat senang saat klik f60. Blur ringan = `AbsoluteFill` `backdropFilter: blur(5px)` dengan mask gradien (kiri-tengah saja, Sito di kanan tetap tajam), fade-in f0-18. `PRESS = 60` (f840, SFX #14). Panel di left 96, top 150, `titleSize` 170. |
| `2d/CtaPanel.tsx` | props: `title, button, delay?, pressAt?=60, titleSize?=180, buttonSize?=72, depth?=8`. Panel putih faux-3D (rotateY -7, 8 lapis sisi, bayangan 3 lapis), teks `WordsIn` (+6), tombol biru `PopIn` (+18) dengan glow berdenyut sebelum ditekan, tekan di `pressAt` (scale 0.96, turun 6 px, sisi menipis, cincin ripple). Setelah masuk, panel hanya melayang 4 px (teks tetap terbaca). |

Semua komponen dari konsep bagian 11 sudah ada.

## 6. Aset dan audio
| Path | Frame mulai | Status |
|---|---|---|
| `public/brand/Siteworthy_Blue_Ribbon_Logo_No_BG.png` | 0 (watermark) | belum diverifikasi (Josh sudah punya di proyek lain) |
| `public/vo/scene-01..09.mp3` | 0, 75, 165, 240, 360, 480, 585, 690, 780 | belum diverifikasi |
| `public/sfx/01..14` (lihat `audio.ts` untuk frame) | lihat `audio.ts` | belum diverifikasi |
| `src/videos/delapan-detik/3d/SitoMesh.tsx` | dipakai P1-CTA (lewat `3d/SitoInView`) | sudah diunggah Josh di chat P1; tidak diubah, taruh di folder 3d/ |
| `public/brand/Logo_No_BG.png` | f480 (P1 LogoReveal) | diunggah Josh (191x190 px, tanda S di kotak 24,44-168,153); ada di zip P1 |
| `public/vo/scene-01.mp3`, `public/sfx/01-kontrak-whoosh.mp3`, `02-angka-retak.mp3`, `03-kota-pagi.mp3` | f0 (dipakai S1) | sudah terpasang di `audio.ts`, file belum diverifikasi |
Tidak butuh screenshot atau model 3D eksternal (semua kode murni).

## 7. Sisa pekerjaan (berurutan)
1. ~~S1 Hook~~, ~~S2 CEO yakin~~, ~~S3 Mencari~~, ~~S4 Hasil kosong~~, ~~S5 Twist~~, dan ~~P1 Reveal~~ selesai (menunggu preview Josh; kalau ada yang perlu disetel, lihat Masalah terbuka).
2. ~~P2 Harga~~ selesai (menunggu preview Josh).
3. ~~P3 Jaminan~~ selesai (menunggu preview Josh).
4. ~~CTA~~ selesai (menunggu preview Josh).
5. Terakhir: preview semua scene di Studio, cek performa (satu `ThreeCanvas` per scene, `InstancedMesh` mobil), `Perlu dicek` di bawah.

## 8. Masalah terbuka
- **S2 belum pernah dipreview/dirender.** Cek di Studio: frame lokal 0, 30, 55, 89. Yang paling rawan: (a) CEO 2D harus pas duduk di kursi 3D, garis potong badan harus sejajar tepi jauh meja; kalau meleset, setel `ROOM.ceoChair`, titik `hipP`/`clipP`/`handLP`/`handRP` di `S2CeoYakin.tsx`, atau `size` di `CeoSprite`. (b) Kursi tamu kosong terlihat hanya sebagai sandaran di kiri bawah dan sebagian tertutup panel teks.
- Warna kulit/jas/dasi CEO tidak ada di konsep: kulit = `woodWarm`, jas = `concrete`, kemeja = `paper`, dasi = `busRed`, rambut = `chair` (semua dari palet), bayangan/sorotan hanya navy/putih transparan.
- Chip "Proposal terlengkap" diberi 60 px (konsep hanya bilang "chip kecil"), warna navy; tumpukan kertas + folder di meja adalah properti tambahan agar chip punya "benda" (tanpa teks atau klaim baru).
- CEO digambar lebih besar dari skala asli (kursi 1.5x, sprite 1.35x) agar terbaca; sengaja gaya kartun.
- Kota di jendela memakai `CityScene` yang digeser y -26. Arah matahari jadi lebih rendah (bayangan lebih panjang) karena target cahaya tidak ikut bergeser.
- **S1 belum pernah dipreview/dirender** (kode ditulis tanpa menjalankan Remotion, sesuai aturan). Cek di Studio: frame 0, 6, 30, 60, 74. Hanya sintaks yang sudah dicek.
- Warna angka 8 tidak ditulis di konsep: dipakai putih `#FFFFFF` (sama dengan angka hitung mundur), serpihan sebagian `world.glass`.
- Teks hook dipecah jadi 2 baris: "8 detik. Kontrak" / "Rp2 miliar pindah." (satu baris tidak muat di 140 px). Isi teks identik dengan konsep.
- Kontrak di S1 terbang f0-46 lalu mengecil masuk ke dinding gedung kanan (f46-56). Konsep hanya bilang "melesat dari gedung kiri ke kanan"; akhir geraknya asumsi.
- Intensitas cahaya memakai `Math.PI * k` (asumsi three r155+). Kalau tampak gelap/terlalu terang, ubah di `Sun` dan `CityScene`.
- Prop `flat` (tanpa tone mapping) dan `shadows` diteruskan ke `ThreeCanvas`; kalau error tipe, hapus `flat` dulu.
- Performa: ada bayangan dinamis (1 shadow map 1024) dan ~110 mesh. Kalau preview berat, set `shadows` ke false dulu.
- Kit bawaan 9:16, konsep landscape → `safeZone.ts` dan `Watermark.tsx` dibuat lokal di folder video. Kit tidak diubah.
- Watermark (stempel bertuliskan SITEWORTHY + logo) tampil dari frame 0, bertabrakan dengan tes "bukan iklan" 0-16 dtk di konsep. Josh yang menentukan; saklar: `WATERMARK_FROM`.
- Ambience #3: tabel menulis "f0 → f75", keterangan menyebut semua scene. Dipasang f0-900.
- Margin `SAFE` landscape adalah perkiraan.
- Konsep menyebut `Main.tsx`; atas permintaan Josh namanya `composition.tsx`.
- Belum diverifikasi: apakah `Root.tsx` Josh yang lama sudah punya komposisi lain (jangan timpa; tambahkan blok `Composition`).

- **S3 belum pernah dipreview/dirender.** Cek di Studio: frame lokal 0, 20, 40, 58, 74. Rawan: (a) posisi/ukuran ponsel (kanan 1.0, atas 0.45, jarak 4.2) dan apakah bagian bawahnya menyentuh panel teks; (b) lobi harus terlihat jelas di akhir, kalau terlalu jauh/dekat setel `position`/`target` di `camPose`; (c) kaca transparan (`depthWrite:false`) bisa tampak aneh terhadap bayangan, kalau begitu naikkan opacity.
- Teks yang diketik di kolom pencarian (\"nama perusahaan\") **asumsi**: konsep hanya bilang \"kolom pencarian mengetik\". Ubah `SEARCH_TEXT` di `3d/Phone.tsx` kalau mau lain. Mengetik 15 huruf, sedangkan SFX #5 = 6 ketukan (tidak dibuat sinkron per ketukan).
- Setelah \"cari\" (f40) layar hanya menampilkan titik memuat + kerangka abu (tanpa hasil), supaya hasil \"akun lama\" muncul di S4.
- Font layar ponsel digambar di canvas memakai `fonts.body`; kalau Inter belum termuat saat frame pertama, huruf bisa jatuh ke sans-serif. Kalau terlihat, tambahkan `waitUntilDone()` dari `loadFont`.
- Ada 1 `ThreeCanvas` + 1 `CanvasTexture` tambahan (ponsel) di S3; bayangan tetap 1 shadow map.

- **S4 belum pernah dipreview/dirender.** Cek di Studio: frame lokal 0, 15, 30, 60, 119. Rawan: (a) sambungan kamera dan ponsel dari S3 ke S4 (frame 74 S3 -> 0 S4 harus nyaris sama); (b) hitung mundur (left 440, top 150) tidak menabrak ponsel (mulai x ~1160) dan panel teks (mulai y ~690); (c) pil \"akun lama\" di layar adalah satu-satunya teks di layar ponsel (kata itu ada di konsep).
- Konsep: kartu \"akun lama\" dan halaman kosong. Isi kartu (avatar + batang abu) dan ikon kaca pembesar dicoret merah sinyal adalah visual abstrak buatan saya, tanpa teks tambahan.
- Warna sisi tebal angka hitung mundur selalu navy (bukan merah tua) agar tidak menambah warna di luar palet.
- Angka 0: `Countdown` di S5 hanya sampai 1 (frame lokal 119). Konsep bilang kontrak mendarat \"saat angka 0\" di f480; kalau mau angka 0 sempat tampil, tambah 1-2 frame di S5 atau tampilkan 0 di P1 (Josh menentukan).
- Ketukan SFX: tick #6 (f240/270/300/330) dan #7 (f255) sudah di `audio.ts`; flip angka jatuh tepat di awal tiap detik, jadi sinkron dengan tick.

- **S5 belum pernah dipreview/dirender.** Cek di Studio: frame lokal 0, 30, 45, 60, 85, 110, 116, 119. Rawan: (a) apakah kontrak benar-benar tampak keluar dari lobi lalu mengisi layar saat mendarat (kamera menyapu ~140 derajat di f46-112; kalau kontrak keluar frame, majukan/mundurkan angka 46 di `pan()` atau `LAUNCH`); (b) kontrak menempel mulus di fasad kanan (kalau ada pohon di z yang sama menutupi, naikkan `LAND.y`); (c) CEO di sudut kanan-bawah dan panel teks tidak bertabrakan (panel mulai x ~410-1510 di tengah, CEO x ~1700-1840); (d) kartu centang tidak menabrak kontrak di tengah.
- Ponsel S4 hilang dengan cut di f360 (tidak ada animasi keluar). Kalau terasa kasar, beri `Phone` animasi keluar di akhir S4.
- Angka 0 tidak tampil (Countdown berhenti di 1, frame lokal 90-119). Kontrak mendarat di f476-480 menggantikan peran \"saat angka 0\".
- Tidak ada warna/teks baru di luar konsep: label kartu persis \"Layanan\", \"Portofolio\", \"Kontak\"; teks hook memakai kalimat VO yang sama.
- CEO di S5 memakai skala 2.8 px/unit dan hanya bust (pinggang ke atas, terpotong tepi layar bawah). Ia tidak diberi chip/teks.
- Performa: S5 menambah 3 ghost contract (mesh murah) tanpa blur tambahan.

- **P1 belum pernah dipreview/dirender.** Cek di Studio: frame lokal 0, 8, 22, 30, 46, 70, 104. Rawan: (a) ayunan kamera f3-31 dari kontrak ke jalan (terlalu cepat/pusing?); (b) Sito (kanan, x ~1455) tidak menimpa panel logo (kiri, x ~200-960) maupun panel tagline (y > ~810); (c) muka Sito cukup terang (`fill` di `SitoInView`); (d) glow biru terlalu pekat/tidak.
- Sito ditempel di ruang kamera (bukan berpijak di jalan kota): tidak ada bayangan kontak dan tidak ikut paralaks kota. Kalau terasa melayang di atas video, opsi: tambah cakram bayangan lembut di bawah Sito atau pasang Sito di koordinat dunia.
- Logo PNG hanya 191 px: tanda S ditampilkan 210 px (diperbesar ~1.5x), agak lembut. Kalau ada versi lebih besar, ganti file dan `LOGO_FILE`.
- `Logo_No_BG.png` beda nama dengan logo watermark (`Siteworthy_Blue_Ribbon_Logo_No_BG.png`). Kalau keduanya file yang sama, ubah `LOGO_FILE`.
- `landingZ()` + `LAND` disalin dari S5Twist ke P1Reveal (sengaja tidak mengubah S5). Kalau satu diubah, ubah keduanya.
- **P2 belum pernah dipreview/dirender.** Cek di Studio: frame lokal 0, 20, 30, 54, 104. Rawan: (a) sambungan kamera/Sito dari P1 f104 ke P2 f0 (harus nyaris sama); (b) tepi kanan kartu (x ~1380) vs Sito (x ~1350-1850): kalau bertabrakan, kecilkan `priceSize` atau geser `SITO.r`; (c) arah hadap Sito: `rotY` negatif diasumsikan menghadap kiri (ke kartu), kalau terbalik tukar tandanya; (d) harga 220 px (bukan 240, supaya muat berdampingan dengan Sito), masih di rentang konsep 220-260.
- P2: tidak ada teks di luar konsep. Garis aksen biru di kartu hanya dekorasi. Ukuran teks judul 120 px (konsep 110-130).
- **P3 belum pernah dipreview/dirender.** Cek di Studio: frame lokal 0, 14, 30, 44, 56, 89. Rawan: (a) sambungan Sito dari P2 f104 ke P3 f0; (b) tangan jempol terbaca sebagai jempol (bentuk buatan saya, warna biru/navy brand) dan tidak menimpa Sito atau chip 2 (x ~640-1240, y ~580-760); (c) `rotY`/`rotZ` tangan bisa disetel di pemanggilan `ThumbsUp`.
- P3: SitoMesh tak punya lengan, jadi jempol = tangan 3D terpisah di sisi Sito (konsep hanya bilang \"mengacungkan jempol\"). Tidak ada SFX untuk jempol (konsep tidak punya).
- **CTA belum pernah dipreview/dirender.** Cek di Studio: frame lokal 0, 18, 40, 58, 62, 80, 119. Rawan: (a) tepi kanan panel (x ~1530) vs Sito (x ~1430-1860), sedikit tumpang tindih di sudut bawah panel; kalau mengganggu kecilkan `titleSize` atau geser `SITO.r`; (b) blur bermasker (`backdropFilter` + `maskImage`) kadang tidak sama di render `--gl=angle`; kalau aneh, hapus mask dan blur-kan seluruh layar atau matikan blur; (c) Sito terlihat menunjuk tombol (tombol di sekitar x 800, y 520); (d) jempol P3 hilang dengan cut di f780.
- CTA: tombol di dalam panel putih (konsep: \"di bawahnya\"). Teks 170 px (konsep 170-190). Tidak ada tagline atau alamat website (sesuai konsep).
- Tagline mulai f34 dan VO mulai f0: cek sinkron setelah VO ada.
- Musik naik/drop di 16.0 tidak diwakili efek visual tambahan (musik dinonaktifkan).
