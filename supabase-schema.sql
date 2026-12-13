-- ============================================================
-- MADMOKU — skema Supabase untuk panel edit keluarga
-- Jalankan sekali di Supabase Dashboard > SQL Editor > Run.
-- Aman dijalankan ulang (idempotent).
-- ============================================================

-- Tabel satu baris berisi semua konten yang bisa diedit panel.
create table if not exists public.site_content (
  id int primary key default 1 check (id = 1),
  content jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.site_content enable row level security;

-- Baca: semua orang (web publik).
drop policy if exists "site_content public read" on public.site_content;
create policy "site_content public read"
  on public.site_content for select
  to anon, authenticated
  using (true);

-- Tulis: hanya akun yang login (keluarga). Pendaftaran publik
-- WAJIB dimatikan di Authentication > Sign In / Providers >
-- "Allow new users to sign up" = OFF, supaya tidak ada orang
-- asing yang bisa membuat akun lalu mengedit.
drop policy if exists "site_content authenticated write" on public.site_content;
create policy "site_content authenticated write"
  on public.site_content for all
  to authenticated
  using (true)
  with check (true);

-- Seed data asli struktur lengkap v2 (hanya bila baris belum ada).
-- Instalasi lama TIDAK perlu menjalankan ulang: field baru memakai
-- default dari kode sampai panel menyimpan.
insert into public.site_content (id, content)
values (1, '{
  "theme": "auto",
  "badgeTexts": {},
  "cookHours": 3,
  "heroText": "Tape ketan hitam resep keluarga, dimasak berjam-jam sampai legit. Bungkus plastik bunder atau kertas warna-warni lonjong, tinggal pilih.",
  "waNumber": "6287860919981",
  "prices": [
    25000,
    45000,
    90000
  ],
  "heroPhoto": "assets/hero.webp",
  "hero": {
    "kicker": "MADUMONGSO · MADIUN",
    "hoursWord": "jam",
    "title1": "dimasak perlahan,",
    "title2": "baru jadi",
    "titleEm": "legit"
  },
  "strip": {
    "text": "LEGIT ★ MANIS ★ RESEP KELUARGA ★ DARI MADIUN ★ PLASTIK BUNDER / KERTAS WARNA-WARNI ★"
  },
  "varian": {
    "kicker": "VARIAN & HARGA",
    "heading": "Mau ukuran berapa?",
    "note": "Pilih ukuran dan kemasan, pesanan WhatsApp terisi otomatis.",
    "packagingTitle": "Pilih kemasan",
    "packagingOptions": ["Plastik (bunder)", "Kertas warna-warni (lonjong)"],
    "items": [
      {
        "name": "1/4 kg",
        "price": 25000,
        "desc": "Buat coba dulu",
        "img": "assets/hero.webp"
      },
      {
        "name": "1/2 kg",
        "price": 45000,
        "desc": "Buat keluarga",
        "img": "assets/varian.webp"
      },
      {
        "name": "1 kg",
        "price": 90000,
        "desc": "Buat oleh-oleh",
        "img": "assets/hampers.webp"
      }
    ]
  },
  "proses": {
    "kicker": "DARI BAHAN HINGGA LEGIT",
    "heading": "Perjalanan legitnya",
    "steps": [
      {
        "title": "Fermentasi",
        "desc": "Ketan hitam pilihan jadi tape lewat fermentasi alami."
      },
      {
        "title": "Masak perlahan",
        "desc": "Santan dan gula, diaduk api kecil {jam} jam sampai mengental."
      },
      {
        "title": "Batch kecil",
        "desc": "Porsi kecil biar rasa tidak pernah meleset."
      },
      {
        "title": "Kemas segar",
        "desc": "Dibungkus plastik bunder atau kertas warna-warni lonjong, siap dimakan atau jadi hampers."
      }
    ],
    "note": "Madumongso adalah tape ketan hitam fermentasi yang dimasak perlahan dengan santan dan gula sampai kental, legit, dan kenyal. Manis pas, aroma fermentasi khas, tanpa perisa."
  },
  "galeri": {
    "kicker": "DARI DAPUR KAMI",
    "heading": "Lihat sendiri",
    "items": [
      {
        "img": "assets/masak.webp",
        "caption": "Dimasak perlahan"
      },
      {
        "img": "assets/bungkus.webp",
        "caption": "Plastik bunder · kertas warna-warni lonjong"
      },
      {
        "img": "assets/hero.webp",
        "caption": "Siap disajikan"
      }
    ]
  },
  "lokasi": {
    "kicker": "KUNJUNGI KAMI",
    "heading": "Lokasi & pengiriman",
    "store": "Madu Mongso MADMOKU",
    "address": "Jl. Dungus Manis No.2, Manisrejo, Kec. Taman, Kota Madiun 63181",
    "hours": "Senin–Sabtu 09.00–17.00 · Minggu tutup",
    "checks": [
      "Ambil langsung / COD area Madiun",
      "Kirim luar kota via ekspedisi"
    ],
    "mapsText": "Buka di Maps",
    "mapsUrl": "https://maps.app.goo.gl/vgAbCWrQLn8mtTX98",
    "ongkirText": "Tanya Ongkir",
    "img": "assets/lokasi.webp"
  },
  "faq": {
    "kicker": "FAQ",
    "heading": "Sering ditanyakan",
    "items": [
      {
        "q": "Tahan berapa lama?",
        "a": "Umumnya beberapa hari di suhu ruang dalam wadah tertutup. Tanya via WA sesuai batch terbaru biar pasti."
      },
      {
        "q": "Cara simpan yang benar?",
        "a": "Wadah tertutup, hindari panas langsung. Sendok selalu kering dan bersih."
      },
      {
        "q": "Bisa kirim luar kota?",
        "a": "Bisa via ekspedisi. Kirim kecamatan dan kota tujuan ke WA untuk cek ongkir."
      },
      {
        "q": "Bayar bagaimana?",
        "a": "Transfer atau COD area Madiun. Pesanan diproses setelah konfirmasi."
      }
    ]
  },
  "closing": {
    "title": "Mau coba yang legit?",
    "address": "Jl. Dungus Manis No.2, Manisrejo, Kota Madiun",
    "mode": "color",
    "color": "#33200d",
    "img": ""
  },
  "nav": {
    "logo": "MADMOKU",
    "menus": [
      "Proses",
      "Varian",
      "Galeri",
      "Lokasi",
      "FAQ"
    ]
  },
  "footer": {
    "left": "MADMOKU · Madumongso legit dari Madiun",
    "right": "© {tahun} Madmoku"
  }
}'::jsonb)
on conflict (id) do nothing;

-- Bucket foto produk: publik boleh baca, login boleh tulis.
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

drop policy if exists "media public read" on storage.objects;
create policy "media public read"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'media');

drop policy if exists "media authenticated write" on storage.objects;
create policy "media authenticated write"
  on storage.objects for all
  to authenticated
  using (bucket_id = 'media')
  with check (bucket_id = 'media');
