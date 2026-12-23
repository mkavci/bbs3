# BBS Auto kurulum

1. supabase.com'da proje açın. SQL Editor'e `kurulum.sql` içeriğini yapıştırıp bir kez çalıştırın.
2. Authentication > Users > Add user ile kendinize kullanıcı açın (Auto Confirm seçili).
3. SQL Editor'de e-postanızı yazıp çalıştırın:
   `insert into admins select id from auth.users where email = 'siz@ornek.com';`
4. `config.js` içine Project URL, anon (publishable) anahtar, telefon ve adresi yazın.
5. GitHub'da yeni bir public repo açıp bu klasördeki dosyaları yükleyin.
6. Settings > Pages > Deploy from a branch > main / root.
7. Panel adresi: `siteadresiniz/admin.html`
