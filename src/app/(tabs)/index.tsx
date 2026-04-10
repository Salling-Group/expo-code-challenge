import { AppString } from "@/constants/app";
import { Text, View } from "react-native";
import { indexStyles } from "./indexStyles";

export default function HomeScreen() {
  return (
    <View style={indexStyles.overlay}>
      <Text style={indexStyles.title}>{AppString.welcome}</Text>
      <Text style={indexStyles.subtitle}>{AppString.discover}</Text>
    </View>
  );
}
