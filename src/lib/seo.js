export const SITE_NAME = "GR Jewellers";
export const DEFAULT_OG_IMAGE = "/og-image.png";

export function ogMeta({
    title,
    description,
    path = "/",
    image = DEFAULT_OG_IMAGE,
    type = "website",
    publishedTime,
}) {
    return {
        openGraph: {
            title,
            description,
            url: path,
            siteName: SITE_NAME,
            locale: "en_IN",
            type,
            ...(publishedTime && { publishedTime }),
            images: [{ url: image, width: 1200, height: 630, alt: title }],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [image],
        },
    };
}