# Baca_quran_ai (Paket Update v2.6)

Perubahan:
1. Perbaikan tanda bulatan setelah وا (seperti كَفَرُوا dan الْمَلَؤُا): menghapus karakter Unicode U+06DF (Arabic Small High Rounded Zero) & U+06E0 yang oleh font KFGQPC Hafs V30 digambar sebagai bulatan besar.
2. Dock bagian atas (header berisi tombol Pengaturan + baris nama-nama surah) diubah menjadi mengambang (position: fixed) agar tidak ikut terscroll, dengan penyesuaian jarak atas halaman (padding-top).
3. sw.js dinaikkan ke mushaf-ai-v2.6 dan settings ke mushaf_settings_v16.
