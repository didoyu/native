import { FontAwesome } from "@expo/vector-icons";
import { useState } from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

const Home = () => {
  const [userName] = useState("John Doe");
  const [searchText, setSearchText] = useState("");

  const popularOrders = [
    { id: "1", name: "Cheese Burger", price: "₱120", image: require("../../assets/images/burger.png") },
    { id: "2", name: "Pepperoni Pizza", price: "₱350", image: require("../../assets/images/pizza.png") },
    { id: "3", name: "Sushi Roll", price: "₱250", image: require("../../assets/images/pasta.png") },
    { id: "4", name: "Milk Tea", price: "₱100", image: require("../../assets/images/pizza.png") },
    { id: "5", name: "Fried Chicken", price: "₱180", image: require("../../assets/images/burger.png") },
  ];

  const filteredFoods = popularOrders.filter((item) =>
    item.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* Header Bar */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>QuickBite</Text>
        <TouchableOpacity>
          <FontAwesome name="shopping-cart" size={22} color="#DA7807" />
        </TouchableOpacity>
      </View>

      {/* Welcome Text */}
      <Text style={styles.welcomeText}>
        Welcome, <Text style={styles.userName}>{userName}</Text>
      </Text>

      {/* Search Bar */}
      <TextInput
        style={styles.searchBar}
        placeholder="Search for your favorite food..."
        placeholderTextColor="#888"
        value={searchText}
        onChangeText={setSearchText}
      />

      {/* Scrollable Content */}
      <ScrollView
        style={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 50 }}
      >
        {/* Popular Orders Section */}
        <Text style={styles.sectionTitle}>Popular Orders</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
        >
          {filteredFoods.map((item) => (
            <View key={item.id} style={styles.foodCard}>
              <Image source={item.image} style={styles.foodImage} />
              <Text style={styles.foodName}>{item.name}</Text>
              <Text style={styles.foodPrice}>{item.price}</Text>
              <TouchableOpacity
                style={styles.buyButton}
                onPress={() => alert(`You selected ${item.name}`)}
              >
                <Text style={styles.buyText}>Buy</Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>

        {/* Promo / Coupons Section */}
        <View style={styles.promoContainer}>
          <Text style={styles.promoTitle}>🎁 Special Coupons</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.couponList}
          >
            <View style={styles.couponCard}>
              <Text style={styles.couponDiscount}>20% OFF</Text>
              <Text style={styles.couponDesc}>On all pizza orders 🍕</Text>
            </View>
            <View style={styles.couponCard}>
              <Text style={styles.couponDiscount}>₱50 OFF</Text>
              <Text style={styles.couponDesc}>For first-time orders 🥳</Text>
            </View>
            <View style={styles.couponCard}>
              <Text style={styles.couponDiscount}>Free Delivery</Text>
              <Text style={styles.couponDesc}>On orders above ₱300 🚴</Text>
            </View>
          </ScrollView>
        </View>

        {/* Delivery Banner */}
        <View style={styles.deliveryContainer}>
          <Text style={styles.deliveryTitle}>🚴 Fast Delivery, Fresh Meals</Text>
          <Text style={styles.deliveryText}>
            Get your favorite dishes delivered hot and fresh to your doorstep in
            minutes!
          </Text>
          <TouchableOpacity style={styles.orderNowButton}>
            <Text style={styles.orderNowText}>Order Now</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fefaf5",
    paddingTop: 60,
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: { fontSize: 30, fontWeight: "900", color: "#DA7807" },

  welcomeText: { fontSize: 16, color: "#666", marginTop: 8 },
  userName: { color: "#DA7807", fontWeight: "bold" },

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
    marginTop: 10,
    marginBottom: 10,
  },

  scrollContent: { flex: 1 },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#DA7807",
    marginBottom: 10,
  },
  horizontalList: {
    paddingBottom: 10,
    gap: 15,
  },

  // ✅ Wider Food Cards
  foodCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    width: width * 0.7, // 70% of screen width
    padding: 15,
    marginRight: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
    alignItems: "center",
  },
  foodImage: {
    width: "100%",
    height: 150,
    borderRadius: 16,
    marginBottom: 10,
  },
  foodName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#333",
    textAlign: "center",
  },
  foodPrice: {
    fontSize: 16,
    color: "#DA7807",
    fontWeight: "700",
    marginVertical: 6,
  },
  buyButton: {
    backgroundColor: "#DA7807",
    paddingVertical: 10,
    borderRadius: 25,
    width: "85%",
  },
  buyText: { color: "#fff", fontWeight: "600", textAlign: "center" },

  promoContainer: { marginTop: 25 },
  promoTitle: { fontSize: 18, fontWeight: "700", color: "#DA7807", marginBottom: 10 },
  couponList: { gap: 15 },
  couponCard: { backgroundColor: "#FFF2E5", borderRadius: 16, padding: 15, width: 180, elevation: 2 },
  couponDiscount: { fontSize: 18, fontWeight: "bold", color: "#DA7807" },
  couponDesc: { fontSize: 14, color: "#555", marginTop: 5 },

  deliveryContainer: { backgroundColor: "#FFF6E9", borderRadius: 20, padding: 20, marginTop: 25, alignItems: "center" },
  deliveryTitle: { fontSize: 18, fontWeight: "700", color: "#DA7807", marginBottom: 5 },
  deliveryText: { fontSize: 14, color: "#555", textAlign: "center", marginBottom: 15 },
  orderNowButton: { backgroundColor: "#DA7807", borderRadius: 25, paddingHorizontal: 20, paddingVertical: 10 },
  orderNowText: { color: "#fff", fontWeight: "bold", fontSize: 14 },
});
