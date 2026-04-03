const express = require("express")
const session = require("express-session")
const passport = require("passport")
const { Strategy } = require("passport-discord")
const cors = require("cors")
const helmet = require("helmet")
const { join } = require("path")
const config = require("../config")
const logger = require("../utils/logger")

const indexRouter = require("./routes/index")
const authRouter = require("./routes/auth")
const apiRouter = require("./routes/api")

const app = express()

app.use(helmet({ contentSecurityPolicy: false }))
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static(join(__dirname, "public")))

app.use(session({
    secret: config.panel.secret,
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 * 24 * 7 }
}))

passport.use(new Strategy({
    clientID: config.clientId,
    clientSecret: config.clientSecret,
    callbackURL: config.panel.callback,
    scope: ["identify", "guilds"]
}, (accessToken, refreshToken, profile, done) => done(null, profile)))

passport.serializeUser((user, done) => done(null, user))
passport.deserializeUser((user, done) => done(null, user))

app.use(passport.initialize())
app.use(passport.session())

app.use("/", indexRouter)
app.use("/auth", authRouter)
app.use("/api", apiRouter)

app.use((req, res) => {
    res.status(404).json({ hata: "Sayfa bulunamadı" })
})

const PORT = config.panel.port || 3000
app.listen(PORT, () => {
    logger.success(`Web Panel açık: http://localhost:${PORT}`)
})

module.exports = app
