const hamburger = document.getElementById("hamburger")
const sidebar = document.getElementById("sidebar")

if (hamburger) {
    hamburger.addEventListener("click", () => {
        sidebar.classList.toggle("open")
    })
}

document.addEventListener("click", function(e) {
    if (window.innerWidth <= 768 && !sidebar.contains(e.target) && e.target !== hamburger) {
        sidebar.classList.remove("open")
    }
})

async function kullaniciyiYukle() {
    try {
        const res = await fetch("/api/me")
        if (!res.ok) return
        const data = await res.json()
        document.getElementById("userAvatar").src = data.avatar
        document.getElementById("userName").textContent = data.username
    } catch {}
}

async function statsYukle() {
    try {
        const res = await fetch("/api/stats")
        const data = await res.json()
        animateNumber("statToplam", data.toplam)
        animateNumber("statAcik", data.acik)
        animateNumber("statKapali", data.kapali)
        animateNumber("statBugun", data.bugunAcilan)
    } catch {}
}

function animateNumber(id, target) {
    const el = document.getElementById(id)
    if (!el) return
    let current = 0
    const step = Math.ceil(target / 30)
    const timer = setInterval(() => {
        current = Math.min(current + step, target)
        el.textContent = current.toLocaleString("tr-TR")
        if (current >= target) clearInterval(timer)
    }, 40)
}

async function grafikYukle() {
    try {
        const res = await fetch("/api/grafik")
        const data = await res.json()

        const ctx = document.getElementById("weeklyChart")?.getContext("2d")
        if (!ctx) return

        new Chart(ctx, {
            type: "bar",
            data: {
                labels: data.map(d => d.tarih),
                datasets: [{
                    label: "Ticket Sayısı",
                    data: data.map(d => d.sayi),
                    backgroundColor: "rgba(88,101,242,0.25)",
                    borderColor: "rgba(88,101,242,0.8)",
                    borderWidth: 2,
                    borderRadius: 6,
                    borderSkipped: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: "rgba(19,19,31,0.95)",
                        borderColor: "rgba(88,101,242,0.4)",
                        borderWidth: 1,
                        titleColor: "#e8e8f0",
                        bodyColor: "#9999b8",
                        padding: 10
                    }
                },
                scales: {
                    x: {
                        grid: { color: "rgba(255,255,255,0.04)" },
                        ticks: { color: "#5a5a7a" }
                    },
                    y: {
                        grid: { color: "rgba(255,255,255,0.04)" },
                        ticks: { color: "#5a5a7a", stepSize: 1 },
                        beginAtZero: true
                    }
                }
            }
        })
    } catch {}
}

async function sonTicketleriYukle() {
    try {
        const res = await fetch("/api/tickets?sayfa=1")
        const data = await res.json()
        const liste = document.getElementById("recentTickets")
        if (!liste) return

        if (!data.tickets || data.tickets.length === 0) {
            liste.innerHTML = '<div class="loading-state"><i class="fas fa-inbox"></i><span>Henüz ticket yok</span></div>'
            return
        }

        liste.innerHTML = data.tickets.slice(0, 8).map(t => {
            const tarih = new Date(t.createdAt).toLocaleDateString("tr-TR")
            const badge = t.status === "open" ? "badge-open" : "badge-closed"
            const durum = t.status === "open" ? "Açık" : "Kapalı"

            let catClass = 'badge-cat';
            if (t.category) {
                 const normalize = t.category.toLowerCase().replace(/ş/g, 's').replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/\s+/g, '-');
                 catClass += ' badge-' + normalize;
            }

            return `
                <div class="ticket-row">
                    <span class="ticket-id">#${t.ticketId}</span>
                    <span class="badge ${catClass}">${t.category}</span>
                    <span class="badge ${badge}">${durum}</span>
                    <span class="ticket-date">${tarih}</span>
                </div>
            `
        }).join("")
    } catch {}
}

kullaniciyiYukle()
statsYukle()
grafikYukle()
sonTicketleriYukle()
