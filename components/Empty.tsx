import { StyleSheet, Text, View, Image } from "react-native";
import React from "react";
import { images } from "../constants";
import CustomButton from "./CustomButton";
import { router } from "expo-router";

type props = {
  title: string;
  subtitle: string;
};

const Empty = ({ title, subtitle }: props) => {
  return (
    <View className="justify-center items-center">
      <Image
        source={images.empty}
        className="w-[270px] h-[215px]"
        resizeMode="contain"
      />
      <Text className="font-pmedium text-sm text-gray-100 ">{subtitle}</Text>
      <Text className="text-2xl font-semibold text-white">{title}</Text>

      <CustomButton
        title="Create Video"
        onPress={() => router.push("/create")}
      />
    </View>
  );
};

export default Empty;

const styles = StyleSheet.create({});
