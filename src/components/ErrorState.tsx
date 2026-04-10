import { AppString } from "@/constants/app";
import { Colors } from "@/constants/theme";
import { StyleSheet, Text, View } from "react-native";

interface ErrorStateProps {
  message?: string;
}

export function ErrorState({
  message = "Something went wrong. Please try again.",
}: ErrorStateProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{AppString.networkError}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.light.background,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
    color: Colors.light.text,
  },
  message: {
    fontSize: 14,
    textAlign: "center",
    color: Colors.light.textSecondary,
  },
});
``;
