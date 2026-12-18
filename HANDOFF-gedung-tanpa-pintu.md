# HANDOFF: Gedung Tanpa Pintu (siteworthy-remotion)

Terakhir diperbarui: setelah S4 (Sito Muncul) versi 3D dikirim. S1-S4 sudah 3D, S5-S8 masih placeholder 2D.

## 1. Instruksi untuk Claude penerus
- Pakai skill `/siteworthy-remotion`, mode lanjutan.
- Baca `src/` terbaru **sebelum** menulis kode. Kalau `src/` belum diunggah Josh, minta zip `src/` terbaru dulu. Jangan merekonstruksi dari ingatan.
- Kalau kode berbeda dengan dokumen ini, kode yang menang; beri tahu Josh bedanya.
- Jangan mengubah theme, komponen bersama, atau `siteworthy-kit/` tanpa diminta. Jangan kirim ulang kit.
- Claude hanya menulis kode. Josh yang menjalankan dan me-render. VO, SFX, dan musik tidak dibuat Claude.
- Kerjakan dari scene 🟡 pertama (S5), kecuali Josh minta scene lain. Gaya kerja: satu scene beserta komponennya per giliran.
- `SitoMesh.tsx` milik Josh ada di `src/videos/gedung-tanpa-pintu/components/SitoMesh.tsx` (sudah pernah diunggah, JANGAN ditulis ulang). Komponen murni: `pose` = {x,y,scale,squashX?,squashY?,rotY?,rotZ?,blink?,lookX?,lookY?}; mengekspor `CAMERA`, `worldX`, `worldY`, `pxToUnits` yang diturunkan dari `CANVAS` di `siteworthy-kit/safeZone` (9:16!). Untuk scene 16:9 jangan pakai helper px-ke-dunia itu apa adanya karena video ini 16:9 dengan kamera lain; pakai koordinat dunia gedung (satuan = skala `world.ts`) dan atur `scale` Sito.
- Folder `siteworthy-kit/` TIDAK ikut di zip terakhir Josh (hanya `videos/`, `Root.tsx`, `index.ts`). Kode memakainya lewat import, jadi minta Josh mengunggah kit hanya kalau scene baru butuh API kit yang belum tercatat di sini.

## 2. Konsep lengkap (disalin utuh)

# 🏢 Siteworthy: “Gedung Tanpa Pintu”
Paket produksi video TikTok, gaya hardselling, full 3D

## 1. 📋 Ringkasan
| Item | Isi |
|---|---|
| Tujuan | Dapat klien (DM) |
| Durasi | 30 detik = 900 frame, 30 fps |
| Rasio | Landscape 16:9 (1920×1080) |
| Karakter | Sito, Pemilik Bisnis, Calon Klien (semua 3D) |
| Dunia cerita | Sebuah lembaga pelatihan, ditampilkan lewat demo Nalar Academy |
| Paket utama | Business Website mulai Rp1.150.000, estimasi 14 hari, 1x revisi |
| Paket kedua | Landing Page mulai Rp500.000, estimasi 7 hari, 1x revisi |

**Asumsi:** warna brand Siteworthy, durasi 30 detik (naik dari 25) supaya VO tidak bertumpuk.

**Catatan jujur soal demo:** Nalar Academy punya dashboard admin dan sistem pendaftaran full-stack. Video hanya menampilkan halaman publik (program, jadwal, pendaftaran), dengan label **“Contoh demo. Fitur mengikuti paket.”** Jangan tampilkan dashboard admin di dekat harga, supaya klien tidak mengira itu termasuk Rp1.150.000.

## 2. 🪝 Hook detik 0
- **Teks:** “Bisnis Anda ada. Bisa diperiksa?”
- **Visual:** gedung megah sudah berdiri, kamera sedang meluncur maju, lalu pintu-pintunya hilang satu per satu dengan debu dan hentakan.
- **Jenis:** kontradiksi. Gedungnya megah, tetapi tidak bisa dimasuki.
- **Logikanya:** otak sudah punya pola “gedung = ada pintu”. Begitu polanya rusak, mata otomatis menunggu penjelasan 👀

## 3. 🔗 Peta rantai penasaran
| Loop | Dibuka | Ditutup |
|---|---|---|
| Kenapa pintunya hilang? | 0 dtk | 12,5 dtk (website jadi pintunya) |
| Calon klien bisa masuk? | 3 dtk | 12,5 dtk |
| Apa yang ia cari? | 6 dtk | 18 dtk |
| Siapa yang membuka jalan? | 9 dtk | 9,5 dtk |
| Tampil rapi di HP? | 18 dtk | 21 dtk |
| Harganya berapa? | 18 dtk | 27 dtk |
| Cara pesannya? | 21 dtk | 27 dtk |

