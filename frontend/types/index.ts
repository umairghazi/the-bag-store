export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'user' | 'admin';
}

export interface Product {
  _id: string;
  quantity: number;
  model: string;
  image: string;
  price: number;
  discount: number;
  ordered: number;
  name: string;
  description: string;
  url?: string;
  viewed: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface CartItem {
  productId: string;
  productName: string;
  productImage: string;
  productPrice: number;
  productDiscount: number;
  quantity: number;
  subtotal: number;
}

export interface CartResponse {
  items: CartItem[];
  total: number;
  totalItems: number;
}

export interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ProductsResponse {
  products: Product[];
  pagination: PaginationInfo;
}
