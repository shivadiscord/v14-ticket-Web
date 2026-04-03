const mongoose = require("mongoose")

const ticketSchema = new mongoose.Schema({
    ticketId: { type: String, required: true, unique: true },
    channelId: { type: String, required: true },
    guildId: { type: String, required: true },
    userId: { type: String, required: true },
    category: { type: String, default: "Genel" },
    status: { type: String, enum: ["open", "closed", "deleted"], default: "open" },
    claimedBy: { type: String, default: null },
    addedUsers: [{ type: String }],
    messages: [{
        author: String,
        content: String,
        time: { type: Date, default: Date.now }
    }],
    closedAt: { type: Date, default: null },
    closedBy: { type: String, default: null },
    rating: { type: Number, default: null }
}, { timestamps: true })

module.exports = mongoose.model("Ticket", ticketSchema)
