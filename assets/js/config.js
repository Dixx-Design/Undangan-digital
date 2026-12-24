// assets/js/config.js
const SUPABASE_URL = 'https://bejidhyqebdblepqwoga.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_TmVOyYbhffvybNMn-HeYew_0wyxckHZ'; // Ambil di Project Settings -> API
const WA_NUMBER = '6287710624799'; // Ganti dengan nomor WhatsApp kamu (awalan 62)

// Inisialisasi Supabase Client (akan dipanggil setelah CDN Supabase dimuat di HTML)
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Helper format Rupiah
function formatRupiah(angka) {
  if (!angka) return 'Rp0';
  return 'Rp' + Number(angka).toLocaleString('id-ID');
}

// Helper buat link WhatsApp otomatis
function buatLinkWA(pesan) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(pesan)}`;
}
