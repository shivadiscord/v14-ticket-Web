const { EmbedBuilder } = require("discord.js")
const config = require("../config")

function basarili(baslik, aciklama, footer) {
    const embed = new EmbedBuilder()
        .setColor(config.colors.success)
        .setTitle(`${config.emojis.check} ${baslik}`)
        .setDescription(aciklama)
        .setTimestamp()

    if (footer) embed.setFooter({ text: footer })
    return embed
}

function hata(baslik, aciklama) {
    return new EmbedBuilder()
        .setColor(config.colors.error)
        .setTitle(`${config.emojis.cross} ${baslik}`)
        .setDescription(aciklama)
        .setTimestamp()
}

function bilgi(baslik, aciklama, thumbnail) {
    const embed = new EmbedBuilder()
        .setColor(config.colors.main)
        .setTitle(baslik)
        .setDescription(aciklama)
        .setTimestamp()

    if (thumbnail) embed.setThumbnail(thumbnail)
    return embed
}

function uyari(baslik, aciklama) {
    return new EmbedBuilder()
        .setColor(config.colors.warn)
        .setTitle(`${config.emojis.warn} ${baslik}`)
        .setDescription(aciklama)
        .setTimestamp()
}

function ticket(kullanici, category, id) {
    return new EmbedBuilder()
        .setColor(config.colors.main)
        .setTitle(`${config.emojis.ticket} Ticket Açıldı`)
        .setDescription([
            `**Kullanıcı:** ${kullanici}`,
            `**Kategori:** ${category}`,
            `**Ticket ID:** #${id}`,
            ``,
            `Destek ekibimiz en kısa sürede ilgilenecektir.`,
            `Kapatmak için \`/kapat\` komutunu kullanın.`
        ].join("\n"))
        .setTimestamp()
        .setFooter({ text: "v14 Tickets • Destek Sistemi" })
}

module.exports = { basarili, hata, bilgi, uyari, ticket }
