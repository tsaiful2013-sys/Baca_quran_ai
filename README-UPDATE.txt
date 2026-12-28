# Baca_quran_ai (Paket Update v2.8)

Perubahan:
- Menambah playbackSession agar callback audio/TTS lama tidak menumpuk atau melompat ke akhir urutan.
- Mengubah scrollIntoView saat highlight ayat menjadi behavior: 'auto' + block: 'nearest' dengan deduplikasi ayat agar tidak bentrok dengan scroll manual.
- Memperketat ambang swipe antar-surah agar tidak mudah kepicu saat scroll di HP.
- sw.js dinaikkan ke mushaf-ai-v2.8 dan settings ke mushaf_settings_v18.
