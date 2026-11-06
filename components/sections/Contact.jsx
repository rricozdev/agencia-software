"use client";

import { useRef, useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { useToast } from "@/components/ui/Toast";
import { gsap, SplitText, useGSAP } from "@/components/animation/gsap";
import { site } from "@/data/site";
import styles from "./Contact.module.css";

const initialValues = { name: "", email: "", message: "" };

function buildWhatsAppMessage(values) {
  return [
    `Hola, soy ${values.name.trim()}.`,
    `Mi correo: ${values.email.trim()}`,
    "",
    values.message.trim(),
  ].join("\n");
}

function buildWhatsAppUrl(values) {
  const text = encodeURIComponent(buildWhatsAppMessage(values));
  return `https://wa.me/${site.whatsapp}?text=${text}`;
}

function openWhatsApp(url) {
  const link = document.createElement("a");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export default function Contact() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const fieldRefs = useRef({});
  const sectionRef = useRef(null);
  const headRef = useRef(null);
  const titleRef = useRef(null);
  const { toast } = useToast();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const title = SplitText.create(titleRef.current, {
          type: "lines",
          mask: "lines",
          aria: "auto",
          autoSplit: true,
        });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: headRef.current,
            start: "top 82%",
            once: true,
          },
        });

        timeline
          .fromTo(
            headRef.current,
            { autoAlpha: 0, y: 22 },
            { autoAlpha: 1, y: 0, duration: 0.8 }
          )
          .fromTo(
            title.lines,
            { yPercent: 112 },
            {
              yPercent: 0,
              duration: 0.9,
              stagger: 0.07,
              ease: "power4.out",
            },
            0.12
          )
          .fromTo(
            "[data-contact-meta]",
            { autoAlpha: 0, y: 14 },
            { autoAlpha: 1, y: 0, duration: 0.65, stagger: 0.08 },
            0.2
          );

        return () => title.revert();
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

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

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = validate();
    setErrors(nextErrors);

    const firstError = ["name", "email", "message"].find(
      (field) => nextErrors[field]
    );

    if (firstError) {
      fieldRefs.current[firstError]?.focus();
      toast.error("Revisa el formulario", {
        message: nextErrors[firstError],
      });
      return;
    }

    const url = buildWhatsAppUrl(values);
    setWhatsappUrl(url);
    setStatus("success");

    openWhatsApp(url);

    toast.success("Abriendo WhatsApp", {
      message: "Revisa el mensaje y pulsa enviar para completar el contacto.",
    });
  };

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      id="contacto"
      aria-labelledby="contact-title"
    >
      <div className="container">
        <div ref={headRef} className={styles.head} data-gsap-hidden>
          <p className={styles.eyebrow} data-contact-meta data-gsap-hidden>
            Contacto
          </p>
          <h2 id="contact-title" ref={titleRef} className={styles.title}>
            ¿Hacemos algo memorable?
          </h2>
          <p className={styles.lead} data-contact-meta data-gsap-hidden>
            Cuéntanos qué tienes en mente. Te responderemos con una propuesta
            clara para empezar.
          </p>
        </div>

        <Reveal className={styles.formWrap} delay={0.08} distance={16}>
          {status === "success" ? (
            <div className={styles.success} role="status" aria-live="polite">
              <span className={styles.successIcon} aria-hidden="true">
                <FaWhatsapp />
              </span>
              <h3 className={styles.successTitle}>
                Ya casi está{values.name ? `, ${values.name.trim()}` : ""}.
              </h3>
              <p className={styles.successText}>
                Hemos preparado tu mensaje en WhatsApp. Solo tienes que pulsar{" "}
                <strong>Enviar</strong> en la conversación. Si no se abrió
                automáticamente, usa el botón de abajo.
              </p>
              <div className={styles.successActions}>
                {whatsappUrl && (
                  <a
                    className={styles.whatsappLink}
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaWhatsapp aria-hidden="true" />
                    Abrir WhatsApp
                  </a>
                )}
                <button
                  type="button"
                  className={styles.reset}
                  onClick={() => {
                    setValues(initialValues);
                    setErrors({});
                    setWhatsappUrl("");
                    setStatus("idle");
                  }}
                >
                  Escribir otro mensaje
                </button>
              </div>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit} noValidate>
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

              <div className={styles.actions}>
                <p className={styles.note}>
                  Al enviar se abrirá WhatsApp con tu mensaje listo. Sin
                  compromiso.
                </p>
                <Button type="submit">Enviar por WhatsApp</Button>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
