const { REST, Routes } = require("discord.js")
const { readdirSync } = require("fs")
const { join } = require("path")
const config = require("./src/config")

const komutlar = []

const klasorler = readdirSync(join(__dirname, "src/commands"))
for (const klasor of klasorler) {
    const dosyalar = readdirSync(join(__dirname, "src/commands", klasor)).filter(f => f.endsWith(".js"))
    for (const dosya of dosyalar) {
        const komut = require(join(__dirname, "src/commands", klasor, dosya))
        if (komut.data) {
            komutlar.push(komut.data.toJSON())
            console.log(`Eklendi: /${komut.data.name}`)
        }
    }
}

const rest = new REST({ version: "10" }).setToken(config.token)

;(async () => {
    try {
        console.log(`\n${komutlar.length} komut Discord'a yükleniyor...\n`)
        await rest.put(Routes.applicationGuildCommands(config.clientId, config.guildId), { body: komutlar })
        console.log("Komutlar başarıyla yüklendi!")
    } catch (err) {
        console.error("Komutlar yüklenemedi:", err.message)
    }
})()
