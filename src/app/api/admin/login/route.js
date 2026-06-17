import { NextResponse } from 'next/server';
import { createSupabaseClient } from '../../../../lib/supabase';

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ success: false, message: 'Correo y contraseña son obligatorios.' }, { status: 400 });
    }

    const supabase = createSupabaseClient();
    const normalizedEmail = String(email).trim().toLowerCase();

    const { data, error } = await supabase
      .from('admins')
      .select('id, nombre, apellido, correo_electronico, password_text')
      .eq('correo_electronico', normalizedEmail)
      .maybeSingle();

    if (error) {
      return NextResponse.json({ success: false, message: 'Error consultando administradores.' }, { status: 500 });
    }

    if (!data || data.password_text !== password) {
      return NextResponse.json({ success: false, message: 'Credenciales inválidas.' }, { status: 401 });
    }

    return NextResponse.json({
      success: true,
      admin: {
        id: data.id,
        nombre: data.nombre,
        apellido: data.apellido,
        correo_electronico: data.correo_electronico,
      },
      redirectTo: '/admin',
    });
  } catch (error) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
