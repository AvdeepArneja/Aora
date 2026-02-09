import {
  FlatList,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
} from "react-native";
import React, { act, useState } from "react";
import { Models } from "react-native-appwrite";
import * as Animatable from "react-native-animatable";
import { icons } from "@/constants";
import { Video, ResizeMode } from "expo-av";

type trendingItemProps = {
  activeItem: any;
  item: any;
};

const zoomIn = {
  0: { scale: 0.9 },
  1: { scale: 1 },
};
const zoomOut = {
  0: { scale: 1 },
  1: { scale: 0.9 },
};

const TrendingItem = ({ activeItem, item }: trendingItemProps) => {
  const [play, setPlay] = useState(false);
  console.log("TrendingItem inside", activeItem, item.$id);
  console.log("this is itemVideo", item.video);
  const isActive = activeItem.$id === item.$id;

  return (
    <Animatable.View
      className="mr-5"
      animation={isActive ? zoomIn : zoomOut}
      duration={500}
    >
      {play ? (
        <Video
          source={{ uri: item.video }}
          style={{
            width: 210, 
            height: 288,
            borderRadius: 33,
            marginTop: 12,
            backgroundColor: "rgba(255,255,255,0.1)",
          }}
          resizeMode={ResizeMode.CONTAIN}
          useNativeControls
          shouldPlay
          onPlaybackStatusUpdate={(status) => {
            if ("didJustFinish" in status && status.didJustFinish) {
              setPlay(false);
            }
          }}
        />
      ) : (
        <TouchableOpacity
          className="relative justify-center items-center"
          activeOpacity={0.7}
          onPress={() => setPlay(true)}
        >
          <ImageBackground
            source={{ uri: item.thumbnail }}
            className="w-52 h-72 rounded-[35px] overflow-hidden shadow-lg shadow-black-/40 my-5 "
            resizeMode="cover"
          />
          <Image
            source={icons.play}
            className="absolute w-10 h-10"
            resizeMode="contain"
          />
        </TouchableOpacity>
      )}
    </Animatable.View>
  );
};

type props = {
  posts: Models.Document[];
};

const Trending = ({ posts }: props) => {
  console.log("this is inside Trending", posts);
  const [activeItem, setActiveItem] = useState(posts[0]);

  type viewableProps = {
    items: any;
  };
  const viewableItemsChanged = ({
    viewableItems,
  }: {
    viewableItems: { item: Models.Document; key: string }[];
  }) => {
    if (viewableItems.length > 0) {
      setActiveItem(viewableItems[0].item);
    }
  };

  return (
    <FlatList
      data={posts}
      keyExtractor={(item) => item.$id}
      renderItem={({ item }) => (
        <TrendingItem activeItem={activeItem} item={item} />
      )}
      horizontal
      onViewableItemsChanged={viewableItemsChanged}
      viewabilityConfig={{
        itemVisiblePercentThreshold: 70,
      }}
      contentOffset={{ x: 170, y: 0 }}
    />
  );
};

export default Trending;
