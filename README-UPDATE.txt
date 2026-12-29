# Baca_quran_ai (Paket Update v2.29)

Perubahan:
- Menambah circuit-breaker (jeda otomatis setelah 4 error audio/TTS beruntun) agar tidak meluncur sampai akhir surah.
- Debounce scroll ayat aktif (120ms) dan guard callback TTS/fallback agar tidak bentrok.
- Update cache Service Worker ke mushaf-ai-v2.29 (network-first).
