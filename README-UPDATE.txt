# Baca_quran_ai (Paket Update v2.10)

Perubahan:
- Penyimpanan posisi pemutar diperkuat dengan 3 lapis (localStorage + sessionStorage + window.name) agar tidak hilang saat layar mati di PWA/WebView.
- Saat layar mati (visibilitychange hidden), pemutar mengunci sesi (lockedByScreenOff), menghentikan antrean lama agar tidak menyapu ke akhir surah, dan menyimpan ayat aktif.
- Saat layar hidup kembali dan Play ditekan, melanjutkan tepat dari ayat tersimpan di surah yang sama.
- sw.js dinaikkan ke mushaf-ai-v2.10 dan settings ke mushaf_settings_v20.
