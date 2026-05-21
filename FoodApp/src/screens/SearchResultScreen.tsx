import React, { useState, useMemo } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  FlatList,
  TextInput,
} from "react-native";
import { ArrowLeft, Search, Sliders } from "lucide-react-native";
import FoodCard from "../components/FoodCard";
import { Food, foodMockData } from "../constants/foodData";
import { colors } from "../styles/colors";

type SearchResultScreenProps = {
  keyword: string;
  onBack: () => void;
  onFoodPress: (food: Food) => void;
  onFilterPress: () => void;
};

export default function SearchResultScreen({
  keyword,
  onBack,
  onFoodPress,
  onFilterPress,
}: SearchResultScreenProps) {
  const [sortBy, setSortBy] = useState<"none" | "price-asc" | "price-desc">(
    "none"
  );
  const [searchText, setSearchText] = useState(keyword);

  // Filter và search results
  const filteredResults = useMemo(() => {
    let results = foodMockData.filter((food) => {
      const searchLower = searchText.toLowerCase();
      return (
        food.name.toLowerCase().includes(searchLower) ||
        food.category.toLowerCase().includes(searchLower) ||
        food.restaurant.toLowerCase().includes(searchLower)
      );
    });

    // Sort
    if (sortBy === "price-asc") {
      results.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      results.sort((a, b) => b.price - a.price);
    }

    return results;
  }, [searchText, sortBy]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.grayBg }}>
      <View style={{ flex: 1, paddingHorizontal: 16 }}>
        {/* Header */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 12,
            marginBottom: 16,
            marginTop: 12,
          }}
        >
          <TouchableOpacity onPress={onBack}>
            <ArrowLeft size={24} color={colors.dark} />
          </TouchableOpacity>
          <Text
            style={{
              fontSize: 18,
              fontWeight: "700",
              color: colors.dark,
              flex: 1,
            }}
            numberOfLines={1}
          >
            {searchText}
          </Text>
        </View>

        {/* Search & Filter Row */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 8,
            marginBottom: 16,
          }}
        >
          {/* Search Input */}
          <View
            style={{
              flex: 1,
              flexDirection: "row",
              alignItems: "center",
              height: 44,
              backgroundColor: colors.white,
              borderRadius: 22,
              paddingHorizontal: 12,
              gap: 8,
              elevation: 1,
            }}
          >
            <Search size={18} color={colors.orange} />
            <TextInput
              placeholder="Tìm kiếm..."
              placeholderTextColor={colors.placeholder}
              style={{
                flex: 1,
                fontSize: 14,
                color: colors.dark,
              }}
              value={searchText}
              onChangeText={setSearchText}
            />
          </View>

          {/* Filter Button */}
          <TouchableOpacity
            onPress={onFilterPress}
            style={{
              width: 44,
              height: 44,
              backgroundColor: colors.orange,
              borderRadius: 22,
              justifyContent: "center",
              alignItems: "center",
              elevation: 2,
            }}
          >
            <Sliders size={20} color={colors.white} />
          </TouchableOpacity>
        </View>

        {/* Sort Options */}
        <View
          style={{
            flexDirection: "row",
            gap: 8,
            marginBottom: 16,
          }}
        >
          <TouchableOpacity
            onPress={() => setSortBy("price-asc")}
            style={{
              paddingVertical: 8,
              paddingHorizontal: 12,
              backgroundColor:
                sortBy === "price-asc" ? colors.orange : colors.white,
              borderRadius: 16,
              elevation: 1,
            }}
          >
            <Text
              style={{
                fontSize: 12,
                fontWeight: "600",
                color:
                  sortBy === "price-asc" ? colors.white : colors.dark,
              }}
            >
              Giá tăng dần
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setSortBy("price-desc")}
            style={{
              paddingVertical: 8,
              paddingHorizontal: 12,
              backgroundColor:
                sortBy === "price-desc" ? colors.orange : colors.white,
              borderRadius: 16,
              elevation: 1,
            }}
          >
            <Text
              style={{
                fontSize: 12,
                fontWeight: "600",
                color:
                  sortBy === "price-desc" ? colors.white : colors.dark,
              }}
            >
              Giá giảm dần
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setSortBy("none")}
            style={{
              paddingVertical: 8,
              paddingHorizontal: 12,
              backgroundColor:
                sortBy === "none" ? colors.orange : colors.white,
              borderRadius: 16,
              elevation: 1,
            }}
          >
            <Text
              style={{
                fontSize: 12,
                fontWeight: "600",
                color: sortBy === "none" ? colors.white : colors.dark,
              }}
            >
              Xóa bộ lọc
            </Text>
          </TouchableOpacity>
        </View>

        {/* Results Count */}
        <Text
          style={{
            fontSize: 13,
            color: colors.placeholder,
            marginBottom: 12,
          }}
        >
          {filteredResults.length} kết quả
        </Text>

        {/* Food List */}
        {filteredResults.length > 0 ? (
          <FlatList
            data={filteredResults}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <FoodCard
                food={item}
                onPress={onFoodPress}
              />
            )}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        ) : (
          <View
            style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: colors.placeholder,
              }}
            >
              Không tìm thấy kết quả
            </Text>
            <Text
              style={{
                fontSize: 13,
                color: colors.placeholder,
                marginTop: 8,
              }}
            >
              Hãy thử tìm kiếm với từ khác
            </Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
