"use client";

import { useRef, useState } from "react";
import { FiCheckCircle } from "react-icons/fi";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import styles from "./Contact.module.css";

const initialValues = { name: "", email: "", message: "" };

export default function Contact() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [submitError, setSubmitError] = useState("");
  const fieldRefs = useRef({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));

    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: undefined }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    const name = values.name.trim();
    const email = values.email.trim();
    const message = values.message.trim();

    if (!name) {
      nextErrors.name = "Escribe tu nombre.";
    } else if (name.length < 2) {
      nextErrors.name = "El nombre es demasiado corto.";
    }

    if (!email) {
      nextErrors.email = "Escribe tu correo electrónico.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      nextErrors.email = "Revisa el formato del correo electrónico.";
    }

    if (!message) {
      nextErrors.message = "Cuéntanos brevemente qué necesitas.";
    } else if (message.length < 15) {
      nextErrors.message = "Añade algo más de detalle (mínimo 15 caracteres).";
    }

    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (status === "sending") return;

    const nextErrors = validate();
    setErrors(nextErrors);
    setSubmitError("");

    const firstError = ["name", "email", "message"].find(
      (field) => nextErrors[field]
    );

    if (firstError) {
      fieldRefs.current[firstError]?.focus();
      return;
    }

    setStatus("sending");

    try {
      const response = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (data.errors) {
          setErrors((current) => ({ ...current, ...data.errors }));
          const firstServerError = ["name", "email", "message"].find(
            (field) => data.errors[field]
          );
          if (firstServerError) {
            fieldRefs.current[firstServerError]?.focus();
          }
        }

        setSubmitError(
          data.message || "No hemos podido enviar el mensaje. Inténtalo de nuevo."
        );
        setStatus("idle");
        return;
      }

      setStatus("success");
    } catch {
      setSubmitError(
        "No hemos podido conectar con el servidor. Inténtalo de nuevo."
      );
      setStatus("idle");
    }
  };

  return (
    <section
      className={styles.section}
      id="contacto"
      aria-labelledby="contact-title"
    >
      <div className="container">
        <Reveal className={styles.head}>
          <p className={styles.eyebrow}>Contacto</p>
          <h2 id="contact-title" className={styles.title}>
            ¿Hacemos algo memorable?
          </h2>
          <p className={styles.lead}>
            Cuéntanos qué tienes en mente. Te responderemos con una propuesta
            clara para empezar.
          </p>
        </Reveal>

        <Reveal className={styles.formWrap} delay={0.08} distance={16}>
          {status === "success" ? (
            <div className={styles.success} role="status" aria-live="polite">
              <span className={styles.successIcon} aria-hidden="true">
                <FiCheckCircle />
              </span>
              <h3 className={styles.successTitle}>
                Gracias{values.name ? `, ${values.name.trim()}` : ""}.
              </h3>
              <p className={styles.successText}>
                Hemos recibido tu mensaje. Revisaremos los detalles y te
                responderemos con los siguientes pasos.
              </p>
              <button
                type="button"
                className={styles.reset}
                onClick={() => {
                  setValues(initialValues);
                  setErrors({});
                  setSubmitError("");
                  setStatus("idle");
                }}
              >
                Enviar otro mensaje
              </button>
            </div>
          ) : (
            <form
              className={styles.form}
              onSubmit={handleSubmit}
              noValidate
              aria-busy={status === "sending"}
            >
              <div className={styles.field}>
                <label className={styles.label} htmlFor="name">
                  Nombre
                </label>
                <input
                  ref={(node) => {
                    fieldRefs.current.name = node;
                  }}
                  className={styles.input}
                  id="name"
                  name="name"
                  type="text"
                  value={values.name}
                  onChange={handleChange}
                  placeholder="Tu nombre"
                  autoComplete="name"
                  aria-required="true"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                {errors.name && (
                  <p className={styles.error} id="name-error" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="email">
                  Correo electrónico
                </label>
                <input
                  ref={(node) => {
                    fieldRefs.current.email = node;
                  }}
                  className={styles.input}
                  id="email"
                  name="email"
                  type="email"
                  value={values.email}
                  onChange={handleChange}
                  placeholder="nombre@empresa.com"
                  autoComplete="email"
                  aria-required="true"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email && (
                  <p className={styles.error} id="email-error" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className={`${styles.field} ${styles.full}`}>
                <label className={styles.label} htmlFor="message">
                  Cuéntanos sobre tu proyecto
                </label>
                <textarea
                  ref={(node) => {
                    fieldRefs.current.message = node;
                  }}
                  className={styles.textarea}
                  id="message"
                  name="message"
                  value={values.message}
                  onChange={handleChange}
                  placeholder="Qué necesitas, en qué punto estás y qué te gustaría conseguir."
                  rows={5}
                  aria-required="true"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                {errors.message && (
                  <p className={styles.error} id="message-error" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              {submitError && (
                <p className={styles.submitError} role="alert">
                  {submitError}
                </p>
              )}

              <div className={styles.actions}>
                <p className={styles.note}>
                  Sin compromiso. Solo usaremos tus datos para responder a tu
                  mensaje.
                </p>
                <Button type="submit" disabled={status === "sending"}>
                  {status === "sending" ? "Enviando…" : "Enviar mensaje"}
                </Button>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
