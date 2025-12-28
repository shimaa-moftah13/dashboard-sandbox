export type Student = {
  id: string;
  name: string;
  status: "passed" | "failed";
};

export type AnalyticsResponse = {
  total?: number;
  items?: Student[];
};

export type AnalyticsFilters = {
  time?: string;
  category?: string; 
  status?: string;   
};

