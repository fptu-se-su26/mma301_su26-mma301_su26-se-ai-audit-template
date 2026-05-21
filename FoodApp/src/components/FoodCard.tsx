import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { Star } from "lucide-react-native";
import { Food } from "../constants/foodData";
import { colors } from "../styles/colors";

type FoodCardProps = {
  food: Food;
  onPress: (food: Food) => void;
};

export default function FoodCard({ food, onPress }: FoodCardProps) {
  return (
    <TouchableOpacity
      style={{
        backgroundColor: colors.white,
        borderRadius: 12,
        overflow: "hidden",
        marginBottom: 12,
        elevation: 2,
      }}
      onPress={() => onPress(food)}
    >
      <Image
        source={{ uri: food.image }}
        style={{
          width: "100%",
          height: 150,
          backgroundColor: colors.grayBg,
        }}
      />

      <View style={{ padding: 12 }}>
        {/* Name */}
        <Text
          style={{
            fontSize: 16,
            fontWeight: "700",
            color: colors.dark,
            marginBottom: 4,
          }}
          numberOfLines={2}
        >
          {food.name}
        </Text>

        {/* Restaurant */}
        <Text
          style={{
            fontSize: 13,
            color: "#999",
            marginBottom: 8,
          }}
        >
          {food.restaurant}
        </Text>

        {/* Rating & Price Row */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 8,
          }}
        >
          {/* Rating */}
          <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
            <Star size={14} color={colors.orange} fill={colors.orange} />
            <Text
              style={{
                fontSize: 13,
                fontWeight: "600",
                color: colors.dark,
              }}
            >
              {food.rating} ({food.reviews})
            </Text>
          </View>

          {/* Price */}
          <Text
            style={{
              fontSize: 16,
              fontWeight: "700",
              color: colors.orange,
            }}
          >
            {food.price.toLocaleString("vi-VN")}₫
          </Text>
        </View>

        {/* Delivery Time */}
        <Text
          style={{
            fontSize: 12,
            color: "#999",
            fontStyle: "italic",
          }}
        >
          {food.deliveryTime}
        </Text>
      </View>
    </TouchableOpacity>
  );
}
