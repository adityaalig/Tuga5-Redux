import React, { useState } from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import { Provider, useSelector } from 'react-redux';
import { store } from './src/store'; 
import ProductList from './src/screens/ProductList';
import CartScreen from './src/screens/CartScreens';

const MainNavigation = () => {
  const [currentScreen, setCurrentScreen] = useState('Products');
  
  const cartItems = useSelector(state => state.cart.items);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />
      
      <View style={styles.content}>
        {currentScreen === 'Products' ? <ProductList /> : <CartScreen />}
      </View>

      <View style={styles.tabBar}>
        <TouchableOpacity 
          style={styles.tabButton} 
          onPress={() => setCurrentScreen('Products')}
        >
          <Text style={[styles.tabText, currentScreen === 'Products' && styles.activeTabText]}>
            Daftar Produk
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.tabButton} 
          onPress={() => setCurrentScreen('Cart')}
        >
          <View style={styles.cartIconContainer}>
            <Text style={[styles.tabText, currentScreen === 'Cart' && styles.activeTabText]}>
              Keranjang
            </Text>
            
            {totalItems > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{totalItems}</Text>
              </View>
            )}
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default function App() {
  return (
    <Provider store={store}>
      <MainNavigation />
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' }, 
  content: { flex: 1 },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderColor: '#E2E8F0',
    paddingVertical: 12,
    paddingBottom: 55,
  },
  tabButton: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tabText: { fontSize: 16, color: '#94A3B8', fontWeight: '600' }, 
  activeTabText: { color: '#3667ac', fontWeight: 'bold' }, 
  cartIconContainer: { flexDirection: 'row', alignItems: 'center' },
  badge: {
    backgroundColor: '#c01a1a', 
    borderRadius: 12,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginLeft: 6,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 22,
  },
  badgeText: { color: '#FFFFFF', fontSize: 12, fontWeight: 'bold' }
});