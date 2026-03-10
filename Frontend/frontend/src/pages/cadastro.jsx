import { useState } from "react"
import { cadastrarUsuario } from "../services/usuarios"

const Cadastro = () => {

  const [form, setForm] = useState({
    nome: "",
    email: "",
    senha: "",
    tipo_usuario: "usuario"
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

      await cadastrarUsuario(form)

      alert("Usuário cadastrado com sucesso")

    } catch {

      alert("Erro ao cadastrar usuário")

    }

  }

  return (

    <div>

      <h2>Cadastro</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="nome"
          placeholder="Nome"
          value={form.nome}
          onChange={handleChange}
        />

        <br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <br />

        <input
          type="password"
          name="senha"
          placeholder="Senha"
          value={form.senha}
          onChange={handleChange}
        />

        <br />

        <select
          name="tipo_usuario"
          value={form.tipo_usuario}
          onChange={handleChange}
        >
          <option value="usuario">Usuário</option>
          <option value="admin">Administrador</option>
        </select>

        <br />

        <button type="submit">
          Cadastrar
        </button>

      </form>

    </div>

  )

}

export default Cadastro