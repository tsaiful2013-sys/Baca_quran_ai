# Baca_quran_ai (Paket Update v2.7)

Perubahan:
1. Perbaikan dock atas (header) yang masih ikut terscroll di HP/PWA: mengganti overflow-x: hidden pada html/body menjadi overflow-x: clip agar position: fixed tidak rusak di Android/WebView.
2. Menambahkan transform: translate3d(0,0,0) dan will-change: transform pada header serta dock bawah agar benar-benar terkunci di layar.
3. Penyesuaian padding-top otomatis mengikuti tinggi aktual header (syncHeaderPadding).
4. sw.js dinaikkan ke mushaf-ai-v2.7 dan settings ke mushaf_settings_v17.
