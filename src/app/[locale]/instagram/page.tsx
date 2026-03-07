import { baseURL } from '@/app/resources';
import { unstable_setRequestLocale } from 'next-intl/server';
import InstagramFeed from './InstagramFeed';

export async function generateMetadata(
    { params: { locale } }: { params: { locale: string } }
) {
    const title = 'Instagram — Instituto Cultural Black Spin';
    const description =
        'Acompanhe os posts do Instituto Cultural Black Spin no Instagram. Hip Hop, Breakdance, Cultura e Arte.';
    const ogImage = `https://${baseURL}/og?title=${encodeURIComponent(title)}`;

    return {
        title,
        description,
        openGraph: {
            title,
            description,
            type: 'website',
            url: `https://${baseURL}/${locale}/instagram`,
            images: [{ url: ogImage, alt: title }],
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [ogImage],
        },
    };
}

export default function InstagramPage(
    { params: { locale } }: { params: { locale: string } }
) {
    unstable_setRequestLocale(locale);

    return <InstagramFeed />;
}
