const API_URL = "http://localhost:3000/api"

// função genérica para fazer requisições
async function request(endpoint, method = "GET", body = null){

 const token = localStorage.getItem("token")

 const options = {
  method,
  headers:{
   "Content-Type":"application/json",
   Authorization: token
  }
 }

 if(body){
  options.body = JSON.stringify(body)
 }

 const resposta = await fetch(`${API_URL}${endpoint}`, options)

 return resposta.json()

}

// LOGIN
export function login(dados){
 return request("/login","POST",dados)
}

// CADASTRO
export function cadastrarUsuario(dados){
 return request("/cadastro","POST",dados)
}

// LISTAR USUARIOS
export function listarUsuarios(){
 return request("/usuarios")
}