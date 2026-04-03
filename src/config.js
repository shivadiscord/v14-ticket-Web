module.exports = {
    token: "",
    clientId: "",
    clientSecret: "",
    guildId: "",

    mongoUri: "",

    panel: {
        port: 3000,
        secret: "",
        callback: "http://localhost:3000/auth/callback",
        adminRoles: ["1489368755988332604"],
        ownerIds: ["1185163404609073173"]
    },

    colors: {
        main: 0x5865F2,
        success: 0x57F287,
        error: 0xED4245,
        warn: 0xFEE75C,
        gray: 0x2B2D31
    },

    ticket: {
        maxTickets: 3,
        transcriptChannel: "1489365445789093921",
        logChannel: "1489365445789093922",
        supportRoles: ["1489368848384921600"],
        closeDelay: 5000
    },

    emojis: {
        ticket: "🎫",
        lock: "🔒",
        check: "✅",
        cross: "❌",
        warn: "⚠️",
        star: "⭐",
        arrow: "➜",
        wave: "👋",
        document: "📄",
        code: "💻",
        help: "❓",
        other: "✨"
    }
}
