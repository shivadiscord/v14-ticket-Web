let mevcutSayfa = 1
let toplamSayfa = 1
let banliModal = null

const searchInput = document.getElementById("searchInput")
const banFilter = document.getElementById("banFilter")
const banModal = document.getElementById("banModal")
const banModalClose = document.getElementById("banModalClose")
const banConfirm = document.getElementById("banConfirm")

async function usersYukle(sayfa) {
    if (!sayfa) sayfa = 1
    const arama = searchInput ? searchInput.value : ""
    let url = `/api/users?sayfa=${sayfa}`
    if (arama) url += `&arama=${encodeURIComponent(arama)}`

    const tbody = document.getElementById("usersBody")
    tbody.innerHTML = `<tr><td colspan="6" class="empty-state"><i class="fas fa-spinner fa-spin"></i><span>Yükleniyor...</span></td></tr>`

    try {
        const res = await fetch(url)
        const data = await res.json()

        mevcutSayfa = sayfa
        toplamSayfa = data.sayfaSayisi || 1

        const count = document.getElementById("tableCount")
        if (count) count.textContent = `Toplam ${data.toplam} kullanıcı`

        const strip = document.getElementById("stripToplam")
        if (strip) strip.textContent = data.toplam

        if (!data.users || data.users.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6" class="empty-state"><i class="fas fa-inbox"></i><span>Kullanıcı bulunamadı</span></td></tr>`
            document.getElementById("pagination").innerHTML = ""
            return
        }

        let banliSayi = 0
        tbody.innerHTML = data.users.map(u => {
            if (u.bannedFromTickets) banliSayi++
            const tarih = u.lastTicket ? new Date(u.lastTicket).toLocaleDateString("tr-TR") : "—"
            const banliEl = u.bannedFromTickets
                ? `<span class="badge badge-closed">Banlı</span>`
                : `<span class="badge badge-open">Aktif</span>`
            const buton = u.bannedFromTickets
                ? `<button class="action-btn" style="border-color:rgba(87,242,135,0.3);color:#57F287" onclick="unban('${u.userId}')"><i class="fas fa-unlock"></i> Kaldır</button>`
                : `<button class="action-btn" onclick="banAc('${u.userId}')"><i class="fas fa-ban"></i> Banla</button>`

            return `
                <tr>
                    <td><code style="font-size:0.8rem;color:var(--text2)">${u.userId}</code></td>
                    <td><code style="font-size:0.8rem;color:var(--text3)">${u.guildId}</code></td>
                    <td><strong>${u.totalTickets}</strong></td>
                    <td>${tarih}</td>
                    <td>${banliEl}</td>
                    <td>${buton}</td>
                </tr>
            `
        }).join("")

        const stripBanli = document.getElementById("stripBanli")
        if (stripBanli) stripBanli.textContent = banliSayi

        sayfalamaOlustur()
    } catch {
        const tbody = document.getElementById("usersBody")
        tbody.innerHTML = `<tr><td colspan="6" class="empty-state"><i class="fas fa-exclamation-circle"></i><span>Yüklenirken hata</span></td></tr>`
    }
}

function sayfalamaOlustur() {
    const pg = document.getElementById("pagination")
    if (toplamSayfa <= 1) { pg.innerHTML = ""; return }
    let html = ""
    for (let i = 1; i <= toplamSayfa; i++) {
        html += `<button class="page-btn ${i === mevcutSayfa ? "aktif" : ""}" onclick="usersYukle(${i})">${i}</button>`
    }
    pg.innerHTML = html
}

function banAc(userId) {
    document.getElementById("banUserId").value = userId
    document.getElementById("banReason").value = ""
    banModal.classList.add("show")
}

async function unban(userId) {
    try {
        const res = await fetch(`/api/users/${userId}/unban`, { method: "POST" })
        if (res.ok) {
            toast("Ban kaldırıldı", "basarili")
            usersYukle(mevcutSayfa)
        } else {
            toast("İşlem başarısız", "hata")
        }
    } catch {
        toast("Sunucu hatası", "hata")
    }
}

if (banConfirm) {
    banConfirm.addEventListener("click", async function() {
        const userId = document.getElementById("banUserId").value
        const sebep = document.getElementById("banReason").value || "Yönetici kararı"
        try {
            const res = await fetch(`/api/users/${userId}/ban`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ sebep })
            })
            if (res.ok) {
                banModal.classList.remove("show")
                toast("Kullanıcı banlandı", "basarili")
                usersYukle(mevcutSayfa)
            } else {
                toast("Ban işlemi başarısız", "hata")
            }
        } catch {
            toast("Sunucu hatası", "hata")
        }
    })
}

if (banModalClose) banModalClose.addEventListener("click", () => banModal.classList.remove("show"))
if (banModal) banModal.addEventListener("click", function(e) { if (e.target === this) this.classList.remove("show") })

let aramaTimer
if (searchInput) {
    searchInput.addEventListener("input", function() {
        clearTimeout(aramaTimer)
        aramaTimer = setTimeout(() => usersYukle(1), 400)
    })
}

if (banFilter) banFilter.addEventListener("change", () => usersYukle(1))

usersYukle()
