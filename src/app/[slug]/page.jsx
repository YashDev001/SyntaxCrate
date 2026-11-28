import { notFound } from "next/navigation";
import { ToolLayout } from "@/components/shared/ToolLayout";
import { AiAssistantTool } from "@/components/tools/AiAssistantTool";
import { Base64ConverterTool } from "@/components/tools/Base64ConverterTool";
import { ColorConverterTool } from "@/components/tools/ColorConverterTool";
import { CssMinifierTool } from "@/components/tools/CssMinifierTool";
import { HashGeneratorTool } from "@/components/tools/HashGeneratorTool";
import { HtmlEntityEncoderTool } from "@/components/tools/HtmlEntityEncoderTool";
import { HtmlFormatterTool } from "@/components/tools/HtmlFormatterTool";
import { JsMinifierTool } from "@/components/tools/JsMinifierTool";
import { JsonFormatterTool } from "@/components/tools/JsonFormatterTool";
import { JsonToCsvTool } from "@/components/tools/JsonToCsvTool";
import { JwtDecoderTool } from "@/components/tools/JwtDecoderTool";
import { MarkdownPreviewerTool } from "@/components/tools/MarkdownPreviewerTool";
import { PasswordGeneratorTool } from "@/components/tools/PasswordGeneratorTool";
import { RegexTesterTool } from "@/components/tools/RegexTesterTool";
import { SqlFormatterTool } from "@/components/tools/SqlFormatterTool";
import { TimestampConverterTool } from "@/components/tools/TimestampConverterTool";
import { UrlEncoderTool } from "@/components/tools/UrlEncoderTool";
import { UuidGeneratorTool } from "@/components/tools/UuidGeneratorTool";
import { WordCounterTool } from "@/components/tools/WordCounterTool";
import { XmlFormatterTool } from "@/components/tools/XmlFormatterTool";
import { createToolMetadata } from "@/config/seo";
import { TOOLS, getToolBySlug } from "@/constants/tools";
const TOOL_COMPONENTS = {
    "json-formatter": JsonFormatterTool,
    "jwt-decoder": JwtDecoderTool,
    "base64-converter": Base64ConverterTool,
    "regex-tester": RegexTesterTool,
    "url-encoder-decoder": UrlEncoderTool,
    "html-formatter": HtmlFormatterTool,
    "css-minifier": CssMinifierTool,
    "js-minifier": JsMinifierTool,
    "xml-formatter": XmlFormatterTool,
    "uuid-generator": UuidGeneratorTool,
    "hash-generator": HashGeneratorTool,
    "timestamp-converter": TimestampConverterTool,
    "word-counter": WordCounterTool,
    "markdown-previewer": MarkdownPreviewerTool,
    "password-generator": PasswordGeneratorTool,
    "sql-formatter": SqlFormatterTool,
    "color-converter": ColorConverterTool,
    "html-entity-encoder": HtmlEntityEncoderTool,
    "json-to-csv": JsonToCsvTool,
    "ai-assistant": AiAssistantTool,
};
export function generateStaticParams() {
    return TOOLS.map((tool) => ({ slug: tool.slug }));
}
export async function generateMetadata({ params, }) {
    const { slug } = await params;
    const tool = getToolBySlug(slug);
    if (!tool)
        return {};
    return createToolMetadata(tool);
}
export default async function ToolPage({ params, }) {
    const { slug } = await params;
    const tool = getToolBySlug(slug);
    const ToolComponent = TOOL_COMPONENTS[slug];
    if (!tool || !ToolComponent) {
        notFound();
    }
    return (<ToolLayout tool={tool}>
      <ToolComponent />
    </ToolLayout>);
}
