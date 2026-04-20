import { NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  phone?: string;
  message?: string;
};

export async function POST(request: Request) {
  const body = (await request.json()) as ContactPayload;
  const name = body.name?.trim() ?? "";
  const phone = body.phone?.trim() ?? "";
  const message = body.message?.trim() ?? "";

  if (name.length < 3 || phone.length < 8 || message.length < 10) {
    return NextResponse.json({ message: "Datos inválidos" }, { status: 400 });
  }

  return NextResponse.json(
    {
      message: "Lead recibido",
      data: {
        name,
        phone,
        message,
      },
    },
    { status: 200 },
  );
}
