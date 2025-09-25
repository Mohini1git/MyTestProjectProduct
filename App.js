import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomescreenComponent from './src/screens/HomescreenComponent';
import CategoryList from './src/screens/CategoryList';
import CartScreen from './src/screens/CartScreen';
import { CartProvider } from './src/context/CartContext'; 

const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <CartProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="HomescreenComponent" screenOptions={{ headerShown: false }}>
          <Stack.Screen name='HomescreenComponent' component={HomescreenComponent} />
          <Stack.Screen name='CategoryList' component={CategoryList} />
          <Stack.Screen name='CartScreen' component={CartScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </CartProvider>
  );
};

export default App;
