import { NextRequest, NextResponse } from "next/server";
import { requireAdmin, setAdminSession, verifyAdminPassword } from "@/lib/auth";
import { adminLoginSchema } from "@/lib/validators";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = adminLoginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Введите пароль" }, { status: 400 });
    }

    if (!verifyAdminPassword(parsed.data.password)) {
      return NextResponse.json({ error: "Неверный пароль" }, { status: 401 });
    }

    const response = NextResponse.json({ ok: true });
    return setAdminSession(response);
  } catch {
    return NextResponse.json({ error: "Ошибка авторизации" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const response = NextResponse.json({ ok: true });
  response.cookies.delete("admin_session");
  return response;
}
