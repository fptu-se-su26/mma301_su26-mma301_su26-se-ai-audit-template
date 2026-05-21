import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { ArrowLeft, Search, Clock } from "lucide-react-native";
import { colors } from "../styles/colors";

type SearchScreenProps = {
  onBack: () => void;
  onSearch: (keyword: string) => void;
};

export default function SearchScreen({
  onBack,
  onSearch,
}: SearchScreenProps) {
  const [searchText, setSearchText] = useState("");

  const recentSearches = [
    "Phở bò",
    "Cơm gà",
    "Bánh mì",
    "Cà phê",
    "Hải sản",
  ];

  const popularSearches = [
    "Đồ ăn nhanh",
    "Gà rán",
    "Pizza",
    "Burger",
    "Mì",
    "Bún chả",
  ];

  const handleSearch = () => {
    if (searchText.trim()) {
      onSearch(searchText);
    }
  };

  const handleRecentSearch = (text: string) => {
    setSearchText(text);
    onSearch(text);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.grayBg }}>
      <ScrollView
        style={{ flex: 1, paddingHorizontal: 20 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 12,
            marginBottom: 24,
            marginTop: 16,
          }}
        >
          <TouchableOpacity onPress={onBack}>
            <ArrowLeft size={24} color={colors.dark} />
          </TouchableOpacity>
          <Text
            style={{
              fontSize: 20,
              fontWeight: "700",
              color: colors.dark,
            }}
          >
            Tìm kiếm
          </Text>
        </View>

        {/* Search Input */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            height: 50,
            backgroundColor: colors.white,
            borderRadius: 25,
            paddingHorizontal: 16,
            gap: 12,
            marginBottom: 28,
            elevation: 2,
          }}
        >
          <Search size={20} color={colors.orange} />
          <TextInput
            placeholder="Tìm kiếm món ăn..."
            placeholderTextColor={colors.placeholder}
            style={{
              flex: 1,
              fontSize: 16,
              color: colors.dark,
            }}
            value={searchText}
            onChangeText={setSearchText}
            onSubmitEditing={handleSearch}
          />
        </View>

        {/* Recent Searches */}
        <View style={{ marginBottom: 32 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 8,
              marginBottom: 12,
            }}
          >
            <Clock size={18} color={colors.dark} />
            <Text
              style={{
                fontSize: 16,
                fontWeight: "700",
                color: colors.dark,
              }}
            >
              Tìm kiếm gần đây
            </Text>
          </View>

          <View style={{ gap: 8 }}>
            {recentSearches.map((search, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handleRecentSearch(search)}
                style={{
                  paddingVertical: 12,
                  paddingHorizontal: 16,
                  backgroundColor: colors.white,
                  borderRadius: 8,
                  elevation: 1,
                }}
              >
                <Text style={{ fontSize: 14, color: colors.dark }}>
                  {search}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Popular Searches */}
        <View>
          <Text
            style={{
              fontSize: 16,
              fontWeight: "700",
              color: colors.dark,
              marginBottom: 12,
            }}
          >
            Xu hướng tìm kiếm
          </Text>

          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            {popularSearches.map((search, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handleRecentSearch(search)}
                style={{
                  paddingVertical: 8,
                  paddingHorizontal: 14,
                  backgroundColor: colors.orange,
                  borderRadius: 20,
                }}
              >
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: "600",
                    color: colors.white,
                  }}
                >
                  {search}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
