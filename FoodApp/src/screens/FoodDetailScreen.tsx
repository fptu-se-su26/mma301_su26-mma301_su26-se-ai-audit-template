import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import {
  ArrowLeft,
  Star,
  Plus,
  Minus,
  ShoppingCart,
  MapPin,
  Clock,
} from "lucide-react-native";
import { Food } from "../constants/foodData";
import { colors } from "../styles/colors";

type FoodDetailScreenProps = {
  food: Food;
  onBack: () => void;
};

export default function FoodDetailScreen({
  food,
  onBack,
}: FoodDetailScreenProps) {
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    // TODO: Implement add to cart functionality
    alert(`Đã thêm ${quantity} ${food.name} vào giỏ hàng!`);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.grayBg }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image Section */}
        <View style={{ position: "relative" }}>
          <Image
            source={{ uri: food.image }}
            style={{
              width: "100%",
              height: 280,
              backgroundColor: colors.grayBg,
            }}
          />

          {/* Back Button */}
          <TouchableOpacity
            onPress={onBack}
            style={{
              position: "absolute",
              top: 12,
              left: 16,
              width: 40,
              height: 40,
              backgroundColor: colors.white,
              borderRadius: 20,
              justifyContent: "center",
              alignItems: "center",
              elevation: 3,
            }}
          >
            <ArrowLeft size={22} color={colors.dark} />
          </TouchableOpacity>
        </View>

        {/* Content Section */}
        <View style={{ paddingHorizontal: 16, paddingTop: 16 }}>
          {/* Name & Price */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: 12,
            }}
          >
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontSize: 20,
                  fontWeight: "700",
                  color: colors.dark,
                  marginBottom: 4,
                }}
              >
                {food.name}
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  color: colors.placeholder,
                }}
              >
                {food.restaurant}
              </Text>
            </View>

            <Text
              style={{
                fontSize: 20,
                fontWeight: "700",
                color: colors.orange,
              }}
            >
              {food.price.toLocaleString("vi-VN")}₫
            </Text>
          </View>

          {/* Rating & Review */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 12,
              marginBottom: 20,
              paddingBottom: 16,
              borderBottomWidth: 1,
              borderBottomColor: colors.border,
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
              <Star size={16} color={colors.orange} fill={colors.orange} />
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "600",
                  color: colors.dark,
                }}
              >
                {food.rating}
              </Text>
            </View>

            <Text style={{ fontSize: 13, color: colors.placeholder }}>
              ({food.reviews} nhận xét)
            </Text>
          </View>

          {/* Description */}
          <Text
            style={{
              fontSize: 14,
              lineHeight: 20,
              color: colors.dark,
              marginBottom: 20,
            }}
          >
            {food.description}
          </Text>

          {/* Restaurant Info */}
          <View style={{ marginBottom: 20 }}>
            <Text
              style={{
                fontSize: 14,
                fontWeight: "600",
                color: colors.dark,
                marginBottom: 8,
              }}
            >
              Thông tin nhà hàng
            </Text>

            <View style={{ gap: 12 }}>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <MapPin size={18} color={colors.orange} />
                <Text
                  style={{
                    fontSize: 13,
                    color: colors.dark,
                    flex: 1,
                  }}
                >
                  {food.restaurant}
                </Text>
              </View>

              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <Clock size={18} color={colors.orange} />
                <Text
                  style={{
                    fontSize: 13,
                    color: colors.dark,
                  }}
                >
                  Giao hàng: {food.deliveryTime}
                </Text>
              </View>
            </View>
          </View>

          {/* Category */}
          <View
            style={{
              paddingVertical: 8,
              paddingHorizontal: 12,
              backgroundColor: colors.orange,
              borderRadius: 6,
              alignSelf: "flex-start",
              marginBottom: 24,
            }}
          >
            <Text
              style={{
                fontSize: 12,
                fontWeight: "600",
                color: colors.white,
              }}
            >
              {food.category}
            </Text>
          </View>

          {/* Quantity Section */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 20,
            }}
          >
            <Text
              style={{
                fontSize: 14,
                fontWeight: "600",
                color: colors.dark,
              }}
            >
              Số lượng
            </Text>

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 12,
                backgroundColor: colors.white,
                borderRadius: 8,
                paddingHorizontal: 12,
                paddingVertical: 8,
                elevation: 1,
              }}
            >
              <TouchableOpacity
                onPress={() => quantity > 1 && setQuantity(quantity - 1)}
              >
                <Minus
                  size={18}
                  color={quantity > 1 ? colors.orange : colors.placeholder}
                />
              </TouchableOpacity>

              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "700",
                  color: colors.dark,
                  minWidth: 30,
                  textAlign: "center",
                }}
              >
                {quantity}
              </Text>

              <TouchableOpacity onPress={() => setQuantity(quantity + 1)}>
                <Plus size={18} color={colors.orange} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Add to Cart Button */}
      <View
        style={{
          paddingHorizontal: 16,
          paddingBottom: 16,
          backgroundColor: colors.grayBg,
          paddingTop: 12,
          borderTopWidth: 1,
          borderTopColor: colors.border,
        }}
      >
        <TouchableOpacity
          onPress={handleAddToCart}
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            height: 52,
            backgroundColor: colors.orange,
            borderRadius: 26,
            gap: 10,
            elevation: 2,
          }}
        >
          <ShoppingCart size={20} color={colors.white} />
          <Text
            style={{
              fontSize: 16,
              fontWeight: "700",
              color: colors.white,
            }}
          >
            Thêm vào giỏ hàng
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