## 4. 🎞️ Scene breakdown
| # | Detik | Frame | Visual 3D | Teks di layar | VO | Pertanyaan penonton | SFX |
|---|---|---|---|---|---|---|---|
| 1 | 0–3 | 0–90 | Gedung megah, pintu lenyap berurutan, debu, kamera maju + shake | Bisnis Anda ada. Bisa diperiksa? | Megah. Tapi semua pintunya lenyap. | Kok bisa? | 1, 2 |
| 2 | 3–6 | 90–180 | Calon Klien berjalan, menabrak tembok, mundur | Tidak bisa masuk. | Calon klien datang. Tidak bisa masuk. | Terus dia bagaimana? | 3 |
| 3 | 6–9 | 180–270 | Tanda tanya 3D melayang, papan info kosong, ia berbalik pergi | Layanan? Harga? Kontak? | Layanan? Harga? Kontak? Kosong. | Dia pergi begitu saja? | 4 |
| 4 | 9–12,5 | 270–375 | Sito jatuh dari langit, gelombang biru menyebar, Calon Klien menoleh | Siteworthy | Ini Siteworthy. Kita buka jalannya. | Bagaimana caranya? | 5 |
| 5 | 12,5–18 | 375–540 | Tembok terbelah, interior menyala, laptop 3D raksasa memutar rekaman demo, Calon Klien masuk | Program. Jadwal. Pendaftaran. | Program, jadwal, pendaftaran. Semuanya jelas. | Di HP juga rapi? | 6, 7 |
| 6 | 18–21 | 540–630 | Ponsel 3D keluar dari laptop, berputar, memutar rekaman HP | Rapi di HP. | Di HP pun tetap rapi. | Pasti mahal? | 8 |
| 7 | 21–27 | 630–810 | Dua kartu harga 3D naik dari lantai. Business besar di tengah, Landing Page lebih kecil | Business Website mulai Rp1.150.000 · 14 hari · 1x revisi / Landing Page mulai Rp500.000 · 7 hari · 1x revisi | Mulai satu juta seratus lima puluh ribu. Empat belas hari. | Pesannya ke mana? | 9 |
| 8 | 27–30 | 810–900 | Pintu besar terbuka bercahaya, Sito menunjuk tombol raksasa | DM SITEWORTHY | D-M Siteworthy sekarang. | (tertutup ✅) | 10 |

## 5. 🔤 Tipografi
| Teks | Font | Ukuran | Warna | Animasi |
|---|---|---|---|---|
| Hook | Manrope 800 | 130 px | Navy, “diperiksa?” biru | Sudah penuh di frame 0, lalu pop 1→1.08 |
| Caption | Inter 600 | 64 px | Putih di kotak navy | Muncul per kata |
| Harga utama | Manrope 800 | 170 px | Electric Blue | Angka naik, berhenti dengan spring |
| Harga kedua | Manrope 800 | 90 px | Navy | Slide dari kanan |
| Label demo | Inter 400 | 32 px | Navy 70% | Diam di pojok scene 5–6 |
| CTA | Inter 600 | 96 px | Putih di tombol biru | Berdenyut pelan |

## 6. 🎨 Palet per scene
| Scene | Suasana | Warna |
|---|---|---|
| 1–3 | Tertutup, dingin | Langit `#F1F5F9`, gedung `#101F38`, bayangan kuat |
| 4 | Titik balik | Gelombang `#0755E8` menyapu layar |
| 5–6 | Hidup, terang | `#FFFFFF`, aksen `#0755E8`, jendela menyala |
| 7–8 | Tegas | Latar `#101F38`, kartu `#FFFFFF`, tombol `#0755E8` |

## 7. 🎙️ Naskah VO
Bahasa Indonesia profesional, gaya pencerita, sekitar 2,3 kata per detik.

```
[S1 | 0–3 dtk | ±2,2 dtk] (dramatis, mulai langsung)
Megah. Tapi semua pintunya... lenyap.

[S2 | 3–6 | ±2,5] (tegang)
Calon klien datang. Tidak bisa masuk.

[S3 | 6–9 | ±2,6] (pelan, jeda antar kata)
Layanan? Harga? Kontak? Kosong.

[S4 | 9–12,5 | ±2,5] (mantap, energi naik)
Ini Siteworthy. Kita buka jalannya.

[S5 | 12,5–18 | ±3,5] (cerah)
Program, jadwal, pendaftaran. Semuanya jelas.

[S6 | 18–21 | ±2] (santai)
Di HP pun tetap rapi.

[S7 | 21–27 | ±5] (tegas, angka diucapkan jelas)
Mulai satu juta seratus lima puluh ribu. Empat belas hari.

[S8 | 27–30 | ±2] (hangat, mengajak)
D-M Siteworthy sekarang.
```
⏱️ Generate VO **per scene** (8 file), lalu cek durasinya. Kalau ada yang lebih panjang dari (durasi scene − 0,3 dtk), generate ulang lebih cepat atau panjangkan scene-nya.

## 8. 🔊 SFX (prompt Gemini)
| # | Frame | File | Prompt | Durasi |
|---|---|---|---|---|
| 1 | 0 | 01-boom.mp3 | Deep cinematic impact with low rumble, dramatic, clean | 1 s |
| 2 | 15 | 02-doors.mp3 | Three heavy stone doors sealing shut in quick succession, dust, punchy | 2 s |
| 3 | 135 | 03-bonk.mp3 | Soft muffled bump against a solid wall, subtle and light | 0.5 s |
| 4 | 180 | 04-empty.mp3 | Hollow empty room ambience with three small descending blips | 2 s |
| 5 | 270 | 05-drop.mp3 | Fast whoosh falling then bright energetic impact with shimmer | 1.5 s |
| 6 | 375 | 06-split.mp3 | Large wall splitting open, mechanical rumble ending in airy reveal | 2 s |
| 7 | 420 | 07-city.mp3 | Light cheerful city and office ambience, soft chatter and birds, loopable | 8 s |
| 8 | 540 | 08-phone.mp3 | Smooth futuristic whoosh with a crisp pop | 0.8 s |
| 9 | 630 | 09-price.mp3 | Two solid blocks rising and locking into place with a bright ding | 1.5 s |
| 10 | 825 | 10-click.mp3 | Crisp UI button click with positive chime | 0.5 s |

## 9. 🎵 Musik
Modern, tegas, optimis, 105–120 BPM. Pelan dan tegang di 0–9 dtk, drop tepat saat Sito jatuh (frame 270), puncak di kartu harga. Volume jauh di bawah VO. Untuk akun bisnis, pakai library musik komersial TikTok.

## 10. 📣 CTA
**“DM SITEWORTHY”** besar di tengah selama 3 detik, sekaligus diucapkan.

## 11. 🛠️ Catatan implementasi Remotion

