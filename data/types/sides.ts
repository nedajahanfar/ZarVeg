export type SideSummary = {
  id: number;
  name: string;
  type: string;
  tags: string[];
  image_url: string;
};

export type SideDetails = {
  id: number;
  description: string;
  ingredients: string[];
  howToCook: string;
  funFact?: string | null;
};
