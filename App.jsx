import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import HomeScreen from './src/screen/HomeScreen';

import Entypo from 'react-native-vector-icons/Entypo';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import ProfileScreen from './src/screen/ProfileScreen'

const Tab = createBottomTabNavigator();

function Home() {
  return (
    <View>
      <Text>Other</Text>
    </View>
  );
}

const App = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: false,
          tabBarActiveTintColor: '#E96E6E',
        }}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            tabBarIcon: ({ size, focused, color }) => {
              return <Entypo name={'home'} size={size} color={color}></Entypo>;
            },
          }}
        />
        <Tab.Screen
          name="Reorder"
          component={Home}
          options={{
            tabBarIcon: ({ size, focused, color }) => {
              return (
                <MaterialIcons
                  name={'reorder'}
                  size={size}
                  color={color}
                ></MaterialIcons>
              );
            },
          }}
        />
        <Tab.Screen
          name="CART"
          component={Home}
          options={{
            tabBarIcon: ({ size, focused, color }) => {
              return (
                <MaterialCommunityIcons
                  name={'cart'}
                  size={size}
                  color={color}
                ></MaterialCommunityIcons>
              );
            },
          }}
        />
        <Tab.Screen
          name="ACCOUNT"
          component={ProfileScreen}
          options={{
            tabBarIcon: ({ size, color }) => {
              return (
                <FontAwesome6
                  name={'user'}
                  size={size}
                  color={color}
                ></FontAwesome6>
              );
            },
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default App;

const styles = StyleSheet.create({});
