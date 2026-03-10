const jwt = require("jsonwebtoken")

module.exports = (req,res,next)=>{

 const token = req.headers["authorization"]

 if(!token){
  return res.status(403).json({mensagem:"Token necessário"})
 }

 try{

  const decoded = jwt.verify(token,process.env.JWT_SECRET)

  req.usuario = decoded

  next()

 }catch(erro){

  return res.status(401).json({mensagem:"Token inválido"})

 }

}