### Aset
```
public/brand/logo.png
public/brand/desktop.png       (cadangan / poster layar)
public/brand/mobile.png
public/brand/demo-desktop.mp4  (1920×1080, ±10 dtk)
public/brand/demo-mobile.mp4   (portrait, ±8 dtk)
public/vo/s1.mp3 ... s8.mp3
public/sfx/01-boom.mp3 ...
src/components/SitoMesh.tsx    (kode Sito yang sudah ada)
```

### Struktur
`Video.tsx` berisi 8 `Sequence` sesuai tabel. Komponen: `Building`, `Person3D` (dipakai untuk dua peran), `Screen3D`, `PriceCard3D`, `CameraRig`, `Props`, `theme.ts`.

### 3D yang bikin hidup 🌳
- Pohon low-poly yang bergoyang (`instancedMesh`)
- Awan bergerak pelan dan burung kecil melintas
- Orang-orang low-poly berjalan di trotoar, mobil kotak lewat
- Jendela gedung menyala bergantian setelah frame 375
- Konfeti kubus biru saat pintu terbuka
- Kamera tidak pernah diam: dolly, orbit kecil, shake saat benturan
- Sito selalu bernapas, berkedip, dan memantul

### Aturan teknis
- Semua gerak dihitung dari `useCurrentFrame()`, bukan `useFrame()`
- Untuk posisi “acak”, pakai `random()` dari Remotion supaya sama di tiap frame
- Video di layar 3D: `<Video headless onVideoFrame>` dari `@remotion/media` (v4.0.387+) yang menggambar ke `CanvasTexture`. Hook lama `useOffthreadVideoTexture` sudah deprecated. Samakan versi semua paket Remotion.
- Teks ditaruh sebagai HTML di atas `ThreeCanvas` supaya tajam

### Ringan di GTX 1650 Ti 💻
- Geometri low-poly, material `meshStandardMaterial`
- 1 directional light + 1 ambient, bayangan maksimal 1024
- Tanpa bloom, depth of field, atau refleksi real-time
- Render: `npx remotion render <IdKomposisi> out/video.mp4 --gl=angle --concurrency=2` (naikkan concurrency kalau stabil)

## 12. 📝 Deskripsi TikTok
> Gedungnya megah, tapi calon klien tidak bisa masuk 🚪 Bagaimana dengan bisnis Anda di internet? DM Siteworthy.
>
> #websitebisnis #jasawebsite #bisnisindonesia #digitalisasibisnis #Siteworthy


---

