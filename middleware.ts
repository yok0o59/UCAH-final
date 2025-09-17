import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || "hazebrouck-commerce-secret-key-2024-default")

export async function middleware(request: NextRequest) {
  return NextResponse.next()
}

export const config = {
  // Vous pouvez toujours utiliser le matcher si vous avez des besoins spécifiques
  // de middleware pour certaines routes, mais pour l'auth simple, ce n'est plus crucial ici.
  // matcher: ['/admin/:path*'],
}
