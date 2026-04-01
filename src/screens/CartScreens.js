import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { clearCart } from '../store/cartSlice';
import CartItem from '../components/CartItem';

const CartScreen = () => {
  const { items, total } = useSelector(state => state.cart);
  const dispatch = useDispatch();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Keranjang Saya</Text>
      
      {items.length === 0 ? (
        <Text style={styles.emptyText}>Belum ada barang di keranjang.</Text>
      ) : (
        <>
          <FlatList
            data={items}
            keyExtractor={item => item.id}
            renderItem={({ item }) => <CartItem item={item} />}
            showsVerticalScrollIndicator={false}
          />
          
          <View style={styles.summary}>
            <Text style={styles.totalLabel}>Total Pembayaran:</Text>
            <Text style={styles.totalPrice}>Rp {total.toLocaleString('id-ID')}</Text>
            
            <TouchableOpacity 
              style={styles.btnClear} 
              onPress={() => dispatch(clearCart())}
            >
              <Text style={styles.btnClearText}>Kosongkan Semua</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#F8FAFC' }, 
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 16, color: '#334155' },
  emptyText: { textAlign: 'center', marginTop: 50, fontSize: 16, color: '#94A3B8' },
  summary: { 
    padding: 20, 
    backgroundColor: '#FFFFFF', 
    borderRadius: 16, 
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginTop: 10
  },
  totalLabel: { fontSize: 14, color: '#3667ac' },
  totalPrice: { fontSize: 24, fontWeight: 'bold', color: '#1E293B', marginBottom: 16 },
  btnClear: {
    backgroundColor: '#3667ac', 
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnClearText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 16 }
});

export default CartScreen;