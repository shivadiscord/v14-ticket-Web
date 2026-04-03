const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    userId: { type: String, required: true, unique: true },
    guildId: { type: String, required: true },
    totalTickets: { type: Number, default: 0 },
    bannedFromTickets: { type: Boolean, default: false },
    banReason: { type: String, default: null },
    lastTicket: { type: Date, default: null }
}, { timestamps: true })

module.exports = mongoose.model("User", userSchema)
