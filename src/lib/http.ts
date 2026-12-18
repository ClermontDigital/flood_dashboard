import { NextResponse } from 'next/server'

// JSON for the API routes. Next.js compresses it: from 16.4.6 route handler responses are
// gzipped like pages are. Don't gzip here as well: from 16.4.5 Next drops a Content-Encoding
// set by a route handler (so clients got gzip they didn't know to unpack) and 16.4.6 then
// compresses the gzip again (Home Assistant's Gauge integration and browsers couldn't read it,
// 18 Dec 2026). `request` is kept so the routes don't change.
export function jsonResponse(
  _request: Request,
  body: unknown,
  init: { status?: number; headers?: HeadersInit } = {}
): NextResponse {
  const headers = new Headers(init.headers)
  headers.set('Content-Type', 'application/json')
  return new NextResponse(JSON.stringify(body), { status: init.status ?? 200, headers })
}
