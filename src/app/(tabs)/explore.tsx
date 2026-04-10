import { ErrorState } from "@/components/ErrorState";
import { LoadingState } from "@/components/LoadingState";
import { ProductCard } from "@/components/ProductCard";
import { AppString } from "@/constants/app";
import { useProductsStore } from "@/store/products";
import { MOCK_PRODUCTS } from "@/store/products/products.mock";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Alert, FlatList } from "react-native";

export default function ExploreScreen() {
  const router = useRouter();
  const { products, loadProducts, loading } = useProductsStore();
  const setProducts = useProductsStore((state) => state.setProducts);
  const error = useProductsStore((state) => state.error);

  useEffect(() => {
    handleLoad();
  }, []);

  const handleLoad = async () => {
    try {
      await loadProducts();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : AppString.generalError;
      Alert.alert(AppString.networkError, errorMessage, [
        {
          text: "Load Mock Data",
          onPress: () => {
            setProducts(MOCK_PRODUCTS);
          },
        },
      ]);
    }
  };

  if (loading) return <LoadingState />;

  return (
    <>
      {error && <ErrorState message={error} />}
      <FlatList
        data={products}
        numColumns={2}
        keyExtractor={(i) => i.id.toString()}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => router.push(`/details?id=${item.id}`)}
          />
        )}
      />
    </>
  );
}
