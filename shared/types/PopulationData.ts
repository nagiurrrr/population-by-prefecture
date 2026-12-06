export type PopulationData = {
  label: string; // PopulationMode型にはしない、外部APIは何が来るかわからないため
  data: { year: number; value: number; rate?: number }[];
};
