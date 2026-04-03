const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require("discord.js")
const Ticket = require("../../models/Ticket")
const Guild = require("../../models/Guild")
const config = require("../../config")

module.exports = {
    data: new SlashCommandBuilder()
        .setName("istatistik")
        .setDescription("Ticket istatistiklerini gösterir")
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),

    async execute(interaction, client) {
        await interaction.deferReply()

        const guildId = interaction.guild.id
        const toplam = await Ticket.countDocuments({ guildId })
        const acik = await Ticket.countDocuments({ guildId, status: "open" })
        const kapali = await Ticket.countDocuments({ guildId, status: "closed" })

        const bugun = new Date()
        bugun.setHours(0, 0, 0, 0)
        const bugunAcilan = await Ticket.countDocuments({ guildId, createdAt: { $gte: bugun } })

        const guildData = await Guild.findOne({ guildId })

        const embed = new EmbedBuilder()
            .setColor(config.colors.main)
            .setTitle("📊 Ticket İstatistikleri")
            .addFields(
                { name: "Toplam Ticket", value: `\`${toplam}\``, inline: true },
                { name: "Açık Ticket", value: `\`${acik}\``, inline: true },
                { name: "Kapalı Ticket", value: `\`${kapali}\``, inline: true },
                { name: "Bugün Açılan", value: `\`${bugunAcilan}\``, inline: true },
                { name: "Destek Rolleri", value: guildData?.supportRoles?.length ? guildData.supportRoles.map(r => `<@&${r}>`).join(", ") : "Yok", inline: true }
            )
            .setTimestamp()
            .setFooter({ text: `${interaction.guild.name} • v14 Tickets` })

        await interaction.editReply({ embeds: [embed] })
    }
}
