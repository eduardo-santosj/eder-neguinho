import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('accessToken')?.value;
  const isLoginPage = request.nextUrl.pathname.startsWith('/login');
  
  // Se não tem token e não está na página de login, redireciona
  if (!token && !isLoginPage) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  
  // Se tem token e está na página de login, redireciona para alunos
  if (token && isLoginPage) {
    return NextResponse.redirect(new URL('/alunos', request.url));
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: [
    // Exclua tudo que não precisa de autenticação
    '/((?!_next/static|_next/image|favicon.ico|login|api/public|images|unavailable).*)',
  ],
}