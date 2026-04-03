const {
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle,
    ChannelType,
    PermissionFlagsBits,
    StringSelectMenuBuilder,
    ModalBuilder,
    TextInputBuilder,
    TextInputStyle,
    EmbedBuilder
} = require("discord.js")
const Ticket = require("../models/Ticket")
const Guild = require("../models/Guild")
const User = require("../models/User")
const { ticket, hata, basarili, bilgi } = require("../utils/embed")
const config = require("../config")
const logger = require("../utils/logger")

function ticketIdUret() {
    return Math.random().toString(36).substring(2, 8).toUpperCase()
}

async function ticketAc(interaction, client, kategori = "Genel") {
    await interaction.deferReply({ ephemeral: true })

    const guild = interaction.guild
    const uye = interaction.member
    const ayarlar = await Guild.findOne({ guildId: guild.id })

    if (!ayarlar || !ayarlar.ticketCategory) {
        return interaction.editReply({ embeds: [hata("Kurulum Yok", "Sunucuda ticket sistemi kurulmamış. `/kurulum` komutunu kullanın.")] })
    }

    const mevcutTicketler = await Ticket.find({ guildId: guild.id, userId: uye.id, status: "open" })
    if (mevcutTicketler.length >= config.ticket.maxTickets) {
        return interaction.editReply({ embeds: [hata("Limit Aşıldı", `Aynı anda en fazla **${config.ticket.maxTickets}** aktif ticketin olabilir.`)] })
    }

    const userData = await User.findOne({ userId: uye.id, guildId: guild.id })
    if (userData && userData.bannedFromTickets) {
        return interaction.editReply({ embeds: [hata("Yasaklandın", `Ticket sisteminden yasaklandın.\n**Sebep:** ${userData.banReason || "Belirtilmedi"}`)] })
    }

    const ticketId = ticketIdUret()

    const izinler = [
        { id: guild.id, deny: [PermissionFlagsBits.ViewChannel] },
        { id: uye.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.AttachFiles] }
    ]

    for (const rolId of (ayarlar.supportRoles || [])) {
        izinler.push({ id: rolId, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.ManageMessages] })
    }

    const kanal = await guild.channels.create({
        name: `ticket-${uye.user.username.toLowerCase().replace(/[^a-z0-9_-]/g, '')}`,
        type: ChannelType.GuildText,
        parent: ayarlar.ticketCategory,
        permissionOverwrites: izinler,
        topic: `Ticket sahibi: ${uye.user.tag} (${uye.id}) | Kategori: ${kategori}`
    })

    const ticketEmbed = ticket(uye.toString(), kategori, ticketId)

    const butonlar = new ActionRowBuilder().addComponents(
        new ButtonBuilder().setCustomId("ticket_kapat").setLabel("Ticketi Kapat").setEmoji(config.emojis.lock).setStyle(ButtonStyle.Danger),
        new ButtonBuilder().setCustomId("ticket_sahiplen").setLabel("Sahiplen").setEmoji(config.emojis.wave).setStyle(ButtonStyle.Primary),
        new ButtonBuilder().setCustomId("ticket_transkript").setLabel("Transkript Al").setEmoji(config.emojis.document).setStyle(ButtonStyle.Secondary)
    )

    await kanal.send({ content: `${uye.toString()} ${ayarlar.supportRoles.map(r => `<@&${r}>`).join(" ")}`, embeds: [ticketEmbed], components: [butonlar] })

    const yeniTicket = await Ticket.create({
        ticketId,
        channelId: kanal.id,
        guildId: guild.id,
        userId: uye.id,
        category: kategori
    })

    await Guild.updateOne({ guildId: guild.id }, { $inc: { totalTickets: 1 } })

    await User.findOneAndUpdate(
        { userId: uye.id, guildId: guild.id },
        { $inc: { totalTickets: 1 }, lastTicket: new Date() },
        { upsert: true }
    )

    if (ayarlar.logChannel) {
        const logKanal = guild.channels.cache.get(ayarlar.logChannel)
        if (logKanal) {
            const logEmbed = new EmbedBuilder()
                .setColor(config.colors.success)
                .setTitle("Yeni Ticket Açıldı")
                .addFields(
                    { name: "Ticket ID", value: `#${ticketId}`, inline: true },
                    { name: "Kullanıcı", value: `${uye.toString()} (${uye.id})`, inline: true },
                    { name: "Kategori", value: kategori, inline: true },
                    { name: "Kanal", value: kanal.toString(), inline: true }
                )
                .setTimestamp()
            logKanal.send({ embeds: [logEmbed] }).catch(() => {})
        }
    }

    logger.ticket(`Yeni ticket açıldı: #${ticketId} | ${uye.user.tag} | ${guild.name}`)

    await interaction.editReply({ embeds: [basarili("Ticket Açıldı", `Ticketin oluşturuldu: ${kanal.toString()}`)] })
}

