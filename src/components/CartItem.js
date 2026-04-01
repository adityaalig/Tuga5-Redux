import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import { incrementQuantity, decrementQuantity, removeItem } from '../store/cartSlice';

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <View style={styles.container}>
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>Rp {item.price.toLocaleString('id-ID')}</Text>
      </View>
      
      <View style={styles.quantityContainer}>
        <TouchableOpacity style={styles.btnQty} onPress={() => dispatch(decrementQuantity(item.id))}>
          <Text style={styles.btnQtyText}>-</Text>
        </TouchableOpacity>
        
        <Text style={styles.qtyText}>{item.quantity}</Text>
        
        <TouchableOpacity style={styles.btnQty} onPress={() => dispatch(incrementQuantity(item.id))}>
          <Text style={styles.btnQtyText}>+</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.btnDelete} onPress={() => dispatch(removeItem(item.id))}>
        <Text style={styles.btnDeleteText}>X</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flexDirection: 'row', 
    padding: 16, 
    backgroundColor: '#FFFFFF', 
    marginBottom: 10, 
    alignItems: 'center', 
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0', 
  },
  info: { flex: 1 },
  name: { fontWeight: 'bold', fontSize: 16, color: '#475569' }, 
  price: { color: '#64748B', marginTop: 4 }, 
  quantityContainer: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginHorizontal: 12,
    gap: 12, 
  },
  btnQty: { 
    width: 32, 
    height: 32, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#FFFFFF',
    borderRadius: 8, 
    borderWidth: 1,
    borderColor: '#CBD5E1'
  },
  btnQtyText: { fontSize: 18, fontWeight: 'bold', color: '#475569' }, 
  qtyText: { fontSize: 18, fontWeight: 'bold', color: '#334155', minWidth: 24, textAlign: 'center' }, 
  btnDelete: { 
    paddingHorizontal: 12, 
    paddingVertical: 8, 
    backgroundColor: '#3667ac', 
    borderRadius: 8 
  },
  btnDeleteText: { color: '#FFFFFF', fontWeight: 'bold' }
});

export default CartItem;