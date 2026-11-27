import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const name =
      typeof body.name === "string" ? body.name.trim() : "";
    const email =
      typeof body.email === "string" ? body.email.trim() : "";
    const message =
      typeof body.message === "string" ? body.message.trim() : "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: "Todos los campos son obligatorios." },
        { status: 400 }
      );
    }

    if (name.length < 2 || name.length > 80) {
      return NextResponse.json(
        { success: false, message: "El nombre debe tener entre 2 y 80 caracteres." },
        { status: 400 }
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email) || email.length > 120) {
      return NextResponse.json(
        { success: false, message: "Introduce un correo electrónico válido." },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 2000) {
      return NextResponse.json(
        { success: false, message: "El mensaje debe tener entre 10 y 2000 caracteres." },
        { status: 400 }
      );
    }

    console.info("Nuevo mensaje del portafolio:", {
      name,
      email,
      message,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      { success: true, message: "El mensaje fue recibido correctamente." },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "No se pudo procesar la solicitud." },
      { status: 500 }
    );
  }
}
