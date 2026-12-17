insert into site_settings(data) values('{"name":"Usta Oto Servis","phone":"0 (5xx) xxx xx xx","address":"Sanayi Sitesi, adresinizi yazın"}');
insert into menus(sort,location,label,url) values(1,'header','Ana sayfa','/'),(2,'header','Randevu al','/randevu'),(3,'header','Hakkımızda','/sayfa/hakkimizda'),(1,'footer','Hakkımızda','/sayfa/hakkimizda');
insert into pages(slug,title,seo,content) values('hakkimizda','Hakkımızda','Oto bakım ve onarım servisimiz','Aracınızı teslim alırken yapılacak işi ve ücreti birlikte netleştiririz.');
insert into services(sort,title,icon,features,price,duration,btn_text,btn_url) values
(1,'Periyodik bakım','🔧',E'Yağ ve filtre değişimi\nSıvı kontrolleri','₺2.500’den','2 saat','Randevu al','/randevu'),
(2,'Motor onarımı','⚙️',E'Arıza tespiti\nTriger değişimi','Keşif sonrası','1-3 gün','Randevu al','/randevu'),
(3,'Fren sistemi','🛑',E'Balata ve disk\nHidrolik değişimi','₺1.200’den','1 saat','Randevu al','/randevu'),
(4,'Süspansiyon','🚗',E'Amortisör\nRot ve balans','₺1.500’den','3 saat','Randevu al','/randevu');
insert into products(sort,title,category,badge,price,description,btn_text,btn_url) values
(1,'Ön fren diski','Fren','Orijinal parça','₺1.850','Aracınızın şasi numarasına göre seçilir.','Sor','/randevu'),
(2,'Yağ filtresi','Filtre','Stokta','₺350','Periyodik bakıma uygun.','Sor','/randevu');
insert into posts(title,category,read_time,summary,content) values('Motor Yağı Ne Zaman Değişmeli?','Bakım','3 dk','Kilometre kadar süre de önemli.',E'Doğru aralık araca ve yağa göre değişir; kullanım kılavuzuna bakın.\n\nÇoğu araçta 10.000-15.000 km veya yılda bir değişim önerilir. Sık kısa mesafe ve yoğun trafik bu aralığı kısaltır.');
insert into home_sections(sort,type,title,subtitle,cta_text,cta_url,items) values
(1,'hero',null,null,null,null,'[{"title":"Aracınız emin ellerde","text":"Bakım, onarım ve yedek parça tek adreste.","btn":"Randevu al","url":"/randevu","image":""}]'),
(2,'services','Hizmetlerimiz','Ne yapılacağını ve süresini önceden bilin.','Randevu al','/randevu','[]'),
(3,'products','Yedek parçalar','Aracınıza uygun parçayı birlikte seçelim.',null,null,'[]'),
(4,'trust','Neden biz?',null,null,null,'[{"title":"Onaysız işlem yok","text":"Ek iş çıkarsa önce sizi ararız."},{"title":"Parça şeffaflığı","text":"Değişen parçayı size gösteririz."}]'),
(5,'posts','Bakım yazıları',null,null,null,'[]'),
(6,'reviews','Müşteri yorumları','Örnek metindir; gerçek yorumlarla değiştirin.',null,null,'[{"title":"Örnek müşteri","text":"Yorum metni buraya gelecek."}]'),
(7,'cta','Bakım zamanı geldi mi?','Uygun gün için bilgilerinizi bırakın.','Randevu al','/randevu','[]');
