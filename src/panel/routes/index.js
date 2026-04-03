const express = require("express")
const router = express.Router()
const { join } = require("path")

function giris(req, res, next) {
    if (!req.isAuthenticated()) return res.redirect("/auth/login")
    next()
}

router.get("/", (req, res) => res.sendFile(join(__dirname, "../public/index.html")))
router.get("/dashboard", giris, (req, res) => res.sendFile(join(__dirname, "../public/dashboard.html")))
router.get("/tickets", giris, (req, res) => res.sendFile(join(__dirname, "../public/tickets.html")))
router.get("/users", giris, (req, res) => res.sendFile(join(__dirname, "../public/users.html")))
router.get("/reports", giris, (req, res) => res.sendFile(join(__dirname, "../public/reports.html")))
router.get("/settings", giris, (req, res) => res.sendFile(join(__dirname, "../public/settings.html")))

module.exports = router
