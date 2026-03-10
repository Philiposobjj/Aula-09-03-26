const express = require("express")
const cors = require("cors")
require("dotenv").config()

const rotas = require("../routes/rotas")

const app = express()

app.use(cors())
app.use(express.json())   // MUITO IMPORTANTE

app.use("/api", rotas)

app.listen(process.env.PORT, () => {
 console.log("Servidor rodando na porta " + process.env.PORT)
})