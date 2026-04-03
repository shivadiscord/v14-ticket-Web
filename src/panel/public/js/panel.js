const SIDEBAR_HTML = `
<div class="sidebar-brand">
    <span class="brand-icon">🎫</span>
    <span>v14 Tickets</span>
</div>
<nav class="sidebar-nav">
    <a href="/dashboard" class="nav-item" data-path="/dashboard">
        <i class="fas fa-home"></i>
        <span>Dashboard</span>
    </a>
    <a href="/tickets" class="nav-item" data-path="/tickets">
        <i class="fas fa-ticket"></i>
        <span>Ticketler</span>
    </a>
    <a href="/users" class="nav-item" data-path="/users">
        <i class="fas fa-users"></i>
        <span>Kullanıcılar</span>
    </a>
    <a href="/reports" class="nav-item" data-path="/reports">
        <i class="fas fa-chart-bar"></i>
        <span>Raporlar</span>
    </a>
    <a href="/settings" class="nav-item" data-path="/settings">
        <i class="fas fa-cog"></i>
        <span>Ayarlar</span>
    </a>
</nav>
<div class="sidebar-footer">
    <div class="user-info" id="userInfo">
        <img src="" alt="avatar" class="user-avatar" id="userAvatar">
        <div class="user-meta">
            <span class="user-name" id="userName">Yükleniyor...</span>
            <span class="user-role">Admin</span>
        </div>
    </div>
    <a href="/auth/logout" class="logout-btn" title="Çıkış">
        <i class="fas fa-sign-out-alt"></i>
    </a>
</div>`

function sidebarYukle() {
    const sidebar = document.getElementById("sidebar")
    if (sidebar) {
        sidebar.innerHTML = SIDEBAR_HTML
        const aktif = window.location.pathname
        sidebar.querySelectorAll(".nav-item").forEach(item => {
            if (item.dataset.path === aktif) item.classList.add("active")
        })
    }
}

async function kullaniciyiYukle() {
    try {
        const res = await fetch("/api/me")
        if (!res.ok) return
        const d = await res.json()
        const av = document.getElementById("userAvatar")
        const un = document.getElementById("userName")
        if (av) av.src = d.avatar
        if (un) un.textContent = d.username
    } catch {}
}

function hamburgerYukle() {
    const hamburger = document.getElementById("hamburger")
    const sidebar = document.getElementById("sidebar")
    if (hamburger && sidebar) {
        hamburger.addEventListener("click", () => sidebar.classList.toggle("open"))
        document.addEventListener("click", function(e) {
            if (window.innerWidth <= 768 && sidebar && !sidebar.contains(e.target) && e.target !== hamburger) {
                sidebar.classList.remove("open")
            }
        })
    }
}

function toast(mesaj, tip) {
    const renk = tip === "basarili" ? "#57F287" : tip === "hata" ? "#ED4245" : "#5865F2"
    const el = document.createElement("div")
    el.style.cssText = `position:fixed;bottom:24px;right:24px;padding:12px 20px;background:#13131f;border:1px solid ${renk};border-radius:10px;color:#e8e8f0;font-size:0.88rem;z-index:9999;display:flex;align-items:center;gap:8px;box-shadow:0 8px 30px rgba(0,0,0,0.3);animation:slideIn 0.3s ease`
    el.innerHTML = `<span style="color:${renk}">●</span> ${mesaj}`
    document.body.appendChild(el)
    setTimeout(() => el.remove(), 3500)
}

const style = document.createElement("style")
style.textContent = `@keyframes slideIn { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }`
document.head.appendChild(style)

sidebarYukle()
kullaniciyiYukle()
hamburgerYukle()
