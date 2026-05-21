import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { ArrowLeft, Check } from "lucide-react-native";
import { colors } from "../styles/colors";

type FilterScreenProps = {
  onBack: () => void;
  onApply: (filter: {
    priceRange?: { min: number; max: number };
    sortBy?: "asc" | "desc";
  }) => void;
};

export default function FilterScreen({ onBack, onApply }: FilterScreenProps) {
  const [selectedSort, setSelectedSort] = useState<"asc" | "desc" | null>(null);
  const [selectedPriceRange, setSelectedPriceRange] = useState<string | null>(
    null
  );

  const priceRanges = [
    { label: "Dưới 20.000₫", min: 0, max: 20000 },
    { label: "20.000₫ - 50.000₫", min: 20000, max: 50000 },
    { label: "50.000₫ - 100.000₫", min: 50000, max: 100000 },
    { label: "Trên 100.000₫", min: 100000, max: Infinity },
  ];

  const handleApply = () => {
    const filter: {
      priceRange?: { min: number; max: number };
      sortBy?: "asc" | "desc";
    } = {};

    if (selectedPriceRange) {
      const range = priceRanges.find((r) => r.label === selectedPriceRange);
      if (range) {
        filter.priceRange = { min: range.min, max: range.max };
      }
    }

    if (selectedSort) {
      filter.sortBy = selectedSort;
    }

    onApply(filter);
    onBack();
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
            Bộ lọc
          </Text>
        </View>

        {/* Price Range Section */}
        <View style={{ marginBottom: 32 }}>
          <Text
            style={{
              fontSize: 16,
              fontWeight: "700",
              color: colors.dark,
              marginBottom: 12,
            }}
          >
            Khoảng giá
          </Text>

          <View style={{ gap: 10 }}>
            {priceRanges.map((range) => (
              <TouchableOpacity
                key={range.label}
                onPress={() => setSelectedPriceRange(range.label)}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  paddingVertical: 12,
                  paddingHorizontal: 16,
                  backgroundColor: colors.white,
                  borderRadius: 8,
                  elevation: 1,
                }}
              >
                <View
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: 4,
                    borderWidth: 2,
                    borderColor: colors.orange,
                    backgroundColor:
                      selectedPriceRange === range.label
                        ? colors.orange
                        : "transparent",
                    justifyContent: "center",
                    alignItems: "center",
                    marginRight: 12,
                  }}
                >
                  {selectedPriceRange === range.label && (
                    <Check size={14} color={colors.white} />
                  )}
                </View>

                <Text
                  style={{
                    fontSize: 15,
                    fontWeight: "500",
                    color: colors.dark,
                  }}
                >
                  {range.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Sort Section */}
        <View style={{ marginBottom: 32 }}>
          <Text
            style={{
              fontSize: 16,
              fontWeight: "700",
              color: colors.dark,
              marginBottom: 12,
            }}
          >
            Sắp xếp theo giá
          </Text>

          <View style={{ gap: 10 }}>
            <TouchableOpacity
              onPress={() => setSelectedSort("asc")}
              style={{
                flexDirection: "row",
                alignItems: "center",
                paddingVertical: 12,
                paddingHorizontal: 16,
                backgroundColor: colors.white,
                borderRadius: 8,
                elevation: 1,
              }}
            >
              <View
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 4,
                  borderWidth: 2,
                  borderColor: colors.orange,
                  backgroundColor:
                    selectedSort === "asc" ? colors.orange : "transparent",
                  justifyContent: "center",
                  alignItems: "center",
                  marginRight: 12,
                }}
              >
                {selectedSort === "asc" && (
                  <Check size={14} color={colors.white} />
                )}
              </View>

              <Text
                style={{
                  fontSize: 15,
                  fontWeight: "500",
                  color: colors.dark,
                }}
              >
                Giá tăng dần (Thấp → Cao)
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setSelectedSort("desc")}
              style={{
                flexDirection: "row",
                alignItems: "center",
                paddingVertical: 12,
                paddingHorizontal: 16,
                backgroundColor: colors.white,
                borderRadius: 8,
                elevation: 1,
              }}
            >
              <View
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 4,
                  borderWidth: 2,
                  borderColor: colors.orange,
                  backgroundColor:
                    selectedSort === "desc" ? colors.orange : "transparent",
                  justifyContent: "center",
                  alignItems: "center",
                  marginRight: 12,
                }}
              >
                {selectedSort === "desc" && (
                  <Check size={14} color={colors.white} />
                )}
              </View>

              <Text
                style={{
                  fontSize: 15,
                  fontWeight: "500",
                  color: colors.dark,
                }}
              >
                Giá giảm dần (Cao → Thấp)
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Apply Button */}
      <View style={{ paddingHorizontal: 20, paddingBottom: 16 }}>
        <TouchableOpacity
          onPress={handleApply}
          style={{
            height: 50,
            backgroundColor: colors.orange,
            borderRadius: 25,
            justifyContent: "center",
            alignItems: "center",
            elevation: 2,
          }}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: "700",
              color: colors.white,
            }}
          >
            Áp dụng bộ lọc
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
