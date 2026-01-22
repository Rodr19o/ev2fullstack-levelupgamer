import { useState } from "react";

const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const isPhone = (v) => !v || /^\+?\d{7,15}$/.test(v);

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "El nombre es obligatorio";
    if (!form.email.trim()) newErrors.email = "El correo es obligatorio";
    else if (!isEmail(form.email))
      newErrors.email = "Formato de correo inválido";

    if (!isPhone(form.phone))
      newErrors.phone = "Teléfono inválido (7–15 dígitos)";

    if (!form.message.trim())
      newErrors.message = "El mensaje es obligatorio";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    console.log("Consulta enviada:", form);
    setSuccess(true);

    setForm({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  return (
    <main className="container mt-4">
      <h1>Contacto</h1>

      <p>
        ¿Tienes dudas sobre nuestros productos o necesitas asesoría? Escríbenos
        y te responderemos a la brevedad.
      </p>

      {success && (
        <div className="alert alert-success">
          ¡Tu mensaje fue enviado correctamente!
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label className="form-label">Nombre</label>
          <input
            className={`form-control ${errors.name ? "is-invalid" : ""}`}
            name="name"
            value={form.name}
            onChange={handleChange}
          />
          {errors.name && (
            <div className="invalid-feedback">{errors.name}</div>
          )}
        </div>

        <div className="mb-3">
          <label className="form-label">Correo electrónico</label>
          <input
            className={`form-control ${errors.email ? "is-invalid" : ""}`}
            name="email"
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && (
            <div className="invalid-feedback">{errors.email}</div>
          )}
        </div>

        <div className="mb-3">
          <label className="form-label">Teléfono (opcional)</label>
          <input
            className={`form-control ${errors.phone ? "is-invalid" : ""}`}
            name="phone"
            value={form.phone}
            onChange={handleChange}
          />
          {errors.phone && (
            <div className="invalid-feedback">{errors.phone}</div>
          )}
        </div>

        <div className="mb-3">
          <label className="form-label">Mensaje</label>
          <textarea
            className={`form-control ${errors.message ? "is-invalid" : ""}`}
            name="message"
            rows="4"
            value={form.message}
            onChange={handleChange}
          />
          {errors.message && (
            <div className="invalid-feedback">{errors.message}</div>
          )}
        </div>

        <button className="btn btn-primary">Enviar consulta</button>
      </form>
    </main>
  );
}

