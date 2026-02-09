

import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { useEffect, useState } from "react";
import { Image } from "react-native";
import { icons } from "@/constants";
import { ResizeMode, Video } from "expo-av";
import { useGlobalContext } from "@/Context/GlobalProvider";
import { addBookmark, getBookMarkForVideo, getBookmarksByUser, removeBookmark } from "@/lib/appwrite";

type props = {
  video: any;
};


const VideoCards = ({ video }: props) => {
  console.log("this is a video", video);
  const TEMP_USER = {
    username: "Avdeep",
    avatar: "https://i.pravatar.cc/150?img=3",
  };
  

  const { title, videos, thumbnail } = video;
  const [play, setPlay] = useState(false);
   const [bookmark, setBookmark] = useState(null);

    const { user } = useGlobalContext();
    const [loading, setLoading] = useState(false);

   useEffect(() => {
    if (!user) return;

    (async () => {
      try {
        const existing = await getBookMarkForVideo(user.$id, video.$id);
        setBookmark(existing);
      } catch (err) {
        console.log("Bookmark check error", err);
      }
    })();
  }, []);

  const handleBookmark = async () => {
    if (!user) {
      Alert.alert("Login required");
      return;
    }

    if (loading) return;
    setLoading(true);

    try {
      if (bookmark) {
        await removeBookmark(bookmark.$id);
        setBookmark(null);
      } else {
        const newBookmark = await addBookmark(user.$id, video.$id);
        setBookmark(newBookmark);
      }
    } catch(error) {
      Alert.alert("Error", "Could not update bookmark");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-col p-4 mb-14 items-center">
      <View className="flex-row gap-3 items-start">
        <View className="justify-center items-center flex-row flex-1">
          <View className="w-[46px] h-[46px] rounded-lg border border-secondary justify-center items-center p-0.5">
            <Image
              source={{ uri: TEMP_USER.avatar }}
              resizeMode="cover"
              className="w-full h-full rounded"
            />
          </View>
          <View className="justify-center flex-1 ml-3 gap-y-1">
            <Text
              className="font-psemibold text-sm text-white"
              numberOfLines={1}
            >
              {title}
            </Text>
            <Text
              className="text-xs text-gray-100 font-pregular"
              numberOfLines={1}
            >
              {TEMP_USER.username}
            </Text>
          </View>
        </View>

        {/* <View className="pt-2">
          <Image source={icons.menu} className="w-5 h-5" resizeMode="contain" />
        </View> */}


         <TouchableOpacity onPress={handleBookmark} disabled={loading}>
  <Image
    source={icons.bookmark}
    className="w-6 h-6"
    style={{
      tintColor: bookmark ? "#FFD700" : "#FFFFFF", // yellow if bookmarked
    }}
  />
</TouchableOpacity>

      </View>

      

      {play ? (
        <Video
          source={{ uri: video.video }}
          style={{
            width: "100%",
            height: 240,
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
          onPress={() => setPlay(true)}
          className="w-full h-60 mt-3 relative items-center justify-center rounded-xl"
        >
          <Image
            source={{ uri: thumbnail }}
            className="w-full h-full rounded-xl mt-3"
            resizeMode="contain"
          />
          <Image source={icons.play} className="absolute w-12 h-12" />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default VideoCards;

const styles = StyleSheet.create({});