## 3. Keputusan teknis
- Slug: `gedung-tanpa-pintu` · id komposisi: `GedungTanpaPintu` · 1920×1080 landscape · 30 fps · 900 frame.
- Konsep menang atas template skill: template skill 9:16, konsep 16:9. Karena itu `siteworthy-kit/safeZone.ts` (9:16) TIDAK dipakai video ini; safe zone ada di `layout.ts` (top 90, bottom 110, left 120, right 120, angka asumsi).
- Kit `siteworthy-kit/` dikirim apa adanya (tidak diubah). `Theme` kit tidak punya slot untuk ukuran harga kedua (90), label (32), dan baris kecil kartu, jadi ukuran itu ada di `layout.ts` → `SIZES`.
- Warna (hanya dari konsep): bg `#FFFFFF`, surface/langit `#F1F5F9`, text/secondary/gedung `#101F38`, primary `#0755E8`, textInverse `#FFFFFF`, accent disamakan dengan primary (konsep tidak punya aksen).
- Latar per scene: `sceneBg` di `theme.ts` (S1-4 surface, S5-6 bg putih, S7-8 navy).
- Font: Manrope 800 (hook, harga), Inter 400 (label) dan 600 (caption, tombol), lewat `@remotion/google-fonts`.
- Ukuran teks: hook 130, caption 64, harga utama 170, harga kedua 90, label 32, CTA 96.
- S1 3D: kamera FOV 45, dolly (0,1.6,23) → (0,1.7,18.5) dengan pitch 14° → 17° (easing out quad), shake di f0 (boom) dan tiap hantaman pintu. Gedung 18 lebar × 7,5 tinggi; puncak gedung dihitung berada ±49% tinggi layar dan teks hook (paddingTop 160 px) berakhir ±41%, jadi teks navy tidak menimpa gedung navy. Pohon memakai biru gelap (turunan primary/navy) karena konsep tidak punya hijau. Warna 3D turunan = campuran dua warna konsep.
- Gaya motion: tegas/impact untuk hook (pop 1 → 1.08), easing halus `Easing.out(Easing.cubic)` untuk kartu dan bingkai, stagger per kata pada caption (4 frame), glow hanya di tombol CTA. Tanpa parallax di placeholder.
- Watermark: `components/WatermarkWide.tsx` (versi landscape dari kit; tinta putih mulai frame 630 karena S7-8 latar navy). Berada di luar `Sequence`.
- Audio lewat `AudioLayer` kit; VO `vo/s1..s8.mp3`, SFX `sfx/01..10`, musik nonaktif.
- Video demo: `OffthreadVideo` dengan `trimBefore` (butuh Remotion 4.0.319+). Titik mulai klip di `assets.ts` → `CLIP_START`. Di S6 klip desktop dilanjutkan dari S5 (`trimBefore = CLIP_START.desktop + 165`).
- S2 3D: kamera mulai di pose akhir S1 (`HOOK_CAM_TO`) dan "menunduk" cepat (85% jarak di 1/3 awal, sisanya merayap linear sampai f90) ke pose `S2_CAM_TO` = pos (2.5, 1.7, 14), pitch 2°, yaw 10° (melihat gedung penuh dan trotoar). Calon Klien: jalan lurus di x=0 dari z=5.4 ke pintu tengah (z=0.36) selama f0-45 (kecepatan tetap, ±3,4 sat/dtk), benturan di lokal f45 (= `03-bonk` global f135), tertahan 3 frame, terpental mundur ke z=1.9 sampai f78 (easing out cubic), badan condong ke belakang, tangan terangkat kaget, lalu tangan kanan menggaruk kepala (f58-70), kepala miring, badan berputar ke 3/4 menghadap kamera (`rotY` π → π-0.9). Efek benturan: `ImpactRing` biru tipis (opacity 0.55) + `DustBurst` kecil (12 partikel) + guncangan kamera amp 0.5. Caption "Tidak bisa masuk." delay 38 (muncul saat VO sampai kalimat itu, sebelum benturan). Semua angka S2 ada di `components/worldS2.ts`.
- S3 3D: kamera merayap linear (tanpa berhenti) dari `S2_CAM_TO` ke `S3_CAM_TO` = pos (1.0, 1.7, 13.5), pitch 2°, yaw 6°. Papan info (`InfoBoard3D`) berdiri di trotoar di x=-3.0, z=4.2 menghadap +z: dua tiang, bingkai `COLORS.trim`, panel putih, kepala biru, tiga slot kosong tanpa teks. Tiga `QuestionMark3D` biru (emissive 0.35) keluar dari tiga slot di lokal f8, f22, f36 (spring), naik ke atas papan dan melayang (bob + goyang), lalu mengempis sambil berputar di f62, f66, f70 (VO "Kosong."). Calon Klien (`CalonKlienS3`): f0-14 tangan kanan turun dari kepala; f0-28 berbalik dan turun dari undakan ke depan papan di (x=-1.0, z=3.9) dengan langkah pelan (amplitudo ×0,75); f28-50 menghadap -x (papan), mendongak; f46-60 badan melorot (menghela napas); f50-62 berbalik lewat menghadap kamera; f60-89 berjalan malas ke +x sampai (x=1.2, z=4.2), menghadap +x. Pada f89 ia belum berhenti (kecepatan ±1,1 sat/dtk), supaya S4 melanjutkan. Caption "Layanan? Harga? Kontak?" delay 4 (muncul di awal, tanda tanya menyusul mengikuti VO). Semua angka S3 ada di `components/worldS3.ts`.
- S4 3D: kamera merayap linear dari `S3_CAM_TO` ke `S4_CAM_TO` = pos (-0.4, 1.7, 12.6), pitch 0.5°, yaw 1° (pitch diturunkan supaya kaki Sito tetap di atas kotak caption), shake amp 0.8 saat mendarat. Frame pendaratan = `LAND_FRAME` (16) di `worldS4.ts`: SATU angka yang menggerakkan caption, gelombang, debu, riak tanah, shake, dan reaksi Calon Klien; ubah angka itu saja kalau "buk" di `05-drop.mp3` ternyata bukan di f16 lokal. Sito (`SitoMesh` milik Josh, TIDAK diubah; dibungkus `<group position={[0,0,SITO_Z]}>` karena SitoMesh selalu di z=0) berdiri di (x=0, z=3.5) skala 1.3 di depan pintu tengah. Koreografi: f0-15 jatuh (easing in quad dari alas y=7.4, badan memanjang 1.16, berputar satu kali, miring), f16 peyot (osilasi teredam `exp(-t/5)*cos(0.55t)`, alas dikunci ke tanah), f30+ memantul ceria tiap 24 frame (tinggi 0.32), napas, kedip berkala, pupil melirik Calon Klien lalu ke atas-kiri (pintu). Bayangan lembut `SitoShadow` (lingkaran navy transparan). Gelombang biru: `BlueWave` (HTML, radial-gradient bertumpuk: kilatan putih 8 frame, gelombang utama 30 frame sampai r=1550 px dengan semburat biru yang memudar f46-98, gema telat 7 frame) berpusat di `WAVE_CENTER` yang dihitung dari proyeksi kamera ke badan Sito; plus `GroundShockwave` (dua cincin biru di tanah) dan `DustBurst` kecil. Calon Klien (`CalonKlienS4`): melanjutkan langkah S3 (kecepatan akhir S3 ±1,15 sat/dtk, fase langkah nyambung), berhenti 6 frame setelah f16, loncat kecil kaget, badan condong ke belakang, kedua tangan terangkat (-1.3), MENOLEH f18-40 lewat menghadap kamera ke `CLIENT_TURN_END` (-1.15 rad, 3/4 ke kiri), lalu tangan turun, kepala miring 0.22. Posisi akhir Calon Klien (1.96, 4.30). Caption "Siteworthy" delay = `LAND_FRAME`. Papan info S3 tetap berdiri sebagai latar, tanda tanya sudah tidak ada. `frameOffset={scenes.sitoMuncul.from}` dikirim ke Trees/Clouds/Birds/Cars, `doorHits={DOORS_SEALED}`. Semua angka S4 ada di `components/worldS4.ts`.
- Kontinuitas dunia antar scene: komponen dunia (`Trees`, `Clouds`, `Birds`, `Cars`) memakai frame lokal. Mereka sekarang punya prop opsional `frameOffset` (default 0, jadi S1 tidak berubah). Di scene 3D berikutnya kirim `frameOffset={scenes.<scene>.from}` supaya gerak melanjutkan frame global.
- Rencana 3D (dari konsep): `ThreeCanvas` + HTML teks di atasnya, gerak dari `useCurrentFrame()` bukan `useFrame()`, `random()` dari Remotion, layar video 3D lewat `<Video headless onVideoFrame>` dari `@remotion/media` (API-nya belum diverifikasi Claude, cek dokumentasi saat tiba di S5).
- Tidak ada perubahan di luar konsep yang diminta Josh sejauh ini, kecuali: nama file `composition.tsx` (bukan `Video.tsx`) dan nama aset sesuai file asli Josh (`Logo_No_BG.png`, `mobile.jpeg`).

