export type ToolCategoryId =
  | "json-tools"
  | "encoders-decoders"
  | "text-tools"
  | "developer-utilities"
  | "testing-tools";

export interface ToolCategory {
  id: ToolCategoryId;
  name: string;
  description: string;
  iconName: string;
}

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolExample {
  title: string;
  input: string;
  output: string;
  note?: string;
}

export interface ToolDefinition {
  slug: string;
  name: string;
  shortDescription: string;
  seoDescription: string;
  category: ToolCategoryId;
  keywords: string[];
  iconName: string;
  isPopular?: boolean;
  isRecent?: boolean;
  howToUse: string[];
  example: ToolExample;
  faqs: ToolFaq[];
  relatedSlugs: string[];
}
