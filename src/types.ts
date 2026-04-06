export interface Cookie {
  id: string;
  name: string;
  description: string;
  badge?: string;
  image?: string;
  tags?: string[];
  price?: string;
  variantId?: string;
  compareAtPrice?: string;
}