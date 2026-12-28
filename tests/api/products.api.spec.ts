import { test, expect } from '../../src/fixtures/testFixtures';

test.describe('Products REST API', { tag: '@api' }, () => {
  test(
    'GET /products returns paginated product collection with expected contract',
    { tag: '@smoke' },
    async ({ productsApi }) => {
      const response = await productsApi.getAllProducts(5, 0);
      expect(response.status()).toBe(200);

      const body = await response.json();
      expect(body.limit).toBe(5);
      expect(body.products).toHaveLength(5);
      expect(body.total).toBeGreaterThan(5);

      for (const product of body.products) {
        expect(product).toMatchObject({
          id: expect.any(Number),
          title: expect.any(String),
          price: expect.any(Number),
          category: expect.any(String),
        });
      }
    },
  );

  test(
    'GET /products/:id returns a single product matching schema',
    { tag: '@smoke' },
    async ({ productsApi }) => {
      const response = await productsApi.getProductById(1);
      expect(response.status()).toBe(200);

      const product = await response.json();
      expect(product).toMatchObject({
        id: 1,
        title: expect.any(String),
        price: expect.any(Number),
        stock: expect.any(Number),
      });
    },
  );

  test(
    'GET /products/search returns items matching search keyword',
    { tag: '@regression' },
    async ({ productsApi }) => {
      const response = await productsApi.searchProducts('phone');
      expect(response.status()).toBe(200);

      const body = await response.json();
      expect(body.products.length).toBeGreaterThan(0);
    },
  );

  test(
    'POST /products/add creates a new product resource',
    { tag: '@regression' },
    async ({ productsApi }) => {
      const payload = {
        title: 'Playwright SDET Keyboard',
        price: 129,
        category: 'electronics',
      };

      const response = await productsApi.createProduct(payload);
      expect(response.status()).toBe(201);

      const created = await response.json();
      expect(created).toMatchObject({
        id: expect.any(Number),
        title: payload.title,
        price: payload.price,
      });
    },
  );

  test(
    'PUT /products/:id updates an existing product',
    { tag: '@regression' },
    async ({ productsApi }) => {
      const response = await productsApi.updateProduct(1, {
        title: 'Updated Product Title',
        price: 99.99,
      });
      expect(response.status()).toBe(200);

      const updated = await response.json();
      expect(updated.id).toBe(1);
      expect(updated.title).toBe('Updated Product Title');
      expect(updated.price).toBe(99.99);
    },
  );

  test(
    'DELETE /products/:id marks product as deleted',
    { tag: '@regression' },
    async ({ productsApi }) => {
      const response = await productsApi.deleteProduct(1);
      expect(response.status()).toBe(200);

      const deleted = await response.json();
      expect(deleted.id).toBe(1);
      expect(deleted.isDeleted).toBe(true);
      expect(deleted.deletedOn).toBeTruthy();
    },
  );

  test(
    'GET /products/:id returns 404 for non-existent product ID',
    { tag: '@regression' },
    async ({ productsApi }) => {
      const response = await productsApi.getProductById(999999);
      expect(response.status()).toBe(404);
    },
  );
});
