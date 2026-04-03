document.querySelectorAll(".nav-links a:not(.btn-nav)").forEach(link => {
    link.addEventListener("click", function(e) {
        if (this.getAttribute("href").startsWith("#")) {
            e.preventDefault()
            const target = document.querySelector(this.getAttribute("href"))
            if (target) target.scrollIntoView({ behavior: "smooth" })
        }
    })
})

window.addEventListener("scroll", function() {
    const navbar = document.querySelector(".navbar")
    if (window.scrollY > 50) {
        navbar.style.background = "rgba(13, 13, 20, 0.95)"
    } else {
        navbar.style.background = "rgba(13, 13, 20, 0.8)"
    }
})

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1"
            entry.target.style.transform = "translateY(0)"
        }
    })
}, { threshold: 0.1 })

document.querySelectorAll(".feature-card").forEach((card, i) => {
    card.style.opacity = "0"
    card.style.transform = "translateY(30px)"
    card.style.transition = `all 0.5s ease ${i * 0.1}s`
    observer.observe(card)
})
