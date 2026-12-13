export type ProductCategory =
  | "Rumah Tangga"
  | "Fashion"
  | "Gadget"
  | "Anak & Hobi"
  | "Skincare"
  | "Otomotif"
  | "Kuliner"
  | "Lainnya"
  | "Kecantikan"
  | "Semua";

export type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  shopeeUrl: string;
  category?: ProductCategory;
};
