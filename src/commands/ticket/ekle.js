const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js")
const Ticket = require("../../models/Ticket")
const Guild = require("../../models/Guild")
const { basarili, hata, bilgi } = require("../../utils/embed")

module.exports = {
    data: new SlashCommandBuilder()
        .setName("ekle")
        .setDescription("Tickete kullanıcı ekler")
        .addUserOption(o => o.setName("kullanici").setDescription("Eklenecek kullanıcı").setRequired(true)),

    async execute(interaction, client) {
        const hedef = interaction.options.getUser("kullanici")
        const ticketData = await Ticket.findOne({ channelId: interaction.channel.id, status: "open" })

        if (!ticketData) {
            return interaction.reply({ embeds: [hata("Hata", "Bu kanal bir ticket kanalı değil.")], ephemeral: true })
        }

        const ayarlar = await Guild.findOne({ guildId: interaction.guild.id })
        const destekRolu = ayarlar?.supportRoles?.some(r => interaction.member.roles.cache.has(r))

        if (ticketData.userId !== interaction.user.id && !destekRolu && !interaction.member.permissions.has(PermissionFlagsBits.ManageChannels)) {
            return interaction.reply({ embeds: [hata("Yetki Yok", "Bu işlem için yetkin yok.")], ephemeral: true })
        }

        if (ticketData.addedUsers.includes(hedef.id)) {
            return interaction.reply({ embeds: [hata("Zaten Var", "Bu kullanıcı zaten bu tickette.")], ephemeral: true })
        }

        await interaction.channel.permissionOverwrites.edit(hedef.id, {
            ViewChannel: true,
            SendMessages: true,
            AttachFiles: true
        })

        await Ticket.updateOne({ channelId: interaction.channel.id }, { $push: { addedUsers: hedef.id } })
        await interaction.reply({ embeds: [basarili("Kullanıcı Eklendi", `${hedef.toString()} tickete eklendi.`)] })
    }
}
