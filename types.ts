
export interface MessageResponse {
  header: string;
  mainMessage: string;
  reasons: string[];
  promise: string;
  shayari: string;
}

export interface Petal {
  id: number;
  x: number;
  y: number;
  rotation: number;
  duration: number;
  delay: number;
}