## 4. Tabel status scene
| # | File | Frame mulai | Durasi | Isi singkat | Status |
|---|---|---|---|---|---|
| 1 | `scenes/SceneHook.tsx` | 0 | 90 | Hook 3D: gedung, kamera dolly+shake, 3 pintu tertutup + debu, dunia hidup, teks HTML di langit | ✅ dikirim (belum diverifikasi render) |
| 2 | `scenes/SceneTidakBisaMasuk.tsx` | 90 | 90 | 3D: Calon Klien jalan, menabrak pintu, terpental, bingung; kamera lanjut dari S1; caption "Tidak bisa masuk." | ✅ dikirim (belum diverifikasi render) |
| 3 | `scenes/SceneKosong.tsx` | 180 | 90 | 3D: papan info kosong, tiga tanda tanya melayang, Calon Klien membaca lalu berbalik pergi; kamera lanjut dari S2; caption "Layanan? Harga? Kontak?" | ✅ dikirim (belum diverifikasi render) |
| 4 | `scenes/SceneSitoMuncul.tsx` | 270 | 105 | 3D: Sito jatuh dan mendarat (peyot, memantul), gelombang biru menyapu layar (2D) + riak tanah (3D), Calon Klien kaget lalu menoleh; kamera lanjut dari S3; caption "Siteworthy" | ✅ dikirim (belum diverifikasi render) |
| 5 | `scenes/SceneWebsiteDemo.tsx` | 375 | 165 | Video demo desktop di bingkai 2D + caption + label demo | 🟡 laptop 3D belum |
| 6 | `scenes/SceneMobile.tsx` | 540 | 90 | Desktop lanjut + ponsel 2D + caption + label demo | 🟡 ponsel 3D belum |
| 7 | `scenes/SceneHarga.tsx` | 630 | 180 | Dua kartu harga 2D, angka naik, teks lengkap | 🟡 kartu 3D belum |
| 8 | `scenes/SceneCta.tsx` | 810 | 90 | Tombol "DM SITEWORTHY" berdenyut + glow | 🟡 pintu/Sito 3D belum |

Belum diverifikasi: Claude tidak menjalankan `npm run dev`/render, jadi belum ada konfirmasi bahwa kode terkompilasi, bahwa komposisi S1 (teks vs puncak gedung) terlihat seperti hitungan, bahwa S2 (Calon Klien tidak tertutup caption, tidak tembus pintu, kamera tidak memotong gedung) terlihat seperti hitungan, dan bahwa S3 (papan dan tanda tanya terbaca di tepi kiri layar, Calon Klien tidak tertutup caption, tanda tanya tidak tertutup apa pun) terlihat seperti hitungan. S4: typecheck kasar dengan stub paket bersih untuk file baru, dan proyeksi kamera dihitung manual (Sito: kaki ±790-800 px dari atas layar, puncak ±385-430 px, di tengah layar; Calon Klien di ±1250-1360 px), tetapi belum pernah dirender. Hitungan proyeksi kamera ada di komentar `world.ts`.

