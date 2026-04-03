const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js")
const Ticket = require("../../models/Ticket")
const Guild = require("../../models/Guild")
const { basarili, hata } = require("../../utils/embed")

module.exports = {
    data: new SlashCommandBuilder()
        .setName("cikar")
        .setDescription("Ticketten kullanıcı çıkarır")
        .addUserOption(o => o.setName("kullanici").setDescription("Çıkarılacak kullanıcı").setRequired(true)),

    async execute(interaction, client) {
        const hedef = interaction.options.getUser("kullanici")
        const ticketData = await Ticket.findOne({ channelId: interaction.channel.id, status: "open" })

        if (!ticketData) return interaction.reply({ embeds: [hata("Hata", "Bu kanal bir ticket kanalı değil.")], ephemeral: true })

        const ayarlar = await Guild.findOne({ guildId: interaction.guild.id })
        const destekRolu = ayarlar?.supportRoles?.some(r => interaction.member.roles.cache.has(r))

        if (!destekRolu && !interaction.member.permissions.has(PermissionFlagsBits.ManageChannels)) {
            return interaction.reply({ embeds: [hata("Yetki Yok", "Bu işlem için yetkin yok.")], ephemeral: true })
        }

        if (hedef.id === ticketData.userId) {
            return interaction.reply({ embeds: [hata("Hata", "Ticket sahibini çıkaramazsın.")], ephemeral: true })
        }

        await interaction.channel.permissionOverwrites.delete(hedef.id)
        await Ticket.updateOne({ channelId: interaction.channel.id }, { $pull: { addedUsers: hedef.id } })
        await interaction.reply({ embeds: [basarili("Kullanıcı Çıkarıldı", `${hedef.toString()} ticketten çıkarıldı.`)] })
    }
}
