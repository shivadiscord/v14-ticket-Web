# v14 Tickets & Gelişmiş Web Paneli

Eğer piyasada satılan içi boş, sürekli çöken ve amatör ticket botlarından sıkıldıysan çözümü buldun demektir. Baştan söyleyeyim; bu projeyi rastgele bir hevesle yazmadım. İçerisindeki mimari şu an piyasadaki çoğu ücretli "profesyonel" botu cebinden çıkarır. Kusursuz bir entegrasyon, sıfır hata ve anında tepki veren, kendi yazdığım web paneliyle sunucundaki sıradan destek sürecini baştan yarattım. 

Kodun kalitesini görünce zaten anlayacaksın. Tek yapman gereken ayarlarını doldurup sistemi çalıştırmak ve arkanı yaslanmak. Eğer kurulumdan sonra bir şeyler patlıyorsa kodlarda problem arama, büyük ihtimalle konfigürasyonu batırmışsındır. 

## Teknik Üstünlükler
Bu kadar stabil çalışmasının bir sebebi var:
- API Yaklaşımı: Geri kalmış altyapılar değil, bizzat güncel Discord.js v14 kullanıldı.
- Kusursuz Backend: Arayüz ve yönetim paneli doğrudan modern bir Express sistemi ile destekleniyor. Zerre gecikme yok.
- Gerçek Veritabanı: Veri kaybına veya çökme sorunlarına tahammülüm olmadığı için MongoDB bağladım. Sunucu kapansa da bilgilerin asla kaybolmaz.

## Neler Sunuyor?
- Gelişmiş Menü Sistemi: Eski, çirkin butonları çöpe atabilirsin. Tamamen akıllı, seçeneklere dayalı Dropdown (Açılır Menü) altyapısı mevcuttur.
- Oto Transkript: Giden gitmiştir demiyoruz. Kapatılan tüm ticket mesajları anında HTML formatında arşivlenir.
- Akıllı Web Paneli: Sunucuna girip komut yazmakla uğraşmana gerek kalmadı. Modern Dashboard sistemiyle paneline gir, istatistiklerini kontrol et, her şeyi tek ekranda izle. Piyasada daha şık bir arayüz bulabileceğini zannetmiyorum.

## Sistemden Görüntüler
Sistemin arayüz gücünü kanıtlamak için görseller aşağıya bırakıyorum. Arayüz tasarımına bakıp ağlayabilirsin. Detaylar için üstüne tıkla.

<details>
<summary>Dashboard & Gelişmiş Web Paneli (Açmak için tıkla)</summary>
<br>

<!-- Panel fotoğrafının linkini buradaki src kısmına koy -->
<img src="https://cdn.discordapp.com/attachments/1215701242081181736/1489700528005976114/image.png?ex=69d15f3b&is=69d00dbb&hm=2f0b5bfb111658cb342099caf6869f07ccb58021f86171fb69f4fe8568513fa5&" alt="Panel" style="border-radius:10px; border: 1px solid #333;" />
</details>

<details>
<summary>Discord Destek Arayüzü (Açmak için tıkla)</summary>
<br>

<!-- Discord fotoğrafının linkini buradaki src kısmına koy -->
<img src="https://cdn.discordapp.com/attachments/1215701242081181736/1489700676509372567/image.png?ex=69d15f5e&is=69d00dde&hm=07871b91d31af1b7b73719a7af265c33232eb6723858eaf9d92007ec989e207c&" alt="Sistem" style="border-radius:10px; border: 1px solid #333;" />
</details>

<details>
<summary>Ayarlar Paneli Görüntüsü (Açmak için tıkla)</summary>
<br>

<!-- Ayarlar fotoğrafının linkini buradaki src kısmına koy -->
<img src="https://cdn.discordapp.com/attachments/1215701242081181736/1489700723229720687/image.png?ex=69d15f69&is=69d00de9&hm=541200d4f7163bfecd6aa6f50668bfab3dfc6daa6591c3277af6edcc2d35dd01&" alt="Ayarlar" style="border-radius:10px; border: 1px solid #333;" />
</details>

## Kurulum
Bu sistemi çalıştırmak zor değil; en azından biraz işin mantığını kavradıysan.

1. Gerekli altyapıyı yükle:
   ```bash
   npm install
   ```
2. Gidip `src/config.js` dosyasını olması gerektiği gibi doldur. Secret, Token, MongoUri gibi ana taşları hatalı yazma. Discord Developer Portal yönlendirme URL'sini (Callback) sunucuna veya localhost'a göre birebir girdiğinden emin ol.
3. Sistemi ayağa kaldır:
   ```bash
   npm start
   ```

Tüm ayarları doğru yaptıysan kod zaten tıkır tıkır çalışacaktır.