## 5. Yang sudah dibuat
| File | Fungsi |
|---|---|
| `src/index.ts` | `registerRoot(RemotionRoot)` |
| `src/Root.tsx` | `RemotionRoot`, mendaftarkan komposisi `GedungTanpaPintu` |
| `src/siteworthy-kit/*` | kit bawaan skill, tidak diubah (`WordsIn`, `PopIn`, `CtaButton`, `AudioLayer`, `ThemeProvider`/`useTheme`, `Watermark` [tidak dipakai], `safeZone` [9:16, tidak dipakai]) |
| `videos/gedung-tanpa-pintu/theme.ts` | `theme` (tipe `Theme` kit) dan `sceneBg` |
| `.../fonts.ts` | `fonts` {heading, body, button} |
| `.../layout.ts` | `SAFE` landscape dan `SIZES` ukuran tambahan |
| `.../scenes.ts` | `FPS, WIDTH, HEIGHT, sec, TOTAL_FRAMES, SHOW_PLACEHOLDER_TAGS, scenes` (+ pengecek total frame) |
| `.../assets.ts` | `BRAND` (path aset) dan `CLIP_START` (titik mulai klip demo) |
| `.../audio.ts` | `audioEnabled`, `voCues`, `sfxCues`, `music` |
| `.../composition.tsx` | `GedungTanpaPintu`: 8 `Sequence`, `WatermarkWide`, `AudioLayer` |
| `.../components/PlaceholderTag.tsx` | props `{label}`; tag penanda placeholder, hilang kalau `SHOW_PLACEHOLDER_TAGS=false` |
| `.../components/CaptionBox.tsx` | props `{text, delay?}`; caption putih di kotak navy, muncul per kata (frame lokal) |
| `.../components/VideoFrame.tsx` | props `{src, trimBefore, width, height, radius?, bezel?}`; pengganti sementara Screen3D |
| `.../components/DemoLabel.tsx` | tanpa props; label "Contoh demo. Fitur mengikuti paket." (S5-6) |
| `.../components/WatermarkWide.tsx` | props `{logoFile, ringText?, size?, darkFrom?, opacity?}` |
| `.../scenes/SceneHook.tsx` | S1 3D (ThreeCanvas + teks HTML di atasnya) |
| `.../components/worldS3.ts` | konstanta S3: `S3_CAM_FROM/TO/DURATION/EASE`, `BOARD_X/Z`, `BOARD_SLOT_Y`, `READ_X/Z`, `WALK_IN_END`, `LEAVE_START`, **pose akhir untuk S4:** `S3_END_X` (1.2), `S3_END_Z` (4.2), `S3_END_ROT_Y` (π/2), dan fungsi `clientPos3(f)`, `clientRotY3(f)`, `clientPathLen3(f)`, `clientWalkPhase3(f)` |
| `.../components/InfoBoard3D.tsx` | props `{x?, z?}` (default `BOARD_X/Z`); papan info statis dengan tiga slot kosong, tanpa teks |
| `.../components/QuestionMark3D.tsx` | props `{pose: {x, y, z, scale, rotY?, rotZ?}}`; tanda tanya biru low-poly (komponen murni), `scale` 0 = tidak tampil |
| `.../components/QuestionMarksS3.tsx` | tanpa props; koreografi tiga tanda tanya S3 (keluar dari slot, melayang, mengempis) |
| `.../components/CalonKlienS3.tsx` | tanpa props; koreografi Calon Klien S3 (turun, membaca papan, melorot, berbalik, pergi) |
| `.../scenes/SceneTidakBisaMasuk.tsx` | S2 3D (ThreeCanvas + `CaptionBox` HTML di atasnya) |
| `.../scenes/SceneKosong.tsx` | S3 3D (ThreeCanvas + `CaptionBox` HTML di atasnya) |
| `.../components/worldS4.ts` | konstanta S4: `LAND_FRAME`, `SITO_X/Z/SCALE/HALF`, `SIDEWALK_Y`, `SITO_START_BOTTOM`, `S4_CAM_FROM/TO/DURATION/EASE`, `S4_SHAKES`, `camPoseAt4(f)`, `projectToScreen(p, f)` (dunia -> piksel 1920x1080), `WAVE_CENTER`, `CLIENT_V0`, `CLIENT_TURN_END`, `clientPos4/clientSpeed4/clientWalkPhase4(f)`. **Pose akhir S4 untuk S5:** kamera `S4_CAM_TO`, Sito di (`SITO_X`, `SITO_Z`), Calon Klien di (1.96, 4.30) |
| `.../components/SitoS4.tsx` | tanpa props; `SitoS4` (koreografi Sito + bayangan) dan fungsi murni `sitoPose4(f)` yang mengembalikan `{pose, bottom}` untuk `SitoMesh` |
| `.../components/CalonKlienS4.tsx` | tanpa props; koreografi Calon Klien S4 (lanjut jalan, kaget, menoleh, memandang Sito) |
| `.../components/GroundShockwave.tsx` | props `{at, start}`; dua cincin biru di tanah melebar dan memudar (pakai ulang di scene lain kalau perlu riak) |
| `.../components/BlueWave.tsx` | tanpa props; gelombang biru 2D menyapu layar dari `WAVE_CENTER` (HTML, di atas ThreeCanvas, di bawah caption) |
| `.../scenes/SceneSitoMuncul.tsx` | S4 3D (ThreeCanvas + `BlueWave` + `CaptionBox` HTML di atasnya) |
| `.../scenes/Scene*.tsx` (S5-S8) | scene placeholder 2D. Komentar di tiap file memuat visual 3D yang harus dibangun, VO, dan SFX scene itu |
| `.../components/palette3d.ts` | `COLORS` (warna 3D turunan palet konsep), `mixHex(a,b,t)`. Jangan pakai `useTheme()` di dalam `ThreeCanvas` |
| `.../components/world.ts` | `deg`, `DOOR_X`, `DOOR_HITS` (frame lokal S1: 16, 28, 40), `HOOK_CAM_FROM/TO`, `CAMERA_FOV` (45) |
| `.../components/CameraRig.tsx` | props `{from, to, duration, start?, easing?, shakes?}`; tipe `CamPose {pos, pitch, yaw?}`, `Shake {frame, amp, decay?}`. Dipakai ulang di scene 3D lain |
| `.../components/DustBurst.tsx` | props `{at, start, seed, count?}`; semburan debu (instancedMesh) |
| `.../components/Building.tsx` | props `{doorHits?}`; blok tengah + 2 sayap, tangga, kanopi, pilar, 22 jendela (instanced), 3 `Door` (tenggelam ke tembok, bingkai tertinggal). Belum ada jendela menyala (untuk S5) |
| `.../components/Props.tsx` | `SceneLights`, `Ground`, `Trees` (instanced, goyang), `Clouds`, `Birds`, `Cars`. Sejak S2: `Trees`, `Clouds`, `Birds`, `Cars` menerima prop opsional `frameOffset` (default 0) |
| `.../components/Person3D.tsx` | props `{pose: PersonPose, look?: PersonLook}`. Komponen murni (tanpa hook waktu), asal = telapak kaki, tinggi ±1.85, `rotY` 0 = menghadap +z (ke kamera), π = menghadap -z (ke gedung). `PersonPose` {x, z, y?, rotY?, scale?, walk? (fase langkah), walkAmp? (0-1), lean?, squashZ?, armL?, armR? (sudut absolut, kosong = ikut ayunan jalan; negatif = terangkat ke depan), armRoll?, headTilt?}. `PersonLook` {shirt?, pants?, skin?, hair?, shoes?}; default = Calon Klien (kemeja `COLORS.blue`). Untuk Pemilik Bisnis cukup beri `look` lain (usulan: kemeja `COLORS.navy` dicampur putih ~0.25, celana `COLORS.trim`) |
| `.../components/ImpactRing.tsx` | props `{at, start, maxR?, life?}`; cincin biru tipis melebar dan memudar di dinding (efek "buk") |
| `.../components/worldS2.ts` | konstanta S2 yang dipakai ulang S3: `S2_CAM_FROM/TO/DURATION/EASE`, `DOORS_SEALED` (= [-20,-20,-20]), `CLIENT_X`, `CLIENT_START_Z`, `CLIENT_WALL_Z`, `CLIENT_BACK_Z` (1.9, posisi akhir Calon Klien), `CLIENT_BONK` (45), `CLIENT_END_ROT_Y`, `STRIDE`, fungsi `clientZ(f)` dan `groundY(z)` |
| `.../components/CalonKlienS2.tsx` | tanpa props; koreografi Calon Klien S2 (jalan, benturan, terpental, garuk kepala) + `ImpactRing` + `DustBurst`. Pola yang bisa ditiru untuk S3: hitung pose dari `useCurrentFrame()`, kirim ke `Person3D` |

