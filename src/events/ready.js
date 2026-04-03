const { Events, ActivityType } = require("discord.js")
const logger = require("../utils/logger")
const Guild = require("../models/Guild")

module.exports = {
    name: Events.ClientReady,
    once: true,
    async execute(client) {
        logger.success(`${client.user.tag} olarak giriş yapıldı`)
        logger.info(`${client.guilds.cache.size} sunucuda aktif`)

        for (const guild of client.guilds.cache.values()) {
            const mevcut = await Guild.findOne({ guildId: guild.id })
            if (!mevcut) {
                await Guild.create({ guildId: guild.id })
                logger.info(`Yeni sunucu kaydedildi: ${guild.name}`)
            }
        }

        const aktiviteler = [
            { name: `/ticket • ${client.guilds.cache.size} sunucu`, type: ActivityType.Watching },
            { name: `v14 Ticket Sistemi`, type: ActivityType.Playing },
            { name: `${client.guilds.cache.reduce((a, g) => a + g.memberCount, 0)} kullanıcı`, type: ActivityType.Watching }
        ]

        let i = 0
        setInterval(() => {
            const aktivite = aktiviteler[i % aktiviteler.length]
            client.user.setActivity(aktivite.name, { type: aktivite.type })
            i++
        }, 15000)

        client.user.setActivity(aktiviteler[0].name, { type: aktiviteler[0].type })
        logger.success("Bot hazır!")
    }
}
