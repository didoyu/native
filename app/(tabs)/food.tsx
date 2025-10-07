import { FontAwesome } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const foods = [
  {
    id: 1,
    name: "Cheese Burger",
    category: "Fast Food",
    price: 120,
    image: require("../../assets/images/burger.png"),
  },
  {
    id: 2,
    name: "Pepperoni Pizza",
    category: "Fast Food",
    price: 180,
    image: require("../../assets/images/pizza.png"),
  },
  {
    id: 3,
    name: "Sushi Roll",
    category: "Japanese",
    price: 250,
    image: require("../../assets/images/pasta.png"),
  },
  {
    id: 4,
    name: "Pasta Carbonara",
    category: "Italian",
    price: 200,
    image: require("../../assets/images/burger.png"),
  },
  {
    id: 5,
    name: "Fried Chicken",
    category: "Fast Food",
    price: 150,
    image: require("../../assets/images/pizza.png"),
  },
  {
    id: 6,
    name: "Milk Tea",
    category: "Drinks",
    price: 100,
    image: require("../../assets/images/burger.png"),
  },
];

const Food: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchText, setSearchText] = useState<string>("");

  const categories = ["All", ...new Set(foods.map((item) => item.category))];

  const filteredFoods = foods.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchText.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleBuy = (foodName: string) => {
    Alert.alert("Purchase Confirmed", `You bought ${foodName}!`);
  };

  return (
    <View style={styles.container}>
      {/* Header Bar */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>QuickBite</Text>
        <TouchableOpacity>
          <FontAwesome name="shopping-cart" size={22} color="#DA7807" />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <TextInput
        style={styles.searchBar}
        placeholder="Search for a quick bite..."
        placeholderTextColor="#888"
        value={searchText}
        onChangeText={setSearchText}
      />

      {/* Scrollable Category Bar */}
      <View style={{ marginTop: 10 }}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryContainer}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryButton,
                selectedCategory === category && styles.categoryButtonActive,
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category && styles.categoryTextActive,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Food Grid */}
      <FlatList
        data={filteredFoods}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        contentContainerStyle={styles.foodList}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [
              styles.card,
              pressed && { transform: [{ scale: 0.98 }] },
            ]}
          >
            <Image
              source={item.image}
              style={styles.foodImage}
              resizeMode="cover"
            />
            <Text style={styles.foodName}>{item.name}</Text>
            <Text style={styles.foodPrice}>₱{item.price}</Text>

            <TouchableOpacity
              style={styles.button}
              onPress={() => handleBuy(item.name)}
            >
              <Text style={styles.buttonText}>Buy</Text>
            </TouchableOpacity>
          </Pressable>
        )}
      />
    </View>
  );
};

export default Food;

// 🧭 Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fefaf5",
    paddingHorizontal: 20,
    paddingTop: 60,
  },

  // HEADER
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  headerTitle: {
    fontSize: 30,
    fontWeight: "900",
    color: "#DA7807",
  },

  // SEARCH
  searchBar: {
    height: 45,
    borderColor: "#ddd",
    borderWidth: 1,
    borderRadius: 25,
    paddingHorizontal: 15,
    fontSize: 16,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },

  // CATEGORY
  categoryContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12, // Increased for full visibility
    paddingHorizontal: 8,
  },
  categoryButton: {
    backgroundColor: "#fff",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 30,
    marginRight: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  categoryButtonActive: {
    backgroundColor: "#DA7807",
  },
  categoryText: {
    fontSize: 16, // slightly larger
    color: "#444",
    fontWeight: "500",
  },
  categoryTextActive: {
    color: "#fff",
    fontWeight: "600",
  },

  // FOOD GRID
  foodList: {
    paddingBottom: 20,
    marginTop: 10,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginBottom: 16,
    alignItems: "center",
    flex: 0.48,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  foodImage: {
    width: "100%",
    height: 120,
    borderRadius: 12,
  },
  foodName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginTop: 8,
    textAlign: "center",
  },
  foodPrice: {
    fontSize: 15,
    color: "#DA7807",
    fontWeight: "700",
    marginVertical: 4,
  },
  button: {
    backgroundColor: "#DA7807",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
    marginTop: 4,
    width: "80%",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    textAlign: "center",
  },
});
