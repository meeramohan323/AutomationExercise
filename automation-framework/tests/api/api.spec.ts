import { test, expect } from '@playwright/test';
import * as dotenv from 'dotenv';
dotenv.config();

const API_BASE = process.env.API_BASE_URL ?? 'https://automationexercise.com/api';

test.describe('API Tests', () => {

  test('@smoke GET /productsList returns products', async ({ request }) => {
    const res = await request.get(`${API_BASE}/productsList`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.responseCode).toBe(200);
    expect(body.products.length).toBeGreaterThan(0);
  });

  test('@regression POST /productsList returns 405', async ({ request }) => {
    const res = await request.post(`${API_BASE}/productsList`);
    const body = await res.json();
    expect(body.responseCode).toBe(405);
    expect(body.message).toBe('This request method is not supported.');
  });

  test('@smoke GET /brandsList returns brands', async ({ request }) => {
    const res = await request.get(`${API_BASE}/brandsList`);
    const body = await res.json();
    expect(body.responseCode).toBe(200);
    expect(body.brands.length).toBeGreaterThan(0);
  });

  test('@smoke POST /searchProduct with keyword returns results', async ({ request }) => {
    const res = await request.post(`${API_BASE}/searchProduct`, {
      form: { search_product: 'top' },
    });
    const body = await res.json();
    expect(body.responseCode).toBe(200);
    expect(body.products.length).toBeGreaterThan(0);
  });

  test('@regression POST /searchProduct without param returns 400', async ({ request }) => {
    const res = await request.post(`${API_BASE}/searchProduct`, { form: {} });
    const body = await res.json();
    expect(body.responseCode).toBe(400);
  });

  test('@smoke POST /verifyLogin with valid credentials', async ({ request }) => {
    const res = await request.post(`${API_BASE}/verifyLogin`, {
      form: { email: process.env.USER_EMAIL!, password: process.env.USER_PASSWORD! },
    });
    const body = await res.json();
    expect(body.responseCode).toBe(200);
    expect(body.message).toBe('User exists!');
  });

  test('@regression POST /verifyLogin with invalid credentials returns 404', async ({ request }) => {
    const res = await request.post(`${API_BASE}/verifyLogin`, {
      form: { email: 'wrong@test.com', password: 'wrongpass' },
    });
    const body = await res.json();
    expect(body.responseCode).toBe(404);
  });

  test('@regression GET /verifyLogin returns 405', async ({ request }) => {
    const res = await request.get(`${API_BASE}/verifyLogin`);
    const body = await res.json();
    expect(body.responseCode).toBe(405);
  });
});
