const hamburger = document.getElementById("hamburger")
const sidebar = document.getElementById("sidebar")
const statusFilter = document.getElementById("statusFilter")
const categoryFilter = document.getElementById("categoryFilter")
const searchInput = document.getElementById("searchInput")
const modal = document.getElementById("ticketModal")
const modalClose = document.getElementById("modalClose")

let mevcutSayfa = 1
let toplamSayfa = 1

if (hamburger) {
    hamburger.addEventListener("click", () => sidebar.classList.toggle("open"))
}

async function kullaniciyiYukle() {
    try {
        const res = await fetch("/api/me")
        if (!res.ok) return
        const d = await res.json()
        document.getElementById("userAvatar").src = d.avatar
        document.getElementById("userName").textContent = d.username
    } catch {}
}

async function ticketleriYukle(sayfa = 1) {
    const durum = statusFilter.value
    const kategori = categoryFilter.value

    let url = `/api/tickets?sayfa=${sayfa}`
    if (durum) url += `&durum=${durum}`
    if (kategori) url += `&kategori=${encodeURIComponent(kategori)}`

    const tbody = document.getElementById("ticketsBody")
    tbody.innerHTML = `<tr><td colspan="6" class="empty-state"><i class="fas fa-spinner fa-spin"></i><span>Yükleniyor...</span></td></tr>`

    try {
        const res = await fetch(url)
        const data = await res.json()

        mevcutSayfa = sayfa
        toplamSayfa = data.sayfaSayisi || 1

        document.getElementById("tableCount").textContent = `Toplam ${data.toplam} ticket`

        if (!data.tickets || data.tickets.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6" class="empty-state"><i class="fas fa-inbox"></i><span>Ticket bulunamadı</span></td></tr>`
            document.getElementById("pagination").innerHTML = ""
            return
        }

        tbody.innerHTML = data.tickets.map(t => {
            const tarih = new Date(t.createdAt).toLocaleDateString("tr-TR", { day: "2-digit", month: "2-digit", year: "numeric" })
            const badge = t.status === "open" ? "badge-open" : t.status === "closed" ? "badge-closed" : "badge-deleted"
            const durum = t.status === "open" ? "Açık" : t.status === "closed" ? "Kapalı" : "Silindi"
            
            let catClass = 'badge-cat';
            if (t.category) {
                 const normalize = t.category.toLowerCase().replace(/ş/g, 's').replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/\s+/g, '-');
                 catClass += ' badge-' + normalize;
            }

            return `
                <tr>
                    <td><span class="ticket-id">#${t.ticketId}</span></td>
                    <td>${t.userId}</td>
                    <td><span class="badge ${catClass}">${t.category}</span></td>
                    <td><span class="badge ${badge}">${durum}</span></td>
                    <td>${tarih}</td>
                    <td><button class="action-btn" onclick="ticketDetay('${t.ticketId}')">Detay</button></td>
                </tr>
            `
        }).join("")

        sayfalamaOlustur()
    } catch {
        tbody.innerHTML = `<tr><td colspan="6" class="empty-state"><i class="fas fa-exclamation-circle"></i><span>Yüklenirken hata oluştu</span></td></tr>`
    }
}

function sayfalamaOlustur() {
    const pg = document.getElementById("pagination")
    if (toplamSayfa <= 1) { pg.innerHTML = ""; return }

    let html = ""
    for (let i = 1; i <= toplamSayfa; i++) {
        html += `<button class="page-btn ${i === mevcutSayfa ? "aktif" : ""}" onclick="ticketleriYukle(${i})">${i}</button>`
    }

    pg.innerHTML = html
}

async function ticketDetay(id) {
    try {
        const res = await fetch(`/api/tickets/${id}`)
        if (!res.ok) return
        const t = await res.json()

        document.getElementById("modalTitle").textContent = `Ticket #${t.ticketId}`
        document.getElementById("modalBody").innerHTML = `
            <div class="detail-row"><span class="detail-label">Ticket ID</span><span class="detail-value">#${t.ticketId}</span></div>
            <div class="detail-row"><span class="detail-label">Kullanıcı ID</span><span class="detail-value">${t.userId}</span></div>
            <div class="detail-row"><span class="detail-label">Kategori</span><span class="detail-value">${t.category}</span></div>
            <div class="detail-row"><span class="detail-label">Durum</span><span class="detail-value"><span class="badge ${t.status === "open" ? "badge-open" : "badge-closed"}">${t.status === "open" ? "Açık" : "Kapalı"}</span></span></div>
            <div class="detail-row"><span class="detail-label">Açılış Tarihi</span><span class="detail-value">${new Date(t.createdAt).toLocaleString("tr-TR")}</span></div>
            ${t.closedAt ? `<div class="detail-row"><span class="detail-label">Kapanış Tarihi</span><span class="detail-value">${new Date(t.closedAt).toLocaleString("tr-TR")}</span></div>` : ""}
            <div class="detail-row"><span class="detail-label">Kanal ID</span><span class="detail-value">${t.channelId}</span></div>
        `
        modal.classList.add("show")
    } catch {}
}

modalClose.addEventListener("click", () => modal.classList.remove("show"))
modal.addEventListener("click", function(e) {
    if (e.target === this) this.classList.remove("show")
})

let aramaTimer
searchInput.addEventListener("input", function() {
    clearTimeout(aramaTimer)
    aramaTimer = setTimeout(() => ticketleriYukle(1), 400)
})

statusFilter.addEventListener("change", () => ticketleriYukle(1))
categoryFilter.addEventListener("change", () => ticketleriYukle(1))

kullaniciyiYukle()
ticketleriYukle()
