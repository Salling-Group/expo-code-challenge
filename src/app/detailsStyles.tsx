import { Colors } from "@/constants/theme";
import { StyleSheet } from "react-native";
export const detailsStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: Colors.light.imageWrapper,
  },
  image: {
    width: "100%",
    height: 280,
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.light.text,
    marginBottom: 12,
  },
  price: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.textSecondary,
    marginBottom: 20,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    color: Colors.light.textSecondary,
  },
  meta: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.dark.background,
    paddingTop: 12,
  },
  metaText: {
    fontSize: 12,
    color: Colors.light.textSecondary,
  },
});
