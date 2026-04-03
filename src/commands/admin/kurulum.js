const { SlashCommandBuilder, ChannelType, PermissionFlagsBits, ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder, StringSelectMenuBuilder } = require("discord.js")
const Guild = require("../../models/Guild")
const { basarili, hata } = require("../../utils/embed")
const config = require("../../config")

module.exports = {
    data: new SlashCommandBuilder()
        .setName("kurulum")
        .setDescription("Ticket sistemini sunucuya kurar")
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .addChannelOption(o => o.setName("kanal").setDescription("Ticket panelinin gönderileceği kanal").addChannelTypes(ChannelType.GuildText).setRequired(true))
        .addChannelOption(o => o.setName("log").setDescription("Log kanalı").addChannelTypes(ChannelType.GuildText).setRequired(false))
        .addChannelOption(o => o.setName("transkript").setDescription("Transkript kanalı").addChannelTypes(ChannelType.GuildText).setRequired(false))
        .addRoleOption(o => o.setName("rol").setDescription("Destek ekibi rolü").setRequired(false)),

    async execute(interaction, client) {
        const panel = interaction.options.getChannel("kanal")
        const log = interaction.options.getChannel("log")
        const transkript = interaction.options.getChannel("transkript")
        const destekRol = interaction.options.getRole("rol")

        await interaction.deferReply({ ephemeral: true })

        let kategori = panel.parentId
        if (!kategori) {
            const yeniKategori = await interaction.guild.channels.create({
                name: "🎫 Tickets",
                type: ChannelType.GuildCategory,
                permissionOverwrites: [{ id: interaction.guild.id, deny: [PermissionFlagsBits.ViewChannel] }]
            })
            kategori = yeniKategori.id
        }

        await Guild.findOneAndUpdate(
            { guildId: interaction.guild.id },
            {
                ticketCategory: kategori,
                logChannel: log?.id || null,
                transcriptChannel: transkript?.id || null,
                supportRoles: destekRol ? [destekRol.id] : []
            },
            { upsert: true }
        )

        const panelEmbed = new EmbedBuilder()
            .setColor(config.colors.main)
            .setTitle(`${config.emojis.ticket} Destek Merkezi`)
            .setDescription([
                "Herhangi bir konuda yardıma mı ihtiyacın var?",
                "Aşağıdaki butona tıklayarak destek talebi oluşturabilirsin.",
                "",
                "**Ne zaman ticket açmalısın?**",
                "• Teknik bir sorunun varsa",
                "• Bir şikayet iletmek istiyorsan",
                "• Sunucu hakkında öneride bulunmak istiyorsan",
                "• Diğer konular için"
            ].join("\n"))
            .setTimestamp()
            .setFooter({ text: `${interaction.guild.name} • Destek Sistemi` })

        const buton = new ActionRowBuilder().addComponents(
            new StringSelectMenuBuilder()
                .setCustomId("ticket_kategori_sec")
                .setPlaceholder("Destek almak istediğiniz konuyu seçin")
                .addOptions([
                    { label: "Kod", description: "Kod ile ilgili destek alın", emoji: config.emojis.code, value: "Kod" },
                    { label: "Yardım", description: "Genel konularda yardım alın", emoji: config.emojis.help, value: "Yardım" },
                    { label: "Kod Hatası", description: "Hatalı kodlar hakkında yardım", emoji: config.emojis.warn, value: "Kod Hatası" },
                    { label: "Diğer", description: "Diğer konularda destek", emoji: config.emojis.other, value: "Diğer" }
                ])
        )

        await panel.send({ embeds: [panelEmbed], components: [buton] })
        await interaction.editReply({ embeds: [basarili("Kurulum Tamamlandı", `Panel ${panel.toString()} kanalına gönderildi.`)] })
    }
}
