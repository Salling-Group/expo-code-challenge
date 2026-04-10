import { Colors, Fonts } from "@/constants/theme";
import { Product } from "@/store/products";
import { Image } from "expo-image";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface ProductCardProps {
  product: Product;
  onPress: () => void;
}

export function ProductCard({ product, onPress }: ProductCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.imageWrapper}>
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          contentFit="contain"
          transition={200}
        />
      </View>

      <View style={styles.content}>
        <Text numberOfLines={2} style={styles.title}>
          {product.title}
        </Text>
        <View style={styles.footer}>
          <Text style={styles.price}>₹ {product.price}</Text>
          <Text style={styles.category}>{product.category.toUpperCase()}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 12,
    borderRadius: 16,
    backgroundColor: Colors.light.cardColor,
    overflow: "hidden",
    elevation: 3,
    shadowColor: Colors.dark.text,
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },

  pressed: {
    opacity: 0.85,
  },

  imageWrapper: {
    height: 140,
    padding: 16,
    backgroundColor: Colors.light.imageWrapper,
  },

  image: {
    width: "100%",
    height: "100%",
  },

  content: {
    padding: 12,
  },

  title: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.light.text,
    lineHeight: 18,
    marginBottom: 8,
    fontFamily: Fonts?.sans,
  },

  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  price: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.light.primary,
  },

  category: {
    fontSize: 10,
    fontWeight: "600",
    color: Colors.light.textSecondary,
    backgroundColor: Colors.light.backgroundSelected,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
});