async function butonIsle(interaction, client) {
    const { customId, guild, member } = interaction

    if (customId === "ticket_ac_panel") {
        return ticketAc(interaction, client)
    }

    if (customId === "ticket_kapat") {
        const ticket = await Ticket.findOne({ channelId: interaction.channel.id, status: "open" })
        if (!ticket) return interaction.reply({ embeds: [hata("Hata", "Bu ticket zaten kapalı.")], ephemeral: true })

        const ayarlar = await Guild.findOne({ guildId: guild.id })
        const destekRolu = ayarlar?.supportRoles?.some(r => member.roles.cache.has(r))
        
        if (ticket.userId !== member.id && !destekRolu && !member.permissions.has(PermissionFlagsBits.ManageChannels)) {
            return interaction.reply({ embeds: [hata("Yetki Yok", "Bu ticketi kapatma yetkin yok.")], ephemeral: true })
        }

        await interaction.deferReply()

        const kapanisEmbed = new EmbedBuilder()
            .setColor(config.colors.error)
            .setTitle(`${config.emojis.lock} Ticket Kapatılıyor`)
            .setDescription(`Bu ticket **${member.user.tag}** tarafından kapatıldı.\n${config.ticket.closeDelay / 1000} saniye içinde silinecek.`)
            .setTimestamp()

        await interaction.editReply({ embeds: [kapanisEmbed] })

        await Ticket.updateOne({ channelId: interaction.channel.id }, {
            status: "closed",
            closedAt: new Date(),
            closedBy: member.id
        })

        if (ayarlar?.logChannel) {
            const logKanal = guild.channels.cache.get(ayarlar.logChannel)
            if (logKanal) {
                const logEmbed = new EmbedBuilder()
                    .setColor(config.colors.error)
                    .setTitle("Ticket Kapatıldı")
                    .addFields(
                        { name: "Ticket ID", value: `#${ticket.ticketId}`, inline: true },
                        { name: "Kapatan", value: `${member.toString()}`, inline: true },
                        { name: "Kanal", value: interaction.channel.name, inline: true }
                    )
                    .setTimestamp()
                logKanal.send({ embeds: [logEmbed] }).catch(() => {})
            }
        }

        setTimeout(() => {
            interaction.channel.delete().catch(() => {})
        }, config.ticket.closeDelay)
    }

    if (customId === "ticket_sahiplen") {
        const ticketData = await Ticket.findOne({ channelId: interaction.channel.id, status: "open" })
        if (!ticketData) return interaction.reply({ embeds: [hata("Hata", "Aktif ticket bulunamadı.")], ephemeral: true })

        const ayarlar = await Guild.findOne({ guildId: guild.id })
        const destekRolu = ayarlar?.supportRoles?.some(r => member.roles.cache.has(r))
        if (!destekRolu && !member.permissions.has(PermissionFlagsBits.ManageChannels)) {
            return interaction.reply({ embeds: [hata("Yetki Yok", "Bu işlemi yapmak için destek rolüne sahip olmalısın.")], ephemeral: true })
        }

        await Ticket.updateOne({ channelId: interaction.channel.id }, { claimedBy: member.id })

        await interaction.reply({ embeds: [basarili("Ticket Sahiplenildi", `Bu ticket **${member.user.tag}** tarafından sahiplenildi.`)] })
    }

    if (customId === "ticket_transkript") {
        const ayarlar = await Guild.findOne({ guildId: guild.id })
        const destekRolu = ayarlar?.supportRoles?.some(r => member.roles.cache.has(r))
        if (!destekRolu && !member.permissions.has(PermissionFlagsBits.ManageChannels)) {
            return interaction.reply({ embeds: [hata("Yetki Yok", "Transkript almak için yetkin yok.")], ephemeral: true })
        }

        await interaction.deferReply({ ephemeral: true })

        const mesajlar = await interaction.channel.messages.fetch({ limit: 100 })
        
        let icerik = `<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ticket Transkripti - ${interaction.channel.name}</title>
    ${require("../utils/transkriptCss")}
</head>
<body>
    <div class="transkript-container">
        <div class="header">
            <h1>${config.emojis.document} Ticket Transkripti</h1>
            <div class="header-info">
                Kanal: ${interaction.channel.name} <br>
                Tarih: ${new Date().toLocaleString("tr-TR")}
            </div>
        </div>
`;

        mesajlar.reverse().forEach(m => {
            const avatarUrl = m.author.displayAvatarURL({ dynamic: true, format: "png", size: 64 }) || "https://cdn.discordapp.com/embed/avatars/0.png";
            let messageContent = m.content ? m.content.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;") : "";
            
            if (m.attachments.size > 0) {
               messageContent += "\n*[Ek Dosya Mevcut]*";
            }
            if (m.embeds.length > 0) {
               messageContent += "\n*[Embed Mevcut]*";
            }

            icerik += `
        <div class="message">
            <div class="avatar">
                <img src="${avatarUrl}" alt="${m.author.username}">
            </div>
            <div class="message-content">
                <div class="message-header">
                    <span class="username">${m.author.tag}</span>
                    <span class="timestamp">${new Date(m.createdTimestamp).toLocaleString("tr-TR")}</span>
                </div>
                <div class="text">${messageContent}</div>
            </div>
        </div>
`;
        });

        icerik += `
    </div>
</body>
</html>`;

        const { AttachmentBuilder } = require("discord.js")
        const dosya = Buffer.from(icerik, "utf-8")
        const ek = new AttachmentBuilder(dosya, { name: `transkript-${interaction.channel.name}.html` })

        await interaction.editReply({ embeds: [basarili("Transkript Alındı", "Transkript dosyası (HTML) oluşturuldu.")], files: [ek] })
    }
}

async function menuIsle(interaction, client) {
    if (interaction.customId === "ticket_kategori_sec") {
        const kategori = interaction.values[0]
        await ticketAc(interaction, client, kategori)
    }
}

async function modalIsle(interaction, client) {
    // ileride kullanım için
}

module.exports = { ticketAc, butonIsle, menuIsle, modalIsle }
