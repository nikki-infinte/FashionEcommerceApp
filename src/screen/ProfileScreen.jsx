import React from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Icon from "react-native-vector-icons/Ionicons";

const ProfileScreen = () => {
  return (
    <LinearGradient
      colors={["#FDF0F3", "#fbdbe3"]}
      style={styles.container}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.imageWrapper}>
            <Image
              source={require("../assets/appgirl.jpg")}
              style={styles.profileImage}
            />
            <TouchableOpacity style={styles.editIcon}>
              <Icon name="camera" size={16} color="#fff" />
            </TouchableOpacity>
          </View>

          <Text style={styles.name}>Nikita Pawar</Text>
          <Text style={styles.email}>nikita@email.com</Text>
        </View>

        {/* Orders Section */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Orders</Text>

          <View style={styles.orderItem}>
            <View>
              <Text style={styles.orderId}>Order #12345</Text>
              <Text style={styles.orderDate}>12 Jan 2026</Text>
            </View>
            <Text style={styles.orderStatus}>Delivered</Text>
          </View>

          <View style={styles.orderItem}>
            <View>
              <Text style={styles.orderId}>Order #12312</Text>
              <Text style={styles.orderDate}>05 Jan 2026</Text>
            </View>
            <Text style={[styles.orderStatus, { color: "#FF9800" }]}>
              Shipped
            </Text>
          </View>
        </View>

        {/* Options */}
        <View style={styles.card}>
          <ProfileOption icon="location-outline" label="My Addresses" />
          <ProfileOption icon="heart-outline" label="Wishlist" />
          <ProfileOption icon="card-outline" label="Payment Methods" />
          <ProfileOption icon="settings-outline" label="Settings" />
          <ProfileOption icon="log-out-outline" label="Logout" danger />
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const ProfileOption = ({ icon, label, danger }) => {
  return (
    <TouchableOpacity style={styles.option}>
      <View style={styles.optionLeft}>
        <Icon
          name={icon}
          size={20}
          color={danger ? "#E53935" : "#555"}
        />
        <Text
          style={[
            styles.optionText,
            danger && { color: "#E53935" },
          ]}
        >
          {label}
        </Text>
      </View>
      <Icon name="chevron-forward" size={18} color="#999" />
    </TouchableOpacity>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  profileHeader: {
    alignItems: "center",
    marginBottom: 30,
  },

  imageWrapper: {
    position: "relative",
  },

  profileImage: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 2,
    borderColor: "#fff",
  },

  editIcon: {
    position: "absolute",
    bottom: 5,
    right: 5,
    backgroundColor: "#000",
    borderRadius: 15,
    padding: 6,
  },

  name: {
    fontSize: 20,
    fontWeight: "600",
    marginTop: 10,
  },

  email: {
    fontSize: 14,
    color: "#777",
    marginTop: 2,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
  },

  orderItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderColor: "#eee",
  },

  orderId: {
    fontSize: 14,
    fontWeight: "500",
  },

  orderDate: {
    fontSize: 12,
    color: "#777",
  },

  orderStatus: {
    fontSize: 13,
    color: "#4CAF50",
    fontWeight: "500",
  },

  option: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 0.5,
    borderColor: "#eee",
  },

  optionLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  optionText: {
    fontSize: 15,
    color: "#333",
  },
});
