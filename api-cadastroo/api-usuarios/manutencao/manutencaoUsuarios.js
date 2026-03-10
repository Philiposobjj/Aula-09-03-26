const db = require("../config/db")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcryptjs")

// CADASTRO
exports.cadastrar = async (req,res)=>{

 const { nome, email, senha, tipo } = req.body

 const senhaCriptografada = await bcrypt.hash(senha,10)

 const sql = "INSERT INTO usuarios (nome,email,senha,tipo) VALUES (?,?,?,?)"

 db.query(sql,[nome,email,senhaCriptografada,tipo],(erro,result)=>{

  if(erro){
   return res.status(500).json(erro)
  }

  res.json({
   mensagem:"Usuário cadastrado"
  })

 })

}


// LOGIN
exports.login = (req,res)=>{

 const { email, senha } = req.body

 const sql = "SELECT * FROM usuarios WHERE email = ?"

 db.query(sql,[email], async (erro,result)=>{

  if(erro){
   return res.status(500).json(erro)
  }

  if(result.length === 0){
   return res.status(401).json({mensagem:"Usuário não encontrado"})
  }

  const usuario = result[0]

  const senhaValida = await bcrypt.compare(senha,usuario.senha)

  if(!senhaValida){
   return res.status(401).json({mensagem:"Senha inválida"})
  }

  const token = jwt.sign(
   { id: usuario.id, tipo: usuario.tipo },
   process.env.JWT_SECRET,
   { expiresIn:"1h" }
  )

  res.json({
   mensagem:"Login realizado",
   token: token
  })

 })

}


// LISTAR USUÁRIOS
exports.listarUsuarios = (req,res)=>{

 const sql = "SELECT id,nome,email,tipo FROM usuarios"

 db.query(sql,(erro,result)=>{

  if(erro){
   return res.status(500).json(erro)
  }

  res.json(result)

 })

}