import { useState, useEffect } from 'react'

const API_URL = 'http://localhost:8080/api/user'

function App() {
  const [users, setUsers] = useState([])
  const [form, setForm] = useState({
    name: '',
    lastName: '',
    email: '',
    password: '',
    phone: ''
  })

  const fetchUsers = async () => {
    try {
      const response = await fetch(API_URL)
      const data = await response.json()
      setUsers(data)
    } catch (error) {
      console.error('Error al obtener usuarios:', error)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      setForm({ name: '', lastName: '', email: '', password: '', phone: '' })
      fetchUsers()
    } catch (error) {
      console.error('Error al guardar usuario:', error)
    }
  }

  return (
    <div className="container-fluid px-4 py-4" style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      {/* Header */}
      <div className="row mb-4">
        <div className="col-12">
          <h1 className="text-center text-primary">Gestión de Usuarios</h1>
          <hr />
        </div>
      </div>

      <div className="row g-4" style={{ minHeight: 'calc(100vh - 150px)' }}>
        {/* Formulario */}
        <div className="col-12 col-lg-4">
          <div className="card shadow h-100">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">Nuevo Usuario</h5>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Nombre</label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    name="name"
                    placeholder="Ingrese nombre"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Apellido</label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    name="lastName"
                    placeholder="Ingrese apellido"
                    value={form.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control form-control-lg"
                    name="email"
                    placeholder="ejemplo@correo.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Contraseña</label>
                  <input
                    type="password"
                    className="form-control form-control-lg"
                    name="password"
                    placeholder="********"
                    value={form.password}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="form-label">Teléfono</label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    name="phone"
                    placeholder="Ingrese teléfono"
                    value={form.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary btn-lg w-100">
                  Guardar Usuario
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Tabla de usuarios */}
        <div className="col-12 col-lg-8">
          <div className="card shadow h-100">
            <div className="card-header bg-success text-white d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Usuarios Registrados</h5>
              <span className="badge bg-light text-dark fs-6">
                Total: {users.length}
              </span>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-striped table-hover table-bordered">
                  <thead className="table-dark">
                    <tr>
                      <th className="text-center" style={{ width: '100px' }}>ID</th>
                      <th>Nombre</th>
                      <th>Apellido</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.length > 0 ? (
                      users.map((user) => (
                        <tr key={user.id}>
                          <td className="text-center">{user.id}</td>
                          <td>{user.name}</td>
                          <td>{user.lastName}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="3" className="text-center text-muted py-5">
                          <h5>No hay usuarios registrados</h5>
                          <p>Agregue un usuario usando el formulario</p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
