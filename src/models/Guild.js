const mongoose = require("mongoose")

const guildSchema = new mongoose.Schema({
    guildId: { type: String, required: true, unique: true },
    ticketCategory: { type: String, default: null },
    logChannel: { type: String, default: null },
    transcriptChannel: { type: String, default: null },
    supportRoles: [{ type: String }],
    panelChannels: [{ type: String }],
    categories: [{
        name: String,
        emoji: String,
        description: String,
        roleId: String
    }],
    totalTickets: { type: Number, default: 0 },
    prefix: { type: String, default: "!" },
    welcomeMsg: { type: String, default: null }
}, { timestamps: true })

module.exports = mongoose.model("Guild", guildSchema)
