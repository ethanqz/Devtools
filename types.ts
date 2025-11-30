export enum ToolCategory {
  ALL = 'all',
  DEV = 'dev',
  TEXT = 'text',
  ENCODE = 'encode',
  IMAGE = 'image', // Placeholder for future expansion
  MATH = 'math'
}

export interface ToolItem {
  id: string;
  name: string;
  description: string;
  category: ToolCategory;
  icon: string; // Using emoji or simple string identifier for this example
  keywords: string[];
}

export interface ToolProps {
  tool: ToolItem;
}