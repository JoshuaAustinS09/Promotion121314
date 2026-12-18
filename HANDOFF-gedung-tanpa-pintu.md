# HANDOFF: Gedung Tanpa Pintu (siteworthy-remotion)

Terakhir diperbarui: setelah pengiriman kerangka awal (scaffold). Semua scene masih placeholder.

## 1. Instruksi untuk Claude penerus
- Pakai skill `/siteworthy-remotion`, mode lanjutan.
- Baca `src/` terbaru **sebelum** menulis kode. Kalau `src/` belum diunggah Josh, minta zip `src/` terbaru dulu. Jangan merekonstruksi dari ingatan.
- Kalau kode berbeda dengan dokumen ini, kode yang menang; beri tahu Josh bedanya.
- Jangan mengubah theme, komponen bersama, atau `siteworthy-kit/` tanpa diminta. Jangan kirim ulang kit.
- Claude hanya menulis kode. Josh yang menjalankan dan me-render. VO, SFX, dan musik tidak dibuat Claude.
- Kerjakan dari scene 🟡 pertama (S1), kecuali Josh minta scene lain. Gaya kerja: satu scene beserta komponennya per giliran.
- `SitoMesh.tsx` sudah dimiliki Josh (`src/components/SitoMesh.tsx` menurut konsep). Minta file itu diunggah sebelum memakainya, jangan ditulis ulang.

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
- Gaya motion: tegas/impact untuk hook (pop 1 → 1.08), easing halus `Easing.out(Easing.cubic)` untuk kartu dan bingkai, stagger per kata pada caption (4 frame), glow hanya di tombol CTA. Tanpa parallax di placeholder.
- Watermark: `components/WatermarkWide.tsx` (versi landscape dari kit; tinta putih mulai frame 630 karena S7-8 latar navy). Berada di luar `Sequence`.
- Audio lewat `AudioLayer` kit; VO `vo/s1..s8.mp3`, SFX `sfx/01..10`, musik nonaktif.
- Video demo: `OffthreadVideo` dengan `trimBefore` (butuh Remotion 4.0.319+). Titik mulai klip di `assets.ts` → `CLIP_START`. Di S6 klip desktop dilanjutkan dari S5 (`trimBefore = CLIP_START.desktop + 165`).
- Rencana 3D (dari konsep): `ThreeCanvas` + HTML teks di atasnya, gerak dari `useCurrentFrame()` bukan `useFrame()`, `random()` dari Remotion, layar video 3D lewat `<Video headless onVideoFrame>` dari `@remotion/media` (API-nya belum diverifikasi Claude, cek dokumentasi saat tiba di S5).
- Tidak ada perubahan di luar konsep yang diminta Josh sejauh ini, kecuali: nama file `composition.tsx` (bukan `Video.tsx`) dan nama aset sesuai file asli Josh (`Logo_No_BG.png`, `mobile.jpeg`).

## 4. Tabel status scene
| # | File | Frame mulai | Durasi | Isi singkat | Status |
|---|---|---|---|---|---|
| 1 | `scenes/SceneHook.tsx` | 0 | 90 | Hook teks (pop 1→1.08), 3D gedung belum | 🟡 teks jadi, 3D belum |
| 2 | `scenes/SceneTidakBisaMasuk.tsx` | 90 | 90 | Caption "Tidak bisa masuk." | 🟡 caption jadi, 3D belum |
| 3 | `scenes/SceneKosong.tsx` | 180 | 90 | Caption "Layanan? Harga? Kontak?" | 🟡 caption jadi, 3D belum |
| 4 | `scenes/SceneSitoMuncul.tsx` | 270 | 105 | Gelombang biru 2D + caption "Siteworthy" | 🟡 Sito 3D belum |
| 5 | `scenes/SceneWebsiteDemo.tsx` | 375 | 165 | Video demo desktop di bingkai 2D + caption + label demo | 🟡 laptop 3D belum |
| 6 | `scenes/SceneMobile.tsx` | 540 | 90 | Desktop lanjut + ponsel 2D + caption + label demo | 🟡 ponsel 3D belum |
| 7 | `scenes/SceneHarga.tsx` | 630 | 180 | Dua kartu harga 2D, angka naik, teks lengkap | 🟡 kartu 3D belum |
| 8 | `scenes/SceneCta.tsx` | 810 | 90 | Tombol "DM SITEWORTHY" berdenyut + glow | 🟡 pintu/Sito 3D belum |

Belum diverifikasi: Claude tidak menjalankan `npm run dev`, jadi belum ada konfirmasi bahwa kode terkompilasi di proyek Josh.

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
| `.../scenes/Scene*.tsx` | 8 scene placeholder (lihat tabel status). Komentar di tiap file memuat visual 3D yang harus dibangun, VO, dan SFX scene itu |

Komponen yang disebut konsep tapi BELUM dibuat: `Building`, `Person3D`, `Screen3D`, `PriceCard3D`, `CameraRig`, `Props` (pohon, awan, burung, orang, mobil, konfeti). Ini daftar kerja berikutnya.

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
1. **Langkah berikutnya yang paling spesifik:** S1 (Hook) versi 3D: `Building` (gedung megah, pintu lenyap berurutan + debu), `CameraRig` (dolly maju + shake), `Props` dasar (langit, awan), teks hook tetap sebagai HTML di atas `ThreeCanvas`. Untuk S1 bagian yang kurang persis: seluruh latar 3D di belakang teks hook; teks hook jangan sampai tertutup bangunan navy (teks juga navy).
2. S2: `Person3D` (Calon Klien) berjalan, menabrak tembok, mundur.
3. S3: tanda tanya 3D, papan info kosong, Calon Klien berbalik.
4. S4: Sito jatuh (pakai `SitoMesh.tsx` milik Josh), gelombang biru, Calon Klien menoleh.
5. S5: tembok terbelah, interior menyala, `Screen3D` laptop dengan video demo, Calon Klien masuk.
6. S6: ponsel 3D keluar dari laptop.
7. S7: `PriceCard3D` dua kartu.
8. S8: pintu besar bercahaya, Sito menunjuk tombol.
9. Pemanis dunia (pohon instancing, awan, burung, orang, mobil, konfeti), lalu matikan `SHOW_PLACEHOLDER_TAGS`.
10. Josh memilih potongan klip demo lewat `CLIP_START`.

## 8. Masalah terbuka dan asumsi
- Konsep 16:9, sedangkan skill dan kit untuk TikTok 9:16. Konsep diikuti. Di TikTok video landscape tampil sebagai strip lebih kecil di tengah layar.
- Safe zone landscape (90/110/120/120) adalah asumsi.
- S4 teks layar "Siteworthy" diperlakukan sebagai caption biasa (konsep tidak menyebut gaya khusus). Bisa diganti logo/wordmark besar.
- Hook "pop 1→1.08" diimplementasikan naik lalu bertahan di 1.08 (tidak kembali ke 1.0). Ubah kalau maksudnya pop lalu kembali.
- Ukuran baris kecil di kartu harga (52 dan 40 px) asumsi.
- Klip demo hanya terpakai ±8,5 dtk (desktop) dan ±3 dtk (mobile) pada timeline sekarang.
- Kalau Remotion Josh di bawah 4.0.319, ganti `trimBefore` jadi `startFrom` di `VideoFrame.tsx`.
- Efek berat: hanya satu `drop-shadow` (tombol CTA) dan beberapa `boxShadow` statis. Aman untuk GTX 1650 Ti.
- Logo di watermark tidak punya lingkaran latar; di scene 7-8 bagian navy logo bisa kurang terlihat di atas latar navy.
