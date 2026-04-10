import { Product } from "./products.types";

const BASE_URL = "https://b27c33c0-75ad-4e62-9c7c-0ba4a2694dd6.mock.pstmn.io";
//"https://jsonplaceholder.typicode.com/";

export async function fetchProducts(): Promise<Product[]> {
  try {
    const res = await fetch(`${BASE_URL}/products`);
    if (!res.ok) {
      //throw new Error(`API Error: ${res.status}`);
      throw new Error(`Error ${res.status}: ${res.statusText}`);
    }
    return await res.json();
  } catch (error) {
    console.error("fetchProducts error:", error);
    throw error;
  }
}

export async function fetchProductById(id: number): Promise<Product> {
  try {
    const res = await fetch(`${BASE_URL}/products/${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });
    if (!res.ok) {
      throw new Error(`API Error: ${res.status}`);
    }

    return await res.json();
  } catch (error) {
    console.error("fetchProductById error:", error);
    throw error;
  }
}
