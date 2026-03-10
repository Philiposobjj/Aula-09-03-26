import { useEffect, useState } from "react"
import { listarUsuarios } from "../services/usuarios"

const Usuarios = () => {

  const [usuarios, setUsuarios] = useState([])

  useEffect(() => {

    carregarUsuarios()

  }, [])

  const carregarUsuarios = async () => {

    try {

      const data = await listarUsuarios()

      setUsuarios(data)

    } catch {

      alert("Erro ao buscar usuários")

    }

  }

  return (

    <div>

      <h2>Usuários</h2>

      <ul>

        {usuarios.map((user) => (

          <li key={user.id}>
            {user.nome} - {user.email}
          </li>

        ))}

      </ul>

    </div>

  )

}

export default Usuarios