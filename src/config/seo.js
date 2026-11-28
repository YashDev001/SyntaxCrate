import { SITE_CONFIG } from "@/constants/site";
export function getBaseUrl() {
    return SITE_CONFIG.url.replace(/\/+$/, "");
}
export function createPageMetadata({ title, description, path = "/", keywords = [], }) {
    const baseUrl = getBaseUrl();
    const normalizedPath = path.startsWith("/") ? path : `/${path}`;
    const url = `${baseUrl}${normalizedPath === "/" ? "" : normalizedPath}`;
    const fullTitle = normalizedPath === "/" ? `${SITE_CONFIG.name} — ${title}` : `${title} | ${SITE_CONFIG.name}`;
    return {
        title: fullTitle,
        description,
        keywords: [
            "developer tools",
            "online dev tools",
            "web developer utilities",
            ...keywords,
        ],
        alternates: {
            canonical: url,
        },
        openGraph: {
            title: fullTitle,
            description,
            url,
            siteName: SITE_CONFIG.name,
            type: "website",
            locale: "en_US",
        },
        twitter: {
            card: "summary_large_image",
            title: fullTitle,
            description,
        },
        robots: {
            index: true,
            follow: true,
        },
    };
}
export function createToolMetadata(tool) {
    return createPageMetadata({
        title: `${tool.name} — Free Online Tool`,
        description: tool.seoDescription,
        path: `/${tool.slug}`,
        keywords: tool.keywords,
    });
}
export function createToolJsonLd(tool) {
    const baseUrl = getBaseUrl();
    return {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: `${tool.name} - ${SITE_CONFIG.name}`,
        url: `${baseUrl}/${tool.slug}`,
        description: tool.seoDescription,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Any",
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
        },
    };
}
export function createFaqJsonLd(faqs) {
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
            },
        })),
    };
}
