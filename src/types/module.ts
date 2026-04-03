export interface Module {
  id: string;
  title: string;
  description: string;
  order: number;
  concepts: Concept[];
  estimatedTime: number;
  prerequisites: string[];
}

export interface Concept {
  id: string;
  title: string;
  content: string;
  visualAid?: string;
  keyPoints: string[];
}
