import { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import './Contact.css';

const validationSchema = Yup.object({
  nombre: Yup.string()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .required('El nombre es obligatorio'),
  apellido: Yup.string()
    .min(2, 'El apellido debe tener al menos 2 caracteres')
    .required('El apellido es obligatorio'),
  email: Yup.string()
    .email('Ingresá un email válido')
    .required('El email es obligatorio'),
  asunto: Yup.string()
    .min(10, 'El asunto debe tener al menos 10 caracteres')
    .required('El asunto es obligatorio'),
});

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const formik = useFormik({
    initialValues: {
      nombre: '',
      apellido: '',
      email: '',
      asunto: '',
    },
    validationSchema,
    onSubmit: () => {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        formik.resetForm();
      }, 5000);
    },
  });

  return (
    <main className="contact-page">
      <section className="contact-section">
        <div className="container">
          <h1 className="section-title text-center">
            Contacta<span className="text-accent">nos</span>
          </h1>
          <p className="section-subtitle text-center">
            ¿Tenés alguna consulta? Escribinos y te respondemos a la brevedad.
          </p>

          {!submitted ? (
            <form className="contacto__form" onSubmit={formik.handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="nombre">Nombre *</label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  placeholder="Tu nombre"
                  autoComplete="given-name"
                  value={formik.values.nombre}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className={formik.touched.nombre && formik.errors.nombre ? 'error' : ''}
                />
                <span className="form-error">
                  {formik.touched.nombre && formik.errors.nombre ? formik.errors.nombre : ''}
                </span>
              </div>

              <div className="form-group">
                <label htmlFor="apellido">Apellido *</label>
                <input
                  type="text"
                  id="apellido"
                  name="apellido"
                  placeholder="Tu apellido"
                  autoComplete="family-name"
                  value={formik.values.apellido}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className={formik.touched.apellido && formik.errors.apellido ? 'error' : ''}
                />
                <span className="form-error">
                  {formik.touched.apellido && formik.errors.apellido ? formik.errors.apellido : ''}
                </span>
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="tu@email.com"
                  autoComplete="email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className={formik.touched.email && formik.errors.email ? 'error' : ''}
                />
                <span className="form-error">
                  {formik.touched.email && formik.errors.email ? formik.errors.email : ''}
                </span>
              </div>

              <div className="form-group full-width">
                <label htmlFor="asunto">Asunto / Mensaje *</label>
                <textarea
                  id="asunto"
                  name="asunto"
                  rows="5"
                  placeholder="Escribí tu mensaje..."
                  value={formik.values.asunto}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className={formik.touched.asunto && formik.errors.asunto ? 'error' : ''}
                />
                <span className="form-error">
                  {formik.touched.asunto && formik.errors.asunto ? formik.errors.asunto : ''}
                </span>
              </div>

              <button type="submit" className="form-submit">
                Enviar Mensaje
              </button>
            </form>
          ) : (
            <div className="form-success show">
              <span className="success-icon">✅</span>
              <p>¡Mensaje enviado con éxito! Te responderemos a la brevedad.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default Contact;
