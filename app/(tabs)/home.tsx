import { Alert, FlatList, RefreshControl, View, Image } from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

import { images } from "@/constants";
import SearchInput from "@/components/SearchInput";
import Trending from "../../components/Trending";
import Empty from "@/components/Empty";
import VideoCards from "@/components/VideoCards";

import { fetchLatestPosts, fetchPosts } from "@/lib/appwrite";

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [latestPosts, setLatestPosts] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  
  const loadPosts = async () => {
    try {
      const [allPosts, trendingPosts] = await Promise.all([
        fetchPosts(),
        fetchLatestPosts(),
      ]);
      setPosts(allPosts);
      setLatestPosts(trendingPosts);
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadPosts();
    setRefreshing(false);
  };

  useEffect(() => {
    loadPosts();
  }, []);

  return (
    <SafeAreaView className="bg-primary h-full">
      <FlatList
        data={posts}
        keyExtractor={(item) => item.$id}
        renderItem={({ item }) => <VideoCards video={item} />}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListHeaderComponent={() => (
          <View className="px-4 mb-6">
            {/* Logo */}
            <View className="flex-row items-center justify-between mb-4">
              <Image
                source={images.logoSmall}
                className="w-9 h-10"
                resizeMode="contain"
              />
            </View>

            {/* Search */}
            <SearchInput />

            {/* Trending Videos */}
            <View className="mt-6">
              <Trending posts={latestPosts} />
            </View>
          </View>
        )}
        ListEmptyComponent={() => (
          <Empty
            title="No Videos Found"
            subtitle="Be the first one to upload a video"
          />
        )}
      />
    </SafeAreaView>
  );
};

export default Home;
