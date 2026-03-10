import { BrowserRouter, Routes, Route } from "react-router-dom"

import Login from "./components/Login"
import Cadastro from "./components/Cadastro"
import Usuarios from "./components/Usuarios"

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/cadastro" element={<Cadastro />} />

        <Route path="/usuarios" element={<Usuarios />} />

      </Routes>

    </BrowserRouter>

  )

}

export default App