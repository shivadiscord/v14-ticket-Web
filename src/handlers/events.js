const { readdirSync } = require("fs")
const { join } = require("path")
const logger = require("../utils/logger")

module.exports = (client) => {
    const dosyalar = readdirSync(join(__dirname, "../events")).filter(f => f.endsWith(".js"))

    for (const dosya of dosyalar) {
        const event = require(`../events/${dosya}`)

        if (event.once) {
            client.once(event.name, (...args) => event.execute(...args, client))
        } else {
            client.on(event.name, (...args) => event.execute(...args, client))
        }

        logger.info(`Event yüklendi: ${event.name}`)
    }

    logger.success(`Toplam ${dosyalar.length} event yüklendi`)
}
