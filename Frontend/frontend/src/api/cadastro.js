import { api } from "./api.js"

export const cadastroApi = async (form) => {

  try {

    const response = await api.post("/usuarios", form)

    return response.data

  } catch (error) {

    console.log(
      "Erro ao cadastrar usuário:",
      error.response?.data || error.message
    )

    throw error
  }

}