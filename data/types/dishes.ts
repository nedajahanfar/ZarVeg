export type DishSummary = {
  id: number;
  name: string;
  type: string;
  tags: string[];
  image_url: string;
};

export type DishDetails = {
  id: number;
  description: string;
  ingredients: string[];
  howToCook: string;
  funFact?: string | null;
};
