import { Image } from "expo-image";
import { Stack, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";

import { ErrorState } from "@/components/ErrorState";
import { LoadingState } from "@/components/LoadingState";
import { AppString } from "@/constants/app";
import { Product, useProductsStore } from "@/store/products";
import { detailsStyles } from "./detailsStyles";

export default function DetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const getProductById = useProductsStore((s) => s.getProductById);

  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    getProductById(Number(id))
      .then((data) => {
        if (active) setProduct(data);
      })
      .catch(() => {
        if (active) setError("Unable to load product details");
      });
    return () => {
      active = false;
    };
  }, [id]);

  if (error) {
    return <ErrorState message={error} />;
  }

  if (!product) {
    return <LoadingState />;
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: product.title,
          headerBackTitle: "Back",
        }}
      />

      <ScrollView contentContainerStyle={detailsStyles.container}>
        <Image
          source={{ uri: product.image }}
          style={detailsStyles.image}
          contentFit="contain"
        />

        <Text style={detailsStyles.title}>{product.title}</Text>

        <Text style={detailsStyles.price}>₹ {product.price}</Text>

        <View style={detailsStyles.section}>
          <Text style={detailsStyles.sectionTitle}>
            {AppString.description}
          </Text>
          <Text style={detailsStyles.description}>{product.description}</Text>
        </View>

        <View style={detailsStyles.section}>
          <Text style={detailsStyles.sectionTitle}>{AppString.category}</Text>
          <Text style={detailsStyles.description}>{product.category}</Text>
        </View>

        <View style={detailsStyles.section}>
          <Text style={detailsStyles.sectionTitle}>{AppString.productID}</Text>
          <Text style={detailsStyles.description}>{product.id}</Text>
        </View>
      </ScrollView>
    </>
  );
}
