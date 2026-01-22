export default function Login() {
  return (
    <main className="container mt-4">
      <h1>Iniciar Sesión</h1>
      <p>Accede al panel de administración de LevelUpGamer.</p>

      <form className="mt-4" style={{ maxWidth: "420px" }}>
        <div className="mb-3">
          <label className="form-label">Correo</label>
          <input
            type="email"
            className="form-control"
            placeholder="correo@ejemplo.com"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Contraseña</label>
          <input
            type="password"
            className="form-control"
            placeholder="********"
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Entrar
        </button>
      </form>
    </main>
  );
}
