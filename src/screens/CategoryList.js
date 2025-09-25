import {
    View,
    Text,
    SafeAreaView,
    StyleSheet,
    TouchableOpacity,
    Image,
    ScrollView,
} from "react-native";
import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import Icon from "react-native-vector-icons/Ionicons";

const CategoryList = ({ route, navigation }) => {
    const { product } = route.params;
    const { addToCart } = useContext(CartContext);

    const handleAddToCart = () => {
        addToCart(product);
        alert(`${product.title} added to cart!`);
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Icon name="arrow-back" size={28} color="white" />
                </TouchableOpacity>
                <Text style={styles.heading}>Product Detail</Text>
                <View style={{ width: 28 }} /> 
            </View>

            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <Image source={{ uri: product.image }} style={styles.image} />
                <Text style={styles.title}>{product.title}</Text>
                <Text style={styles.price}>${product.price.toFixed(2)}</Text>
                <Text style={styles.description}>{product.description}</Text>
                <TouchableOpacity style={styles.button} onPress={handleAddToCart}>
                    <Text style={styles.buttonText}>Add to Cart</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
};

export default CategoryList;

const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        backgroundColor: "#1F2029" 
    },
    header: { 
        flexDirection: "row", 
        alignItems: "center", 
        justifyContent: "space-between", 
        paddingHorizontal: 10, 
        paddingVertical: 10 
    },
    heading: { 
        fontSize: 22, 
        fontWeight: "bold", 
        color: "white", 
        textAlign: "center", 
        flex: 1 
    },
    scrollContainer: { 
        padding: 16, 
        alignItems: "center" 
    },
    image: { 
        width: 250, 
        height: 250, 
        resizeMode: "contain", 
        backgroundColor: "#fff", 
        borderRadius: 10, 
        marginBottom: 20 
    },
    title: { 
        color: "white", 
        fontSize: 20, 
        fontWeight: "bold", 
        textAlign: "center", 
        marginBottom: 10 
    },
    price: { 
        color: "#4CAF50", 
        fontSize: 22, 
        fontWeight: "bold", 
        marginBottom: 15 
    },
    description: { 
        color: "#ddd", 
        fontSize: 16, 
        lineHeight: 22, 
        textAlign: "justify", 
        marginBottom: 30 
    },
    button: { 
        backgroundColor: "#4CAF50", 
        paddingVertical: 12, 
        paddingHorizontal: 30, 
        borderRadius: 8 
    },
    buttonText: { 
        color: "white", 
        fontSize: 18, 
        fontWeight: "600" 
    },
});

