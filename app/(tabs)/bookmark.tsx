import {
  View,
  Text,
  FlatList,
  RefreshControl,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useEffect, useState } from "react";


import Empty from "@/components/Empty";

import {
  getCurrUser,
  getBookmarksByUser,
  fetchPostsByIds,
} from "@/lib/appwrite";
import VideoCards from "@/components/VideoCards";

const Bookmarks = () => {
  const [user, setUser] = useState(null);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadBookmarks = async () => {
    try {
      setLoading(true);

      const currentUser = await getCurrUser();
      if (!currentUser) return;

      setUser(currentUser);

      const bookmarksRes = await getBookmarksByUser(currentUser.$id);

      if (!bookmarksRes.documents.length) {
        setVideos([]);
        return;
      }

      const videoIds = bookmarksRes.documents.map(
        (bookmark) => bookmark.videoId
      );

      const videosRes = await fetchPostsByIds(videoIds);
      setVideos(videosRes.documents);

    } catch (error) {
      console.log("Error loading bookmarks:", error);
      Alert.alert("Error", "Failed to load bookmarks");
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadBookmarks();
    setRefreshing(false);
  };

  useEffect(() => {
    loadBookmarks();
  }, []);

  return (
    <SafeAreaView className="bg-primary h-full">
      <FlatList
        data={videos}
        keyExtractor={(item) => item.$id}
        renderItem={({ item }) => <VideoCards video={item} />}
        ListEmptyComponent={() => (
          <Empty
            title="No bookmarks yet"
            subtitle="Bookmark videos to see them here"
          />
        )}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </SafeAreaView>
  );
};

export default Bookmarks;
