# Baca_quran_ai (Paket Update v2.27)

Perubahan:
- Memperbaiki strategi Service Worker (sw.js) menjadi network-first untuk index.html, manifest.json, dan icon.png (updateViaCache: 'none').
- Menambahkan cek update otomatis saat buka/kembali ke aplikasi agar tidak perlu hapus data/cache browser.
- Cache versi lama otomatis dibersihkan saat aktivasi v2.27.
