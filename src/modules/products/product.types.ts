export interface ProductCreateInput {
  name: string;
  description?: string;
  price: number;
  images?: string[];
}

export interface ProductUpdateInput {
  name?: string;
  description?: string;
  price?: number;
  images?: string[];
}
