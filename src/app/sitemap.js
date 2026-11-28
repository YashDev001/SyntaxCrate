import { getBaseUrl } from "@/config/seo";
import { TOOLS } from "@/constants/tools";
export default function sitemap() {
    const baseUrl = getBaseUrl();
    const staticRoutes = [
        "",
        "/tools",
        "/about",
        "/contact",
        "/privacy-policy",
        "/terms",
        "/disclaimer",
    ];
    const staticEntries = staticRoutes.map((route) => ({
        url: `${baseUrl}${route}`,
        changeFrequency: route === "" ? "weekly" : "monthly",
        priority: route === "" ? 1 : 0.7,
    }));
    const toolEntries = TOOLS.map((tool) => ({
        url: `${baseUrl}/${tool.slug}`,
        changeFrequency: "monthly",
        priority: tool.isPopular ? 0.9 : 0.8,
    }));
    return [...staticEntries, ...toolEntries];
}
