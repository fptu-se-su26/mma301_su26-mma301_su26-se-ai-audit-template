import React, { useState } from "react";

import LoginScreen from "../src/screens/LoginScreen";
import LandingScreen from "../src/screens/LandingScreen";
import SearchScreen from "../src/screens/SearchScreen";
import SearchResultScreen from "../src/screens/SearchResultScreen";
import FilterScreen from "../src/screens/FilterScreen";
import FoodDetailScreen from "../src/screens/FoodDetailScreen";
import { Food } from "../src/constants/foodData";

type ScreenType =
  | "login"
  | "landing"
  | "search"
  | "search-result"
  | "filter"
  | "food-detail";

export default function Page() {
  const [screen, setScreen] = useState<ScreenType>("login");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [selectedFood, setSelectedFood] = useState<Food | null>(null);

  if (screen === "landing") {
    return (
      <LandingScreen
        onBack={() => setScreen("login")}
        onSearch={(keyword) => {
          setSearchKeyword(keyword);
          setScreen("search-result");
        }}
      />
    );
  }

  if (screen === "search") {
    return (
      <SearchScreen
        onBack={() => setScreen("landing")}
        onSearch={(keyword) => {
          setSearchKeyword(keyword);
          setScreen("search-result");
        }}
      />
    );
  }

  if (screen === "search-result") {
    return (
      <SearchResultScreen
        keyword={searchKeyword}
        onBack={() => setScreen("landing")}
        onFoodPress={(food) => {
          setSelectedFood(food);
          setScreen("food-detail");
        }}
        onFilterPress={() => setScreen("filter")}
      />
    );
  }

  if (screen === "filter") {
    return (
      <FilterScreen
        onBack={() => setScreen("search-result")}
        onApply={() => {
          // Filter logic can be implemented here
          setScreen("search-result");
        }}
      />
    );
  }

  if (screen === "food-detail" && selectedFood) {
    return (
      <FoodDetailScreen
        food={selectedFood}
        onBack={() => setScreen("search-result")}
      />
    );
  }

  return (
    <LoginScreen
      onLogin={() => setScreen("landing")}
    />
  );
}