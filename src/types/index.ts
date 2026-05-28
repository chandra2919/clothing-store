export interface Product {
  id: number;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  badge?: "New" | "Bestseller" | "Limited" | "Sale";
  colors?: string[];
  sizes?: string[];
  description?: string;
  materials?: string;
  gradient: string;
  image?: string;
  rating?: number;
  reviewCount?: number;
}

export interface Collection {
  id: number;
  name: string;
  description: string;
  itemCount: number;
  slug: string;
  gradient: string;
  image?: string;
  accentColor?: string;
}

export interface Testimonial {
  id: number;
  name: string;
  handle: string;
  text: string;
  rating: number;
  location?: string;
  gradient: string;
}

export interface GalleryItem {
  id: number;
  type: "portrait" | "landscape" | "square";
  caption?: string;
  gradient: string;
  image?: string;
  span?: "tall" | "wide" | "normal";
}

export interface NavItem {
  label: string;
  href: string;
  isNew?: boolean;
}
