import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import { addItem } from '../store/cartSlice';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  return (
    <View style={styles.card}>
      <View style={styles.infoContainer}>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>Rp {product.price.toLocaleString('id-ID')}</Text>
      </View>
      <TouchableOpacity 
        style={styles.button}
        onPress={() => dispatch(addItem(product))} 
      >
        <Text style={styles.buttonText}>Tambah ke Cart</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 16,
    marginBottom: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  infoContainer: { marginBottom: 12 },
  name: { fontSize: 18, fontWeight: 'bold', color: '#334155' },
  price: { fontSize: 16, color: '#64748B', marginTop: 4, fontWeight: '600' },
  button: {
    backgroundColor: '#3667ac', 
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 14 }
});

export default ProductCard;