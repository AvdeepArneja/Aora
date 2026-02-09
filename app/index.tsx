import { StyleSheet, Text, View, ScrollView, Image } from "react-native";
import React, { use, useEffect } from "react";
import { Redirect,router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { images } from "../constants";
import CustomButton from "../components/CustomButton";
import { StatusBar } from "expo-status-bar";
import { useGlobalContext } from "@/Context/GlobalProvider";

 const Index = () => {

  const handlePress = () => {
    router.push("/(auth)/SignIn");
  }
  
  const {isLoading,isLoggedIn} = useGlobalContext()
  
  useEffect(() => {
    if (!isLoading && isLoggedIn) {
      router.replace("/(tabs)/home");
    }
  }, [isLoading, isLoggedIn]);
  
  if (isLoading) return null;

  return (
    <SafeAreaView className="bg-primary text-white flex-1">
      <ScrollView
        contentContainerStyle={{
        flexGrow: 1,
        paddingBottom: 60,
      }}
      showsVerticalScrollIndicator={false}
      >
        <View className="w-full h-[500px] items-center p-4">
          <Image
            source={images.logo}
            className="w-[130px] h-[80px]"
            resizeMode="contain"
          ></Image>
          <Image
            source={images.cards}
            className="max-w-[380px] w-full h-[300px] mt-10"
            resizeMode="contain"
          ></Image>
          <View className="relative m-5">
            <Text className="text-3xl text-bold text-white text-center">
              Discover Endless Possibilities with
              <Text className="text-secondary-200"> Aora</Text>
            </Text>
            <Image
              source={images.path}
              className="w-[136px] h-[15px] absolute -bottom-3 -right-2"
              resizeMode="contain"
            ></Image>
          </View>
          <Text className="text-gray-100 text-m text-center mt-7 ">
            Where Consistency meets innovation: embark a journey of limitless
            exploration with Aora{" "}
          </Text>
          <CustomButton title="Continue with Email" onPress={() => handlePress()}/>
        </View>
      </ScrollView>
      <StatusBar backgroundColor="#161622" style="light"/>
    </SafeAreaView>
  );
};

export default Index;
