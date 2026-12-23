export interface Branch {
  id: string;
  name: string;
  district: string;
  transit: string;
  address: string;
  description: string;
  image: string;
  imageAlt: string;
  openHour: number;
  closeHour: number;
  coordinates: readonly [latitude: number, longitude: number];
}
