let anaChart = null
let kategoriChart = null
let durumChart = null

async function statsYukle() {
    try {
        const res = await fetch("/api/stats")
        const d = await res.json()
        const animate = (id, val) => {
            const el = document.getElementById(id)
            if (!el) return
            let cur = 0
            const adim = Math.ceil(val / 30)
            const t = setInterval(() => {
                cur = Math.min(cur + adim, val)
                el.textContent = cur.toLocaleString("tr-TR")
                if (cur >= val) clearInterval(t)
            }, 40)
        }
        animate("statToplam", d.toplam)
        animate("statAcik", d.acik)
        animate("statKapali", d.kapali)
        animate("statBugun", d.bugunAcilan)
    } catch {}
}

async function anaGrafikYukle(tip) {
    try {
        const res = await fetch(`/api/grafik?tip=${tip}`)
        const data = await res.json()

        const etiket = document.getElementById("grafikEtiket")
        if (etiket) etiket.textContent = tip === "haftalik" ? "Haftalık" : "Aylık"

        const ctx = document.getElementById("anaGrafik")?.getContext("2d")
        if (!ctx) return

        if (anaChart) anaChart.destroy()

        anaChart = new Chart(ctx, {
            type: "line",
            data: {
                labels: data.map(d => d.etiket),
                datasets: [{
                    label: "Ticket",
                    data: data.map(d => d.sayi),
                    borderColor: "#5865F2",
                    backgroundColor: "rgba(88,101,242,0.1)",
                    borderWidth: 2.5,
                    pointBackgroundColor: "#5865F2",
                    pointRadius: 4,
                    fill: true,
                    tension: 0.4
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
                        bodyColor: "#9999b8"
                    }
                },
                scales: {
                    x: { grid: { color: "rgba(255,255,255,0.04)" }, ticks: { color: "#5a5a7a" } },
                    y: { grid: { color: "rgba(255,255,255,0.04)" }, ticks: { color: "#5a5a7a", stepSize: 1 }, beginAtZero: true }
                }
            }
        })
    } catch {}
}

async function kategoriGrafikYukle() {
    try {
        const res = await fetch("/api/kategori-dagilim")
        const data = await res.json()
        if (!data.length) return

        const ctx = document.getElementById("kategoriGrafik")?.getContext("2d")
        if (!ctx) return

        if (kategoriChart) kategoriChart.destroy()

        const renkler = ["#5865F2", "#57F287", "#FEE75C", "#ED4245", "#EB459E", "#5bc0de"]

        kategoriChart = new Chart(ctx, {
            type: "doughnut",
            data: {
                labels: data.map(d => d._id || "Bilinmiyor"),
                datasets: [{
                    data: data.map(d => d.sayi),
                    backgroundColor: renkler.slice(0, data.length),
                    borderColor: "#13131f",
                    borderWidth: 3
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: "bottom",
                        labels: { color: "#9999b8", padding: 12, font: { size: 11 } }
                    }
                }
            }
        })
    } catch {}
}

async function durumGrafikYukle() {
    try {
        const res = await fetch("/api/stats")
        const d = await res.json()

        const ctx = document.getElementById("durumGrafik")?.getContext("2d")
        if (!ctx) return

        if (durumChart) durumChart.destroy()

        durumChart = new Chart(ctx, {
            type: "pie",
            data: {
                labels: ["Açık", "Kapalı"],
                datasets: [{
                    data: [d.acik, d.kapali],
                    backgroundColor: ["#57F287", "#ED4245"],
                    borderColor: "#13131f",
                    borderWidth: 3
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: "bottom",
                        labels: { color: "#9999b8", padding: 12, font: { size: 11 } }
                    }
                }
            }
        })
    } catch {}
}

async function topUsersYukle() {
    try {
        const res = await fetch("/api/users?sayfa=1")
        const data = await res.json()
        const container = document.getElementById("topUsers")
        if (!container) return

        if (!data.users || data.users.length === 0) {
            container.innerHTML = '<div class="loading-state"><i class="fas fa-inbox"></i><span>Veri yok</span></div>'
            return
        }

        container.innerHTML = data.users.slice(0, 7).map((u, i) => {
            const renk = i === 0 ? "#FEE75C" : i === 1 ? "#9999b8" : i === 2 ? "#cd7f32" : "#5a5a7a"
            return `
                <div style="display:flex;align-items:center;justify-content:space-between;padding:0.7rem 1.5rem;border-bottom:1px solid var(--border)">
                    <div style="display:flex;align-items:center;gap:0.75rem">
                        <span style="font-size:0.9rem;font-weight:700;color:${renk};width:20px">#${i + 1}</span>
                        <code style="font-size:0.8rem;color:var(--text2)">${u.userId}</code>
                    </div>
                    <span style="font-weight:600;color:var(--text)">${u.totalTickets} ticket</span>
                </div>
            `
        }).join("")
    } catch {}
}

const grafikTip = document.getElementById("grafikTip")
if (grafikTip) {
    grafikTip.addEventListener("change", function() {
        anaGrafikYukle(this.value)
    })
}

statsYukle()
anaGrafikYukle("haftalik")
kategoriGrafikYukle()
durumGrafikYukle()
topUsersYukle()
