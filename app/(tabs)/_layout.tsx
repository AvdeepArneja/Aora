import { StyleSheet, Text, View, Image } from "react-native";
import React from "react";
import { Tabs } from "expo-router";
import icons from "../../constants/icons";

const _layout = () => {
  return (
    <>
      <Tabs
        screenOptions={{
          tabBarShowLabel: false,
          tabBarActiveTintColor: "#FFA001",
          tabBarInactiveTintColor: "#CDCDE0",
          tabBarStyle: { backgroundColor: "#161622" ,borderTopColor : "#232533", borderTopWidth : 1 ,height : 84},
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: "Home",
            headerShown: false,
            tabBarIcon: ({ color, focused }) => (
              <View className="items-center justify-center w-20 h-10 mt-1 ">
                <Image
                  source={icons.home}
                  resizeMode="contain"
                  tintColor={focused ? "yellow" : "#9ca3af"}
                  className="w-8 h-8"
                />
                <Text
                  className={`${focused ? "font-psemibold" : "font-pregular"} text-xs text-white`}
                >
                  Home
                </Text>
              </View>
            ),
          }}
        />
        <Tabs.Screen
          name="bookmark"
          options={{
            title: "Bookmark",
            headerShown: false,
            tabBarIcon: ({ color, focused }) => (
              <View className="items-center justify-center w-20 h-10 mt-1 ">
                <Image
                  source={icons.bookmark}
                  resizeMode="contain"
                  tintColor={focused ? "yellow" : "#9ca3af"}
                  className="w-8 h-8"
                />
                <Text
                  className={`${focused ? "font-psemibold" : "font-pregular"} text-xs text-white`}
                >
                  Bookmark
                </Text>
              </View>
            ),
          }}
        />
        <Tabs.Screen
          name="create"
          options={{
            title: "Create",
            headerShown: false,
            tabBarIcon: ({ color, focused }) => (
              <View className="items-center justify-center w-20 h-10 mt-1 ">
                <Image
                  source={icons.plus}
                  resizeMode="contain"
                  tintColor={focused ? "yellow" : "#9ca3af"}
                  className="w-10 h-8"
                />
                <Text
                  className={`${focused ? "font-psemibold" : "font-pregular"} text-xs text-white`}
                >
                  Create
                </Text>
              </View>
            ),
          }}
        />

        <Tabs.Screen
          name="profile"
          options={{
            title: "Profile",
            headerShown: false,
            tabBarIcon: ({ color, focused }) => (
              <View className="items-center justify-center w-20 h-10 mt-1 ">
                <Image
                  source={icons.profile}
                  resizeMode="contain"
                  tintColor={focused ? "yellow" : "#9ca3af"}
                  className="w-8 h-8"
                />
                <Text
                  className={`${focused ? "font-psemibold" : "font-pregular"} text-xs text-white`}
                >
                  Profile
                </Text>
              </View>
            ),
          }}
        />
      </Tabs>
    </>
  );
};

export default _layout;
