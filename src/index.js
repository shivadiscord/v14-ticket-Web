const { Client, GatewayIntentBits, Partials, Collection, REST, Routes } = require("discord.js")
const mongoose = require("mongoose")
const { readdirSync } = require("fs")
const { join } = require("path")
const config = require("./config")
const logger = require("./utils/logger")

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMessageReactions,
        GatewayIntentBits.DirectMessages
    ],
    partials: [
        Partials.Channel,
        Partials.Message,
        Partials.Reaction
    ]
})

client.commands = new Collection()
client.cooldowns = new Collection()
client.config = config

const komutHandler = require("./handlers/commands")
const eventHandler = require("./handlers/events")

komutHandler(client)
eventHandler(client)

process.on("unhandledRejection", (err) => {
    logger.error("Yakalanmayan hata: " + err.message)
})

process.on("uncaughtException", (err) => {
    logger.error("Beklenmedik hata: " + err.message)
})

require("./panel/server")

async function komutlariYukle() {
    const komutlar = []
    const klasorler = readdirSync(join(__dirname, "commands"))
    for (const klasor of klasorler) {
        const dosyalar = readdirSync(join(__dirname, "commands", klasor)).filter(f => f.endsWith(".js"))
        for (const dosya of dosyalar) {
            const komut = require(join(__dirname, "commands", klasor, dosya))
            if (komut.data) {
                komutlar.push(komut.data.toJSON())
            }
        }
    }

    const rest = new REST({ version: "10" }).setToken(config.token)
    try {
        logger.info(`${komutlar.length} komut Discord'a yükleniyor...`)
        await rest.put(Routes.applicationGuildCommands(config.clientId, config.guildId), { body: komutlar })
        logger.success("Slash komutları başarıyla yüklendi!")
    } catch (err) {
        logger.error("Komutlar yüklenemedi: " + err.message)
    }
}


function baglan(deneme) {
    if (!deneme) deneme = 1
    mongoose.connect(config.mongoUri, { serverSelectionTimeoutMS: 5000 }).then(async () => {
        logger.success("MongoDB bağlantısı kuruldu")
        await komutlariYukle()
        client.login(config.token)
    }).catch(err => {
        logger.error(`MongoDB bağlanamadı (deneme ${deneme}): ${err.message}`)
        logger.warn("5 saniye sonra tekrar deneniyor...")
        setTimeout(() => baglan(deneme + 1), 5000)
    })
}

baglan()

module.exports = client

