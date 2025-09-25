import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Image,
  TextInput,
} from "react-native";
import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { CartContext } from "../context/CartContext";

const HomescreenComponent = ({ navigation }) => {
  const [productList, setProductList] = useState([]);
  const [filteredList, setFilteredList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const { cartItems } = useContext(CartContext);

  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = () => {
    setLoading(true);
    setError(null);
    axios.get("https://fakestoreapi.com/products")
      .then((response) => {
        const data = response.data || [];
        setProductList(data);
        setFilteredList(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load data. Please try again.");
        setLoading(false);
      });
  };

  const handleSearch = (text) => {
    setSearchQuery(text);
    if (text.trim() === "") {
      setFilteredList(productList);
    } else {
      const filtered = productList.filter((item) =>
        item.title.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredList(filtered);
    }
  };

  return (
    <SafeAreaView style={styles.Container}>
      <View style={styles.header}>
        <Text style={styles.Heading}>Product List</Text>
        <TouchableOpacity
          style={styles.cartButton}
          onPress={() => navigation.navigate("CartScreen")}
        >
          <Text style={styles.cartText}>Cart ({cartItems.length})</Text>
        </TouchableOpacity>
      </View>

      <TextInput
        style={styles.searchInput}
        placeholder="Search products..."
        placeholderTextColor="#888"
        value={searchQuery}
        onChangeText={handleSearch}
      />

      {loading ? (
        <View style={styles.spinnerContainer}>
          <ActivityIndicator size="large" color="#4CAF50" />
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      ) : error ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity onPress={getProducts} style={styles.retryButton}>
            <Text style={styles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={filteredList}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => navigation.navigate("CategoryList", { product: item })}
            >
              <View style={styles.card}>
                <Image source={{ uri: item.image }} style={styles.image} />
                <View style={styles.info}>
                  <Text style={styles.title} numberOfLines={2}>
                    {item.title}
                  </Text>
                  <Text style={styles.price}>${item.price.toFixed(2)}</Text>
                </View>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </SafeAreaView>
  );
};

export default HomescreenComponent;

const styles = StyleSheet.create({
  Container: { 
    flex: 1, 
    backgroundColor: "#1F2029", 
    padding: 10 
  },
  header: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    alignItems: "center" 
  },
  Heading: { 
    fontFamily: "Poppins-Bold", 
    color: "white", 
    fontSize: 28, 
    paddingVertical: 10 
  },
  cartButton: { 
    backgroundColor: "#4CAF50", 
    padding: 8, 
    borderRadius: 5 
  },
  cartText: { 
    color: "white", 
    fontWeight: "bold" 
  },
  searchInput: { 
    backgroundColor: "#2A2B37", 
    color: "white", 
    padding: 10, 
    borderRadius: 8, 
    marginBottom: 10 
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
    fontWeight: "600", 
    marginBottom: 5 
  },
  price: { 
    color: "#4CAF50", 
    fontSize: 16, 
    fontWeight: "bold" 
  },
  spinnerContainer: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center" 
  },
  loadingText: { 
    color: "white", 
    fontSize: 16, 
    marginTop: 10 
  },
  errorContainer: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center" 
  },
  errorText: { 
    color: "red", 
    fontSize: 18, 
    marginBottom: 10 
  },
  retryButton: { 
    backgroundColor: "#4CAF50", 
    paddingVertical: 10, 
    paddingHorizontal: 20, 
    borderRadius: 5 
  },
  retryButtonText: { 
    color: "white", 
    fontSize: 16 
  },
});

