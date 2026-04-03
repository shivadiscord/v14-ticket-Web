const express = require("express")
const router = express.Router()
const Ticket = require("../../models/Ticket")
const Guild = require("../../models/Guild")
const User = require("../../models/User")
const config = require("../../config")

function giris(req, res, next) {
    if (!req.isAuthenticated()) return res.status(401).json({ hata: "Giriş yapman gerekiyor" })
    next()
}

router.get("/me", giris, (req, res) => {
    const { id, username, discriminator, avatar } = req.user
    res.json({
        id,
        username,
        discriminator,
        avatar: avatar ? `https://cdn.discordapp.com/avatars/${id}/${avatar}.png` : `https://cdn.discordapp.com/embed/avatars/0.png`,
        tag: `${username}#${discriminator}`
    })
})

router.get("/stats", giris, async (req, res) => {
    try {
        const toplam = await Ticket.countDocuments()
        const acik = await Ticket.countDocuments({ status: "open" })
        const kapali = await Ticket.countDocuments({ status: "closed" })
        const bugun = new Date()
        bugun.setHours(0, 0, 0, 0)
        const bugunAcilan = await Ticket.countDocuments({ createdAt: { $gte: bugun } })
        const toplamKullanici = await User.countDocuments()
        res.json({ toplam, acik, kapali, bugunAcilan, toplamKullanici })
    } catch (err) {
        res.status(500).json({ hata: err.message })
    }
})

router.get("/tickets", giris, async (req, res) => {
    try {
        const { sayfa = 1, durum, kategori, arama } = req.query
        const filtre = {}
        if (durum) filtre.status = durum
        if (kategori) filtre.category = kategori
        if (arama) filtre.ticketId = { $regex: arama, $options: "i" }

        const limit = 20
        const skip = (parseInt(sayfa) - 1) * limit
        const tickets = await Ticket.find(filtre).sort({ createdAt: -1 }).skip(skip).limit(limit)
        const toplam = await Ticket.countDocuments(filtre)

        res.json({ tickets, toplam, sayfaSayisi: Math.ceil(toplam / limit) })
    } catch (err) {
        res.status(500).json({ hata: err.message })
    }
})

router.get("/tickets/:id", giris, async (req, res) => {
    try {
        const ticket = await Ticket.findOne({ ticketId: req.params.id })
        if (!ticket) return res.status(404).json({ hata: "Ticket bulunamadı" })
        res.json(ticket)
    } catch (err) {
        res.status(500).json({ hata: err.message })
    }
})

router.get("/grafik", giris, async (req, res) => {
    try {
        const { tip = "haftalik" } = req.query
        const veriler = []

        if (tip === "haftalik") {
            for (let i = 6; i >= 0; i--) {
                const bas = new Date()
                bas.setDate(bas.getDate() - i)
                bas.setHours(0, 0, 0, 0)
                const bit = new Date(bas)
                bit.setHours(23, 59, 59, 999)
                const sayi = await Ticket.countDocuments({ createdAt: { $gte: bas, $lte: bit } })
                veriler.push({ etiket: bas.toLocaleDateString("tr-TR", { weekday: "short", day: "numeric" }), sayi })
            }
        } else if (tip === "aylik") {
            for (let i = 29; i >= 0; i--) {
                const bas = new Date()
                bas.setDate(bas.getDate() - i)
                bas.setHours(0, 0, 0, 0)
                const bit = new Date(bas)
                bit.setHours(23, 59, 59, 999)
                const sayi = await Ticket.countDocuments({ createdAt: { $gte: bas, $lte: bit } })
                veriler.push({ etiket: bas.toLocaleDateString("tr-TR", { day: "numeric", month: "short" }), sayi })
            }
        }

        res.json(veriler)
    } catch (err) {
        res.status(500).json({ hata: err.message })
    }
})

router.get("/kategori-dagilim", giris, async (req, res) => {
    try {
        const dagilim = await Ticket.aggregate([
            { $group: { _id: "$category", sayi: { $sum: 1 } } },
            { $sort: { sayi: -1 } }
        ])
        res.json(dagilim)
    } catch (err) {
        res.status(500).json({ hata: err.message })
    }
})

router.get("/users", giris, async (req, res) => {
    try {
        const { sayfa = 1, arama } = req.query
        const filtre = {}
        if (arama) filtre.userId = { $regex: arama, $options: "i" }

        const limit = 20
        const skip = (parseInt(sayfa) - 1) * limit
        const users = await User.find(filtre).sort({ totalTickets: -1 }).skip(skip).limit(limit)
        const toplam = await User.countDocuments(filtre)

        res.json({ users, toplam, sayfaSayisi: Math.ceil(toplam / limit) })
    } catch (err) {
        res.status(500).json({ hata: err.message })
    }
})

router.post("/users/:id/ban", giris, async (req, res) => {
    try {
        const { sebep } = req.body
        await User.findOneAndUpdate(
            { userId: req.params.id },
            { bannedFromTickets: true, banReason: sebep || "Yönetici kararı" },
            { upsert: true }
        )
        res.json({ basarili: true })
    } catch (err) {
        res.status(500).json({ hata: err.message })
    }
})

router.post("/users/:id/unban", giris, async (req, res) => {
    try {
        await User.findOneAndUpdate(
            { userId: req.params.id },
            { bannedFromTickets: false, banReason: null }
        )
        res.json({ basarili: true })
    } catch (err) {
        res.status(500).json({ hata: err.message })
    }
})

router.get("/settings", giris, async (req, res) => {
    try {
        const ayarlar = await Guild.findOne({ guildId: config.guildId })
        res.json(ayarlar || {})
    } catch (err) {
        res.status(500).json({ hata: err.message })
    }
})

router.post("/settings", giris, async (req, res) => {
    try {
        const { logChannel, transcriptChannel, supportRoles, maxTickets, welcomeMsg } = req.body
        await Guild.findOneAndUpdate(
            { guildId: config.guildId },
            { logChannel, transcriptChannel, supportRoles, welcomeMsg },
            { upsert: true }
        )
        res.json({ basarili: true })
    } catch (err) {
        res.status(500).json({ hata: err.message })
    }
})

module.exports = router
