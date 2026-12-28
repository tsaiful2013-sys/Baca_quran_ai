# Baca_quran_ai (Paket Update v2.16)

Perubahan:
- Memperbaiki awal ayat yang terpotong pada mode Arti Perkata (seperti An-Nur ayat 1) dengan mengubah flex-direction: row-reverse menjadi flex-direction: row + direction: rtl + justify-content: flex-start.
- Menambahkan overflow-wrap: anywhere & max-width pada .word-tr agar terjemahan kata panjang tidak mendorong layout.
- Label versi halaman depan dinaikkan ke Versi v2.16.
- sw.js dinaikkan ke mushaf-ai-v2.16 dan settings ke mushaf_settings_v26.
