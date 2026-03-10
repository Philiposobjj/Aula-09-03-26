import { useState } from "react"
import { loginApi } from "../services/login"

const Login = () => {

  const [form, setForm] = useState({
    email: "",
    senha: ""
  })

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {

      const resposta = await loginApi(form)

      localStorage.setItem("token", resposta.token)

      alert("Login realizado com sucesso")

    } catch {

      alert("Erro no login")

    }
  }

  return (
    <div>

      <h2>Login</h2>

      <form onSubmit={handleSubmit}>

        <label>Email</label>
        <input
          type="text"
          name="email"
          value={form.email}
          onChange={handleChange}
        />

        <br />

        <label>Senha</label>
        <input
          type="password"
          name="senha"
          value={form.senha}
          onChange={handleChange}
        />

        <br />

        <button type="submit">
          Entrar
        </button>

      </form>

    </div>
  )
}

export default Login