Komponen yang disebut konsep tapi BELUM dibuat: `Screen3D`, `PriceCard3D`, konfeti kubus biru (S8), orang low-poly berjalan di trotoar (sekarang bisa memakai `Person3D`), jendela menyala bergantian setelah frame 375 (global) di `Building`.

## 6. Aset dan audio
| Path (public/) | Frame mulai | Status |
|---|---|---|
| `brand/Logo_No_BG.png` | 0 (watermark) | Josh bilang sudah ditaruh (belum diverifikasi) |
| `brand/desktop.png`, `brand/mobile.jpeg` | belum dipakai | Josh bilang sudah ada |
| `brand/demo-desktop.mp4` | 375 | ada, 32 dtk (kepanjangan) |
| `brand/demo-mobile.mp4` | 540 | ada, 15 dtk (kepanjangan) |
| `vo/s1.mp3` … `s8.mp3` | 0, 90, 180, 270, 375, 540, 630, 810 | dibuat Josh sendiri, status belum diketahui |
| `sfx/01-boom` … `10-click` (.mp3) | 0, 15, 135, 180, 270, 375, 420, 540, 630, 825 | dibuat Josh sendiri, status belum diketahui |

## 7. Sisa pekerjaan (berurutan)
1. **Langkah berikutnya yang paling spesifik:** S5 (website demo, f375-540, 165 frame): tembok terbelah (SFX 06-split di lokal f0), interior menyala (jendela menyala bergantian di `Building`, belum ada), `Screen3D` laptop 3D raksasa yang memutar `demoDesktop` (CLIP_START.desktop), Calon Klien masuk, label demo "Contoh demo. Fitur mengikuti paket." (`DemoLabel` sudah ada), caption "Program. Jadwal. Pendaftaran.". Pose awal S5: kamera `S4_CAM_TO`, Calon Klien di (1.96, 4.30) dengan `rotY` = `CLIENT_TURN_END`, Sito masih di (`SITO_X`, `SITO_Z`) (putuskan: tetap tampil atau hilang saat tembok terbelah; kalau tetap, pakai `sitoPose4(89)` sebagai pose awalnya supaya tidak loncat). Latar S5 putih (`sceneBg.websiteDemo`), jadi langit 3D perlu transisi dari `COLORS.sky`. Cek dokumentasi Remotion untuk `<Video headless onVideoFrame>` dari `@remotion/media` sebelum dipakai (API belum diverifikasi). Kirim `frameOffset={scenes.websiteDemo.from}` ke `Trees/Clouds/Birds/Cars`.
2. Tunggu feedback Josh soal tampilan S1-S4 (S1: komposisi teks vs gedung; S2: timing benturan vs `03-bonk.mp3`; S3: tanda tanya terbaca; **S4: timing pendaratan vs `05-drop.mp3` (ubah `LAND_FRAME`), apakah Sito terlalu besar/kecil (`SITO_SCALE`), apakah gelombang biru menutupi Sito terlalu lama/pekat (`BlueWave` RINGS)**).
3. S6: ponsel 3D keluar dari laptop.
4. S7: `PriceCard3D` dua kartu.
5. S8: pintu besar bercahaya, Sito menunjuk tombol (Sito bisa dipakai ulang lewat `SitoMesh` + pola `sitoPose4`).
6. Pemanis dunia (orang dan mobil tambahan, konfeti), lalu matikan `SHOW_PLACEHOLDER_TAGS`.
7. Josh memilih potongan klip demo lewat `CLIP_START`.

