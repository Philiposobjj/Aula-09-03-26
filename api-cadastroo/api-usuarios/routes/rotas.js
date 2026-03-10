const express = require("express")
const router = express.Router()

const usuarios = require("../manutencao/manutencaoUsuarios")
const auth = require("../middlewares/auth")

router.post("/cadastro", usuarios.cadastrar)
router.post("/login", usuarios.login)

router.get("/usuarios", auth, usuarios.listarUsuarios)

module.exports = router