const { Events, InteractionType } = require("discord.js")
const { hata } = require("../utils/embed")
const logger = require("../utils/logger")
const ticketHandler = require("../handlers/ticketHandler")

module.exports = {
    name: Events.InteractionCreate,
    async execute(interaction, client) {
        if (interaction.isChatInputCommand()) {
            const komut = client.commands.get(interaction.commandName)
            if (!komut) return

            const cooldown = client.cooldowns.get(`${interaction.user.id}-${interaction.commandName}`)
            if (cooldown && Date.now() < cooldown) {
                const kalan = ((cooldown - Date.now()) / 1000).toFixed(1)
                return interaction.reply({
                    embeds: [hata("Yavaş ol!", `Bu komutu tekrar kullanmak için **${kalan}** saniye beklemelisin.`)],
                    ephemeral: true
                })
            }

            if (komut.cooldown) {
                client.cooldowns.set(`${interaction.user.id}-${interaction.commandName}`, Date.now() + (komut.cooldown * 1000))
                setTimeout(() => client.cooldowns.delete(`${interaction.user.id}-${interaction.commandName}`), komut.cooldown * 1000)
            }

            try {
                await komut.execute(interaction, client)
            } catch (err) {
                logger.error(`Komut hatası (${interaction.commandName}): ${err.message}`)
                const cevap = { embeds: [hata("Bir hata oluştu", "Komut çalıştırılırken bir sorun çıktı.")], ephemeral: true }
                if (interaction.replied || interaction.deferred) {
                    await interaction.followUp(cevap)
                } else {
                    await interaction.reply(cevap)
                }
            }
        }

        if (interaction.isButton()) {
            await ticketHandler.butonIsle(interaction, client)
        }

        if (interaction.isStringSelectMenu()) {
            await ticketHandler.menuIsle(interaction, client)
        }

        if (interaction.isModalSubmit()) {
            await ticketHandler.modalIsle(interaction, client)
        }
    }
}