## 8. Masalah terbuka dan asumsi
- Konsep 16:9, sedangkan skill dan kit untuk TikTok 9:16. Konsep diikuti. Di TikTok video landscape tampil sebagai strip lebih kecil di tengah layar.
- Safe zone landscape (90/110/120/120) adalah asumsi.
- S4 teks layar "Siteworthy" diperlakukan sebagai caption biasa (konsep tidak menyebut gaya khusus). Bisa diganti logo/wordmark besar.
- Hook "pop 1→1.08" diimplementasikan naik lalu bertahan di 1.08 (tidak kembali ke 1.0). Ubah kalau maksudnya pop lalu kembali.
- Ukuran baris kecil di kartu harga (52 dan 40 px) asumsi.
- Klip demo hanya terpakai ±8,5 dtk (desktop) dan ±3 dtk (mobile) pada timeline sekarang.
- Kalau Remotion Josh di bawah 4.0.319, ganti `trimBefore` jadi `startFrom` di `VideoFrame.tsx`.
- Efek berat: hanya satu `drop-shadow` (tombol CTA) dan beberapa `boxShadow` statis. Aman untuk GTX 1650 Ti.
- S1: angka kamera dan frame hantaman pintu (16, 28, 40) adalah hitungan/tebakan, belum dilihat hasil render. Kalau komposisi meleset, ubah `HOOK_CAM_*` dan `DOOR_HITS` di `components/world.ts`.
- S1: jalan dan mobil keluar dari frame di paruh akhir karena kamera mendongak. Disengaja (fokus ke gedung).
- Paket baru: `npx remotion add three` + `@types/three` (untuk 3D).
- Handoff lama menyebut `doorHits` bernilai 0 membuat pintu langsung tertutup di S2. Kode `Building.tsx` ternyata menganimasikan penutupan dari frame `hit` ke `hit + 6`, jadi nilai 0 akan memutar ulang penutupan di awal S2. Solusi: `DOORS_SEALED = [-20,-20,-20]` (di `worldS2.ts`). Pakai itu di S3 dan seterusnya.
- S2: semua angka (kamera `S2_CAM_TO`, jalur z Calon Klien, frame benturan, sudut tangan SHOCK_ARM -1.4 dan SCRATCH_ARM -2.5, proporsi tubuh `Person3D`) adalah hitungan/tebakan, belum dilihat hasil render. Tuning ada di `worldS2.ts` dan `CalonKlienS2.tsx`.
- S2: hitungan kasar menaruh telapak kaki Calon Klien ±290-310 px di atas dasar layar (caption berakhir ±235 px dari bawah), jadi seharusnya tidak tertutup caption. Kalau ternyata tertutup, naikkan `S2_CAM_TO.pos[2]` atau turunkan `pitch`, atau pindahkan caption.
- S2: kamera berdiri di x=2.5 (agak kanan) sehingga sayap kanan gedung nyaris di tepi kanan layar. Kalau terpotong, geser `S2_CAM_TO.pos[0]` ke ±2.
- S2: Calon Klien terlihat dari belakang sampai benturan, wajahnya baru terlihat di akhir (3/4). Disengaja supaya "menabrak" terbaca jelas.
- S2: `Props.tsx` diubah (prop opsional `frameOffset`, default 0). Satu-satunya perubahan di komponen bersama; S1 tidak terpengaruh.
- S3: semua angka (kamera `S3_CAM_TO`, posisi papan x=-3.0 z=4.2, lintasan dan sudut `rotY` Calon Klien, waktu pop tanda tanya f8/f22/f36 dan hilang f62/66/70) adalah hitungan/tebakan, belum dilihat hasil render. Tuning ada di `worldS3.ts`, `QuestionMarksS3.tsx`, `CalonKlienS3.tsx`.
- S3: hitungan kasar menaruh papan di ±19-37% lebar layar dari kiri (tepi kiri papan ±370 px), dan kaki Calon Klien ±260 px di atas dasar layar (caption berakhir ±235 px), jadi tipis margin dari caption. Kalau kaki tertutup caption, naikkan `S3_CAM_TO.pos[2]` atau turunkan `pitch`.
- S3: `CaptionBox` punya jeda per kata tetap 4 frame, jadi caption "Layanan? Harga? Kontak?" penuh dalam ±16 frame, lebih cepat dari VO yang pelan; tanda tanya yang menyusul mengikuti VO. Kalau mau caption ikut VO, tambahkan prop `stagger` opsional (default 4) di `CaptionBox` (belum dilakukan karena komponen bersama).
- S3: papan info sengaja tanpa teks. Tiga slot kosong = pesan "Kosong". Kepala papan biru tanpa tulisan.
- S3: Calon Klien berbalik lewat menghadap kamera (dua kali), supaya wajahnya terlihat saat bereaksi; arah putar ditentukan oleh urutan nilai di `clientRotY3`.
- Warna `Person3D` (kemeja biru, celana `COLORS.doorSlab`, rambut navy+putih 30%) adalah campuran palet konsep; pilihan ini asumsi supaya tokoh terbaca di depan gedung navy.
- Logo di watermark tidak punya lingkaran latar; di scene 7-8 bagian navy logo bisa kurang terlihat di atas latar navy.
- S4: semua angka (kamera `S4_CAM_TO`, posisi/skala Sito, `LAND_FRAME` 16, tinggi dan periode lompat, sudut tangan kaget -1.3, `CLIENT_TURN_END`, lebar dan alpha gelombang biru) adalah hitungan/tebakan, belum dilihat hasil render. Tuning ada di `worldS4.ts`, `SitoS4.tsx`, `CalonKlienS4.tsx`, `BlueWave.tsx`.
- S4: `LAND_FRAME` = 16 ditebak dari deskripsi SFX ("whoosh lalu benturan" 1,5 dtk). Kalau bunyi "buk" lebih lambat, naikkan angkanya (Sito jatuh lebih lama), kalau lebih cepat turunkan. Sito baru terlihat masuk layar di ±f8, jadi jatuhnya terlihat ±8 frame; kalau terasa terlalu singkat, naikkan `LAND_FRAME` dan `SITO_START_BOTTOM` bersama-sama.
- S4: gelombang biru (alpha puncak 0.45) menutupi Sito sebentar (Sito biru di atas biru) saat lewat; kalau mengganggu turunkan `peak` di `BlueWave.tsx`. Semburat biru tipis (0.2) menutupi seluruh layar sampai memudar di f98.
- S4: kaki Sito ±790-800 px dari atas layar, kotak caption mulai ±842 px, jadi margin tipis (±40 px); ujung bayangan Sito bisa menyentuh caption. Kalau mengganggu, turunkan pitch `S4_CAM_TO` sedikit lagi atau geser `SITO_Z` mundur.
- S4: `SitoMesh` tidak punya `castShadow`, jadi Sito tidak membuat bayangan dari lampu; bayangannya blob buatan (`SitoShadow`).
- S4: `GroundShockwave` melebar sampai r=7 dan terpotong tangga di depan gedung (z < 3) serta keluar bawah layar di depan kamera; disengaja.
- S4: `audio.ts` di kode memakai `vo/s1.wav ... s8.wav` (bukan `.mp3` seperti tertulis di tabel Aset dan audio di atas). Kode menang; tabel di bagian 6 belum disesuaikan, cek ekstensi file VO yang sebenarnya.
- S4: tidak ada perubahan pada komponen bersama, `siteworthy-kit/`, `scenes.ts`, atau `composition.tsx`. Satu-satunya file lama yang ditimpa: `scenes/SceneSitoMuncul.tsx` (placeholder -> 3D).
