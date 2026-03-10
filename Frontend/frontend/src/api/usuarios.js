import { api } from "./api"

export const cadastrarUsuario = async (form) => {

  const response = await api.post("/usuarios", form)

  return response.data
}

export const listarUsuarios = async () => {

  const response = await api.get("/usuarios")

  return response.data
}