async function ayarlariYukle() {
    try {
        const [settingsRes, statsRes] = await Promise.all([
            fetch("/api/settings"),
            fetch("/api/stats")
        ])

        const ayarlar = await settingsRes.json()
        const stats = await statsRes.json()

        const logCh = document.getElementById("logChannel")
        const transcriptCh = document.getElementById("transcriptChannel")
        const supportR = document.getElementById("supportRoles")
        const welcomeM = document.getElementById("welcomeMsg")

        if (logCh) logCh.value = ayarlar.logChannel || ""
        if (transcriptCh) transcriptCh.value = ayarlar.transcriptChannel || ""
        if (supportR) supportR.value = (ayarlar.supportRoles || []).join(", ")
        if (welcomeM) welcomeM.value = ayarlar.welcomeMsg || ""

        const infoG = document.getElementById("infoGuildId")
        const infoT = document.getElementById("infoToplam")
        const infoK = document.getElementById("infoKategori")

        if (infoG) infoG.textContent = ayarlar.guildId || "Bilinmiyor"
        if (infoT) infoT.textContent = stats.toplam + " ticket"
        if (infoK) infoK.textContent = ayarlar.ticketCategory || "Kurulmamış"
    } catch {
        toast("Ayarlar yüklenemedi", "hata")
    }
}

const saveBtn = document.getElementById("saveBtn")
if (saveBtn) {
    saveBtn.addEventListener("click", async function() {
        const logChannel = document.getElementById("logChannel")?.value.trim()
        const transcriptChannel = document.getElementById("transcriptChannel")?.value.trim()
        const supportRolesRaw = document.getElementById("supportRoles")?.value.trim()
        const welcomeMsg = document.getElementById("welcomeMsg")?.value.trim()

        const supportRoles = supportRolesRaw ? supportRolesRaw.split(",").map(r => r.trim()).filter(Boolean) : []

        saveBtn.disabled = true
        saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Kaydediliyor...'

        try {
            const res = await fetch("/api/settings", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ logChannel, transcriptChannel, supportRoles, welcomeMsg })
            })

            if (res.ok) {
                toast("Ayarlar kaydedildi", "basarili")
            } else {
                toast("Kaydetme başarısız", "hata")
            }
        } catch {
            toast("Sunucu hatası", "hata")
        } finally {
            saveBtn.disabled = false
            saveBtn.innerHTML = '<i class="fas fa-save"></i> Kaydet'
        }
    })
}

const clearBtn = document.getElementById("clearTickets")
if (clearBtn) {
    clearBtn.addEventListener("click", function() {
        if (!confirm("Gerçekten tüm ticket kayıtları silinsin mi? Bu işlem geri alınamaz!")) return
        toast("Bu özellik henüz aktif değil", "uyari")
    })
}

ayarlariYukle()
