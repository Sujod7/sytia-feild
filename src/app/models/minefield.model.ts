export interface IMinefield {
  id: number;            // اختياري لأنه ينضاف من الباك
  name: string;
  description: string;
  latitude: number;
  longitude: number;
  imageUrl?: string;
  isVerified?: boolean;
  addedByUserId?: string;
}
