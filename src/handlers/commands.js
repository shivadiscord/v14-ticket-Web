const { readdirSync } = require("fs")
const { join } = require("path")
const logger = require("../utils/logger")

module.exports = (client) => {
    const klasorler = readdirSync(join(__dirname, "../commands"))

    for (const klasor of klasorler) {
        const dosyalar = readdirSync(join(__dirname, "../commands", klasor)).filter(f => f.endsWith(".js"))

        for (const dosya of dosyalar) {
            const komut = require(`../commands/${klasor}/${dosya}`)

            if (!komut.data || !komut.execute) {
                logger.warn(`${dosya} dosyasında data veya execute eksik, atlanıyor`)
                continue
            }

            client.commands.set(komut.data.name, komut)
            logger.info(`Komut yüklendi: /${komut.data.name}`)
        }
    }

    logger.success(`Toplam ${client.commands.size} komut yüklendi`)
}
