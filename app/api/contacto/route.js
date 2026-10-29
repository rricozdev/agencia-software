import { NextResponse } from "next/server";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate({ name, email, message }) {
  const errors = {};

  if (!name || name.length < 2) {
    errors.name = "Escribe tu nombre.";
  }

  if (!email) {
    errors.email = "Escribe tu correo electrónico.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Revisa el formato del correo electrónico.";
  }

  if (!message || message.length < 15) {
    errors.message = "Cuéntanos algo más de detalle (mínimo 15 caracteres).";
  }

  return errors;
}

export async function POST(request) {
  let payload;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "No hemos podido leer el formulario." },
      { status: 400 }
    );
  }

  const name = String(payload?.name ?? "").trim();
  const email = String(payload?.email ?? "").trim();
  const message = String(payload?.message ?? "").trim();

  const errors = validate({ name, email, message });

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { ok: false, errors, message: "Revisa los campos del formulario." },
      { status: 422 }
    );
  }

  // Integración pendiente: conecta aquí tu proveedor de correo o CRM.
  console.info("[Zenkro] Nueva consulta recibida", {
    name,
    email,
    message,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true }, { status: 202 });
}
