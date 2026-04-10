import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';


export default function TabsLayout() {
  return (
    <Tabs >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          ...exploreScreenOptions,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="cube-outline" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

const exploreScreenOptions = {
 title: 'Explore',
 headerShown: true,
 headerTitle: 'Product Explore',
 headerShadowVisible: false,
 headerStyle: {
   backgroundColor: '#F2F2F2',
 },
 headerTitleStyle: {
   fontWeight: '600' as const, 
 },
};
