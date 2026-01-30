import { useEffect, useState } from 'react';
import './App.css';

const API = 'http://localhost:3000/api/clientes';
const CLIENTES_POR_PAGINA = 5;

function App() {
  const [clientes, setClientes] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [pagina, setPagina] = useState(1);

  const [form, setForm] = useState({
    nombre: '',
    documento: '',
    correo: ''
  });

  const [errores, setErrores] = useState({});
  const [editId, setEditId] = useState(null);
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');

  /* =======================
     CARGA DE CLIENTES
  ======================= */
  const cargarClientes = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setClientes(data);
  };

  useEffect(() => {
    cargarClientes();
  }, []);

  /* =======================
     VALIDACIONES
  ======================= */
  const validarCampo = (campo, valor) => {
    switch (campo) {
      case 'nombre':
        if (valor.trim().length < 3) return 'Mínimo 3 caracteres';
        break;
      case 'documento':
        if (!/^\d{6,}$/.test(valor)) return 'Solo números, mínimo 6 dígitos';
        break;
      case 'correo':
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor))
          return 'Correo inválido';
        break;
      default:
        break;
    }
    return '';
  };

  const validarFormulario = () => {
    if (form.nombre.trim().length < 3)
      return 'El nombre debe tener al menos 3 caracteres';

    if (!/^\d{6,}$/.test(form.documento))
      return 'El documento debe tener solo números y mínimo 6 dígitos';

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo))
      return 'El correo no tiene un formato válido';

    return null;
  };

  const formularioInvalido = Object.values(errores).some(e => e);

  /* =======================
     HANDLERS
  ======================= */
  const manejarCambio = (e) => {
    const { name, value } = e.target;

    setForm(prev => ({ ...prev, [name]: value }));

    const errorCampo = validarCampo(name, value);
    setErrores(prev => ({ ...prev, [name]: errorCampo }));
  };

  const limpiarFormulario = () => {
    setForm({ nombre: '', documento: '', correo: '' });
    setErrores({});
    setEditId(null);
  };

  /* =======================
     CRUD
  ======================= */
  const crearCliente = async () => {
    const errorValidacion = validarFormulario();
    if (errorValidacion) {
      setError(errorValidacion);
      setMensaje('');
      return;
    }

    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      if (!res.ok) throw new Error();

      setMensaje('Cliente creado correctamente');
      setError('');
      limpiarFormulario();
      cargarClientes();
    } catch {
      setError('Error al crear cliente (documento duplicado o datos inválidos)');
    }
  };

  const prepararEdicion = (cliente) => {
    setForm({
      nombre: cliente.nombre,
      documento: cliente.documento,
      correo: cliente.correo
    });
    setEditId(cliente.id);
    setMensaje('');
    setError('');
  };

  const actualizarCliente = async () => {
    const errorValidacion = validarFormulario();
    if (errorValidacion) {
      setError(errorValidacion);
      setMensaje('');
      return;
    }

    if (!window.confirm('¿Deseas actualizar este cliente?')) return;

    try {
      const res = await fetch(`${API}/${editId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      if (!res.ok) throw new Error();

      setMensaje('Cliente actualizado correctamente');
      setError('');
      limpiarFormulario();
      cargarClientes();
    } catch {
      setError('Error al actualizar cliente');
    }
  };

  const eliminarCliente = async (id) => {
    if (!window.confirm('¿Seguro que deseas eliminar este cliente?')) return;

    await fetch(`${API}/${id}`, { method: 'DELETE' });
    setMensaje('Cliente eliminado');
    setError('');
    cargarClientes();
  };

  /* =======================
     FILTRO Y PAGINACIÓN
  ======================= */
  const clientesFiltrados = clientes.filter(c =>
    c.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    c.documento.includes(busqueda) ||
    c.correo.toLowerCase().includes(busqueda.toLowerCase())
  );

  const inicio = (pagina - 1) * CLIENTES_POR_PAGINA;
  const clientesPaginados = clientesFiltrados.slice(
    inicio,
    inicio + CLIENTES_POR_PAGINA
  );
  const totalPaginas = Math.ceil(clientesFiltrados.length / CLIENTES_POR_PAGINA);

  /* =======================
     RENDER
  ======================= */
  return (
    <div className="container">
      <h1>Gestión de Clientes</h1>

      <div className="card">
        <h3>{editId ? 'Editar Cliente' : 'Nuevo Cliente'}</h3>

        <input
          name="nombre"
          placeholder="Nombre"
          value={form.nombre}
          onChange={manejarCambio}
        />
        {errores.nombre && <small className="error">{errores.nombre}</small>}

        <input
          name="documento"
          placeholder="Documento"
          value={form.documento}
          onChange={manejarCambio}
        />
        {errores.documento && <small className="error">{errores.documento}</small>}

        <input
          name="correo"
          placeholder="Correo"
          value={form.correo}
          onChange={manejarCambio}
        />
        {errores.correo && <small className="error">{errores.correo}</small>}

        {editId ? (
          <button className="btn warning" onClick={actualizarCliente}>
            Actualizar
          </button>
        ) : (
          <button
            className="btn primary"
            onClick={crearCliente}
            disabled={formularioInvalido}
          >
            Crear
          </button>
        )}

        {editId && (
          <button className="btn secondary" onClick={limpiarFormulario}>
            Cancelar
          </button>
        )}

        {mensaje && <p className="success">{mensaje}</p>}
        {error && <p className="error">{error}</p>}
      </div>

      <div className="card">
        <h3>Listado de Clientes</h3>

        <input
          placeholder="🔍 Buscar por nombre, documento o correo"
          value={busqueda}
          onChange={(e) => {
            setBusqueda(e.target.value);
            setPagina(1);
          }}
        />

        {clientesFiltrados.length === 0 && (
          <div className="empty-state">
            <p>📭 No hay clientes que mostrar</p>
          </div>
        )}

        <ul>
          {clientesPaginados.map(c => (
            <li key={c.id} className="cliente-item">

              <span>
                <strong>{c.nombre}</strong>
                <span className="badge">Activo</span>
                <br />
                <small>{c.documento} — {c.correo}</small>
              </span>

              <div>
                <button className="btn small" onClick={() => prepararEdicion(c)}>
                  ✏️ Editar
                </button>
                <button
                  className="btn danger small"
                  onClick={() => eliminarCliente(c.id)}
                >
                  🗑️ Eliminar
                </button>
              </div>
            </li>
          ))}
        </ul>

        <div style={{ marginTop: '10px' }}>
          <button
            className="btn small"
            disabled={pagina === 1}
            onClick={() => setPagina(pagina - 1)}
          >
            Anterior
          </button>

          <span> Página {pagina} de {totalPaginas} </span>

          <button
            className="btn small"
            disabled={pagina === totalPaginas}
            onClick={() => setPagina(pagina + 1)}
          >
            Siguiente
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;