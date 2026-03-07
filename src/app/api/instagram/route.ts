import { NextResponse } from 'next/server';
import * as cheerio from 'cheerio';

const USERNAME = 'instituto_icbsb';

// Substitui URL do CDN pela rota de proxy local
function proxyUrl(url: string) {
    if (!url) return url;
    return `/api/instagram/image?url=${encodeURIComponent(url)}`;
}

// Headers que imitam um navegador real
const BROWSER_HEADERS = {
    'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/123.0.0.0 Safari/537.36',
    'Accept-Language': 'pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7',
    Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
    'Cache-Control': 'no-cache',
    Pragma: 'no-cache',
};

// ---------------------------------------------------------------
// Estratégia 1 — Endpoint JSON não-oficial do Instagram
// Funciona para perfis públicos sem necessidade de token/login
// ---------------------------------------------------------------
async function fetchViaInstagramWeb() {
    const url = `https://www.instagram.com/api/v1/users/web_profile_info/?username=${USERNAME}`;
    const res = await fetch(url, {
        headers: {
            ...BROWSER_HEADERS,
            'x-ig-app-id': '936619743392459',
            Referer: 'https://www.instagram.com/',
            'X-Requested-With': 'XMLHttpRequest',
        },
        next: { revalidate: 3600 },
    });

    if (!res.ok) throw new Error(`Instagram web API: ${res.status}`);

    const json = await res.json();
    const edges: any[] =
        json?.data?.user?.edge_owner_to_timeline_media?.edges ?? [];

    return edges.map((edge: any) => {
        const n = edge.node;
        const isVideo = n.__typename === 'GraphVideo';
        const isCarousel = n.__typename === 'GraphSidecar';
        return {
            id: n.id,
            media_type: isVideo ? 'VIDEO' : isCarousel ? 'CAROUSEL_ALBUM' : 'IMAGE',
            media_url: proxyUrl(n.display_url),
            thumbnail_url: isVideo ? proxyUrl(n.thumbnail_src ?? n.display_url) : undefined,
            permalink: `https://www.instagram.com/p/${n.shortcode}/`,
            caption: n.edge_media_to_caption?.edges?.[0]?.node?.text ?? '',
            timestamp: new Date(n.taken_at_timestamp * 1000).toISOString(),
        };
    });
}

// ---------------------------------------------------------------
// Estratégia 2 — Scraping do imginn.com (fallback)
// ---------------------------------------------------------------
async function fetchViaImginn() {
    const url = `https://imginn.com/${USERNAME}/`;
    const res = await fetch(url, {
        headers: BROWSER_HEADERS,
        next: { revalidate: 3600 },
    });

    if (!res.ok) throw new Error(`imginn: ${res.status}`);

    const html = await res.text();
    const $ = cheerio.load(html);
    const posts: any[] = [];

    $('.item').each((_, el) => {
        const $el = $(el);
        const imgSrc =
            $el.find('img').attr('data-src') ||
            $el.find('img').attr('src') ||
            '';
        const href = $el.find('a').first().attr('href') ?? '';
        const shortcode = href.replace(/\//g, '').replace('p', '');
        const caption = $el.find('.des, .caption, p').text().trim();
        const isVideo = $el.find('.play, .video-icon, [class*="video"]').length > 0;
        const isCarousel =
            $el.find('.swiper, .carousel, [class*="multi"]').length > 0;

        if (!imgSrc) return;

        posts.push({
            id: shortcode || String(Math.random()),
            media_type: isVideo ? 'VIDEO' : isCarousel ? 'CAROUSEL_ALBUM' : 'IMAGE',
            media_url: proxyUrl(imgSrc),
            permalink: `https://www.instagram.com/p/${shortcode}/`,
            caption,
            timestamp: new Date().toISOString(),
        });
    });

    if (posts.length === 0) throw new Error('imginn: nenhum post encontrado no HTML');

    return posts;
}

// ---------------------------------------------------------------
// Estratégia 3 — Scraping do picuki.com (segundo fallback)
// ---------------------------------------------------------------
async function fetchViaPicuki() {
    const url = `https://www.picuki.com/profile/${USERNAME}`;
    const res = await fetch(url, {
        headers: BROWSER_HEADERS,
        next: { revalidate: 3600 },
    });

    if (!res.ok) throw new Error(`picuki: ${res.status}`);

    const html = await res.text();
    const $ = cheerio.load(html);
    const posts: any[] = [];

    $('.box-photo').each((_, el) => {
        const $el = $(el);
        const imgSrc =
            $el.find('img').attr('src') ||
            $el.find('img').attr('data-src') ||
            '';
        const href = $el.find('a').first().attr('href') ?? '';
        const caption = $el.find('.photo-description, p').text().trim();
        const isVideo = $el.find('[class*="video"], .video').length > 0;

        if (!imgSrc) return;

        // Extrai shortcode da URL da picuki: /media/CODE
        const match = href.match(/\/media\/([^/?]+)/);
        const shortcode = match?.[1] ?? String(Math.random());

        posts.push({
            id: shortcode,
            media_type: isVideo ? 'VIDEO' : 'IMAGE',
            media_url: imgSrc,
            permalink: `https://www.instagram.com/p/${shortcode}/`,
            caption,
            timestamp: new Date().toISOString(),
        });
    });

    if (posts.length === 0) throw new Error('picuki: nenhum post encontrado no HTML');

    return posts;
}

// ---------------------------------------------------------------
// Handler da rota
// ---------------------------------------------------------------
export async function GET() {
    const errors: string[] = [];

    // Tenta as estratégias em ordem
    for (const [name, fn] of [
        ['Instagram Web API', fetchViaInstagramWeb],
        ['imginn.com', fetchViaImginn],
        ['picuki.com', fetchViaPicuki],
    ] as const) {
        try {
            const posts = await fn();
            if (posts.length > 0) {
                console.log(`[Instagram scraper] Sucesso via ${name} (${posts.length} posts)`);
                return NextResponse.json(
                    { data: posts, source: name },
                    {
                        headers: {
                            'Cache-Control':
                                'public, s-maxage=3600, stale-while-revalidate=86400',
                        },
                    }
                );
            }
            errors.push(`${name}: retornou 0 posts`);
        } catch (e: any) {
            errors.push(`${name}: ${e.message}`);
            console.warn(`[Instagram scraper] Falha em ${name}:`, e.message);
        }
    }

    return NextResponse.json(
        {
            error: 'Não foi possível carregar os posts por nenhuma das estratégias.',
            details: errors,
        },
        { status: 502 }
    );
}

