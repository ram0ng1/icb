import { NextRequest, NextResponse } from 'next/server';

// Proxy server-side para imagens do CDN do Instagram
// Evita ERR_BLOCKED_BY_RESPONSE.NotSameOrigin no browser
export async function GET(req: NextRequest) {
    const url = req.nextUrl.searchParams.get('url');

    if (!url) {
        return new NextResponse('Missing url param', { status: 400 });
    }

    // Aceita apenas domínios confiáveis do Instagram/Facebook
    const allowed = [
        'instagram.fbsb',
        'cdninstagram.com',
        'fbcdn.net',
        'scontent',
        'imginn.com',
        'picuki.com',
    ];
    const isAllowed = allowed.some((d) => url.includes(d));
    if (!isAllowed) {
        return new NextResponse('URL não permitida', { status: 403 });
    }

    try {
        const res = await fetch(url, {
            headers: {
                'User-Agent':
                    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/123.0.0.0 Safari/537.36',
                Referer: 'https://www.instagram.com/',
            },
        });

        if (!res.ok) {
            return new NextResponse('Erro ao buscar imagem', { status: res.status });
        }

        const buffer = await res.arrayBuffer();
        const contentType = res.headers.get('content-type') ?? 'image/jpeg';

        return new NextResponse(buffer, {
            headers: {
                'Content-Type': contentType,
                'Cache-Control': 'public, max-age=86400, immutable',
            },
        });
    } catch {
        return new NextResponse('Erro interno no proxy', { status: 500 });
    }
}
