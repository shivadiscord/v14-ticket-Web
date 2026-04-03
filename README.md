<div align="center">
    <h1>🎫 v14 Tickets & Gelişmiş Web Paneli</h1>
    <p><i>Modern, şık ve inanılmaz yetenekli bir Discord Destek Botu!</i></p>
    
    [![Discord.js Version](https://img.shields.io/badge/Discord.js-v14-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.js.org)
    [![Express.js](https://img.shields.io/badge/Express.js-Backend-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com)
    [![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://mongodb.com)

    <br>
</div>

Selamlar! 👋 Geleneksel, sıradan ve göze batmayan destek botlarından sıkıldıysanız, doğru yerdesiniz. Bu proje, Discord sunucunuzun destek yükünü tamamen üstlenirken aynı zamanda size bütün her şeyi arkaplanda yönetebileceğiniz son derece şık, animasyonlu ve "vay canına" dedirtecek bir web paneli sunuyor.

İster bir geliştirici olun, ister sunucu sahibi; hem kullanıcılarınızın pratik şekilde ticket açmasına bayılacaksınız hem de istatistiklerinizi panel üzerinden izlemekten keyif alacaksınız! 😎

---

## 🔥 Neler Yapabiliyor?

- **✨ Açılır Menülü Ticket Sistemi:** Kullanıcılar eskimiş butonlar yerine şık bir menüden "Kod", "Yardım", "Kod Hatası" gibi spesifik konular seçerek destek talebi başlatır.
- **📊 Gelişmiş Web Paneli:** Sadece bot değil, botu bir web sitesinden saniyeler içinde yönetin. Discord aracılığıyla (OAuth2) güvenli giriş.
- **📄 Otomatik Transkript:** Kapanan ticketların anında HTML dökümünü çıkarır, geçmiş kaydı tutar.
- **🔐 Yüksek Güvenlik:** Kötü niyetli kullanıcıları doğrudan web paneli üzerinden banlayıp ticket sisteminden men edebilirsiniz.
- **✅ Otomatik Kanal İsimlendirme:** Ticketlar ID'ler ile değil, direkt olarak `ticket-kullaniciadi` formatında ve düzenli açılır.
- **🟢 Dinamik Veriler:** Anlık açık ticketlar, bu haftaki ticket yoğunluğu, günlük raporlamalar ve hepsi canlı çalışan istatistik tabloları.

---

## 📸 Ekran Görüntüleri

Tüm bu güzellikleri görmeden olmaz! Aşağıdaki kısımlara tıklayarak sistemin neye benzediğini görebilirsiniz:

<details>
<summary><b>✨ Tıkla ve Gör: Gelişmiş Web Paneli (Dashboard)</b></summary>
<br>

*(Buraya projenizin Dashboard resminin bağlantısını yapıştırın)*
```html
<img src="https://via.placeholder.com/1000x500.png?text=Dashboard+Goruntusu" alt="Dashboard" style="border-radius:15px;"/>
```
</details>

<details>
<summary><b>🎫 Tıkla ve Gör: Yeni Tasarım Ticket Menüsü (Discord İçinden)</b></summary>
<br>

*(Buraya Discord içindeki menülü mesajın resminin bağlantısını yapıştırın)*
```html
<img src="https://via.placeholder.com/800x400.png?text=Ticket+Açma+Ekrani" alt="Ticket Mesajı" style="border-radius:15px;"/>
```
</details>

<details>
<summary><b>⚙️ Tıkla ve Gör: Bot Ayarları & Kullanıcı Yoğunluğu</b></summary>
<br>

*(Buraya Settings ve Users sekmelerinin resim bağlantılarını yapıştırın)*
```html
<img src="https://via.placeholder.com/1000x500.png?text=Ayarlar+Ekrani" alt="Ayarlar" style="border-radius:15px;"/>
```
</details>


---

## 🛠️ Nasıl Kurulur?

Çok anlattık, şimdi işin mutfağına girelim. Sistemi kendi makinenizde ayağa kaldırmak çok kolay:

1. **Projeyi İndirin & Kütüphaneleri Yükleyin:**
   ```bash
   npm install
   ```

2. **Doldurulması Gerekenler (`src/config.js`):**  
   Bilgilerinizi gizli tuttuğunuzdan emin olun.
   - `token`: Discord Bot Token'iniz
   - `clientId` & `clientSecret`: OAuth2 için gerekli uygulama API şifreleriniz
   - `mongoUri`: Veritabanı (MongoDB) url'niz. (Tüm o istatistikler ve kayıtlar burada tutulacak)
   - `panel.callback`: Discord Developer portalde yönlendireceğiniz link (örn: `http://localhost:3000/auth/callback` ya da `http://VDS-IP:3000/auth/callback`)
   
3. **Botu Çalıştırma:**
   ```bash
   npm start
   # Yada geliştirici modunda anlık denemeler yapıyorsanız: npm run dev
   ```

4. **Slash Komutlarını (/kurulum) Discord'da Görmek:**
   Açıldığında bot slash komutlarını otomatik olarak tanımlar. Herhangi bir kanalınıza geçip `/kurulum` yazarak ticket menüsünü kondurabilirsiniz!

---

<div align="center">
    <b>Sevgiyle ve çokça kodla yapıldı 💖</b>
</div>
