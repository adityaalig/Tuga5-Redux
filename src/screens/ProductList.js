import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import ProductCard from '../components/ProductCard'; 
import { dummyProducts } from '../data/products'; 

const ProductList = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Daftar Produk</Text>
      <FlatList
        data={dummyProducts}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <ProductCard product={item} />}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 16,
    backgroundColor: '#F8FAFC' 
  },
  title: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    marginBottom: 16,
    color: '#334155'
  }
});

export default ProductList;