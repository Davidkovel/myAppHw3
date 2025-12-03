import { Tabs } from 'expo-router';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '../components/Colors';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor:"#0c0c0f",
          borderTopColor:"#1c1c22",
        },
        tabBarActiveTintColor: Colors.red,
        tabBarInactiveTintColor:"#6b6b78",
        tabBarLabelStyle:{
          fontWeight:'600',
          letterSpacing:0.3
        },
        sceneStyle: {backgroundColor:"#0a0a0d"},
        tabBarButton: HapticTab,
        tabBarHideOnKeyboard: true
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => <Ionicons size={size} name="home-outline" color={color} />,
        }}
      />
      <Tabs.Screen
        name="Promotions"
        options={{
          title: 'Promotions',
          tabBarIcon: ({ color, size }) => <Ionicons size={size} name="sparkles-outline" color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color, size }) => <Ionicons size={size} name="settings-outline" color={color} />,
        }}
      />
      <Tabs.Screen
        name="Cart"
        options={{
          title: 'Cart',
          tabBarIcon: ({ color, size }) => <Ionicons size={size} name="cart-outline" color={color} />,
        }}
      />
    </Tabs>
  );
}
