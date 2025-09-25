import React, { useContext } from "react";
import { 
  View, 
  Text, 
  SafeAreaView, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  Image 
} from "react-native";
import { CartContext } from "../context/CartContext";
import Icon from "react-native-vector-icons/Ionicons";

const CartScreen = ({ navigation }) => {
  const { cartItems, removeFromCart, getTotalPrice } = useContext(CartContext);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header with Back Button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.heading}>My Cart</Text>
        <View style={{ width: 28 }} /> {/* Placeholder to center title */}
      </View>

      {cartItems.length === 0 ? (
        <Text style={styles.emptyText}>Your cart is empty.</Text>
      ) : (
        <>
          <FlatList
            data={cartItems}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <Image source={{ uri: item.image }} style={styles.image} />
                <View style={styles.info}>
                  <Text style={styles.title}>{item.title}</Text>
                  <Text style={styles.price}>${item.price.toFixed(2)}</Text>
                </View>
                <TouchableOpacity 
                  onPress={() => removeFromCart(item.id)} 
                  style={styles.removeButton}
                >
                  <Text style={styles.removeText}>Remove</Text>
                </TouchableOpacity>
              </View>
            )}
          />
          <View style={styles.totalContainer}>
            <Text style={styles.totalText}>Total: ${getTotalPrice().toFixed(2)}</Text>
          </View>
        </>
      )}
    </SafeAreaView>
  );
};

export default CartScreen;

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#1F2029", 
    padding: 10 
  },
  header: { 
    flexDirection: "row", 
    alignItems: "center", 
    justifyContent: "space-between", 
    marginBottom: 10 
  },
  heading: { 
    fontSize: 28, 
    fontWeight: "bold", 
    color: "white", 
    textAlign: "center", 
    flex: 1 
  },
  emptyText: { 
    color: "#aaa", 
    fontSize: 18, 
    textAlign: "center", 
    marginTop: 20 
  },
  card: { 
    flexDirection: "row", 
    backgroundColor: "#2A2B37", 
    borderRadius: 10, 
    padding: 10, 
    marginVertical: 6, 
    alignItems: "center" 
  },
  image: { 
    width: 70, 
    height: 70, 
    resizeMode: "contain", 
    borderRadius: 8, 
    marginRight: 12, 
    backgroundColor: "#fff" 
  },
  info: { 
    flex: 1 
  },
  title: { 
    color: "white", 
    fontSize: 14, 
    fontWeight: "600" 
  },
  price: { 
    color: "#4CAF50", 
    fontSize: 16, 
    fontWeight: "bold", 
    marginTop: 5 
  },
  removeButton: { 
    backgroundColor: "red", 
    paddingVertical: 6, 
    paddingHorizontal: 12, 
    borderRadius: 5 
  },
  removeText: { 
    color: "white", 
    fontSize: 14 
  },
  totalContainer: { 
    padding: 15, 
    borderTopWidth: 1, 
    borderTopColor: "#444", 
    alignItems: "center", 
    marginTop: 10 
  },
  totalText: { 
    color: "#4CAF50", 
    fontSize: 20, 
    fontWeight: "bold" 
  }
});

