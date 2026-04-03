const chalk = require("chalk")
const moment = require("moment")

function zaman() {
    return moment().format("HH:mm:ss")
}

module.exports = {
    info: (msg) => console.log(chalk.gray(`[${zaman()}]`) + chalk.cyan(" [BİLGİ] ") + chalk.white(msg)),
    success: (msg) => console.log(chalk.gray(`[${zaman()}]`) + chalk.green(" [TAMAM] ") + chalk.white(msg)),
    error: (msg) => console.log(chalk.gray(`[${zaman()}]`) + chalk.red(" [HATA] ") + chalk.white(msg)),
    warn: (msg) => console.log(chalk.gray(`[${zaman()}]`) + chalk.yellow(" [UYARI] ") + chalk.white(msg)),
    debug: (msg) => console.log(chalk.gray(`[${zaman()}]`) + chalk.magenta(" [DEBUG] ") + chalk.white(msg)),
    ticket: (msg) => console.log(chalk.gray(`[${zaman()}]`) + chalk.blue(" [TİCKET] ") + chalk.white(msg))
}
