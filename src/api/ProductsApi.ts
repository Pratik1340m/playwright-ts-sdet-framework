import { APIRequestContext, APIResponse } from '@playwright/test';

export interface ProductPayload {
  title: string;
  price: number;
  category?: string;
}

export class ProductsApi {
  constructor(private readonly request: APIRequestContext) {}

  getAllProducts(limit = 10, skip = 0): Promise<APIResponse> {
    return this.request.get(`/products?limit=${limit}&skip=${skip}`);
  }

  getProductById(id: number): Promise<APIResponse> {
    return this.request.get(`/products/${id}`);
  }

  searchProducts(query: string): Promise<APIResponse> {
    return this.request.get(`/products/search?q=${encodeURIComponent(query)}`);
  }

  createProduct(payload: ProductPayload): Promise<APIResponse> {
    return this.request.post('/products/add', { data: payload });
  }

  updateProduct(id: number, payload: Partial<ProductPayload>): Promise<APIResponse> {
    return this.request.put(`/products/${id}`, { data: payload });
  }

  deleteProduct(id: number): Promise<APIResponse> {
    return this.request.delete(`/products/${id}`);
  }
}
