export interface Category {
  name: string;
  description: string;
  slug: string;
  order?: number;
}

export interface Tool {
  name: string;
  category: string;
  link: string;
  logo: string;
  github?: string;
  description: string;
  freePlan: boolean;
  priceStartsAt?: number;
  startUps: boolean;
  scaleUps: boolean;
  order?: number;
}

export interface DirectoryData {
  categories: Category[];
  tools: Tool[];
}
