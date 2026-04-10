import { ProductCard } from "@/components/ProductCard";
import { fireEvent, render } from "@testing-library/react-native";
import React from "react";

describe("ProductCard", () => {
  it("renders product details and handles press", () => {
    const mockProduct = {
      id: 1,
      title: "Test Product",
      price: 100,
      category: "electronics",
      image: "https://example.com/image.png",
      description: "Test Description",
    };

    const mockOnPress = jest.fn();
    const { getByText } = render(
      <ProductCard product={mockProduct} onPress={mockOnPress} />,
    );

    expect(getByText("Test Product")).toBeTruthy();
    expect(getByText("₹ 100")).toBeTruthy(); // adjust if needed
    expect(getByText("ELECTRONICS")).toBeTruthy();

    fireEvent.press(getByText("Test Product"));
    expect(mockOnPress).toHaveBeenCalled();
  });
});
