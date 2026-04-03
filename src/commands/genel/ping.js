const { SlashCommandBuilder, EmbedBuilder } = require("discord.js")
const config = require("../../config")

module.exports = {
    data: new SlashCommandBuilder()
        .setName("ping")
        .setDescription("Botun ping değerini gösterir"),

    cooldown: 5,

    async execute(interaction, client) {
        const msg = await interaction.reply({ content: "Hesaplanıyor...", fetchReply: true })
        const ping = msg.createdTimestamp - interaction.createdTimestamp

        const embed = new EmbedBuilder()
            .setColor(ping < 100 ? config.colors.success : ping < 300 ? config.colors.warn : config.colors.error)
            .setTitle("🏓 Pong!")
            .addFields(
                { name: "Gecikme", value: `\`${ping}ms\``, inline: true },
                { name: "API Ping", value: `\`${Math.round(client.ws.ping)}ms\``, inline: true }
            )
            .setTimestamp()

        await interaction.editReply({ content: null, embeds: [embed] })
    }
}
