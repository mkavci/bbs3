# Oto Servis: kurulum ve yayın
1. supabase.com'da ücretsiz proje açın.
2. SQL Editor'de önce `supabase/schema.sql`, sonra `supabase/seed.sql` dosyasını bir kez çalıştırın. `media` Storage bucket'ı SQL ile açılır; elle açmanız gerekmez.
3. Authentication > Users > Add user ile yöneticiyi oluşturun. Sonra SQL Editor'de (e-postayı değiştirin):
   `insert into admins select id from auth.users where email='siz@ornek.com';`
4. Authentication ayarlarından yeni kullanıcı kaydını (signups) kapatın.
5. Project Settings > API bölümünden URL ve anon anahtarını alın. `.env.example` dosyasını `.env` olarak kopyalayıp doldurun. `service_role` anahtarını asla kullanmayın.
6. Yerelde: `npm install`, ardından `npm run dev`. Panel: `/#/admin`
7. GitHub'da depo açıp dosyaları `main` dalına gönderin (`.github` klasörü dahil).
8. Settings > Secrets and variables > Actions: `VITE_SUPABASE_URL` ve `VITE_SUPABASE_ANON_KEY` ekleyin.
9. Settings > Pages > Source: GitHub Actions seçin. Actions sekmesinden akışı çalıştırın.

Not: Ücretsiz Supabase projeleri bir süre kullanılmazsa duraklatılabilir.
