const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js")
const { ticketAc } = require("../../handlers/ticketHandler")

module.exports = {
    data: new SlashCommandBuilder()
        .setName("ticket")
        .setDescription("Yeni bir destek talebi açar")
        .addStringOption(o => o.setName("kategori").setDescription("Ticket kategorisi").setRequired(false)
            .addChoices(
                { name: "Genel Destek", value: "Genel Destek" },
                { name: "Teknik Sorun", value: "Teknik Sorun" },
                { name: "Şikayet", value: "Şikayet" },
                { name: "Öneri", value: "Öneri" },
                { name: "Diğer", value: "Diğer" }
            )),

    cooldown: 10,

    async execute(interaction, client) {
        const kategori = interaction.options.getString("kategori") || "Genel"
        await ticketAc(interaction, client, kategori)
    }
}
