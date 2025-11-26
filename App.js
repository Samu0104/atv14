import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import NewsList from './Screens/NewsList';
import NewsDetail from './Screens/NewsDetail';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="NewsList">
        <Stack.Screen 
          name="NewsList" 
          component={NewsList} 
          options={{ title: 'Últimas Notícias' }}
        />
        <Stack.Screen
          name="NewsDetail"
          component={NewsDetail}
          options={{
            title: "Notícia",
            headerBackTitleVisible: false,
            headerTintColor: "#333",
            headerTitleStyle: {
              fontSize: 18,
              fontWeight: "600",
            },
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
