export interface Movie {
  id: number;
  title: string;
  genre: string;
  language: string;
  duration: number;
  description: string;
  art: "palace" | "eclipse" | "river";
}
