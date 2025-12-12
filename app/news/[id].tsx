import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
} from "react-native";
import React, { useEffect, useState } from "react";
import { Stack, useLocalSearchParams, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { NewsDataType } from "@/types";
import axios from "axios";
import Loading from "@/components/Loading";
import { Colors } from "@/constants/Colors";
import Moment from "moment";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Props = {};

const NewsDetails = (props: Props) => {
  const { id, item } = useLocalSearchParams<{ id?: string; item?: string }>();
  let newsItem: NewsDataType | null = null;

  if (item) {
    newsItem = JSON.parse(item);
  }
  const [news, setNews] = useState<NewsDataType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [bookmark, setBookmark] = useState(false);

  const getNews = async (category: string = "") => {
    try {
      let categoryString = "";
      if (category.length !== 0) {
        categoryString = `&category=${category}`;
      }
      const URL = `https://newsdata.io/api/1/latest?apikey=${process.env.EXPO_PUBLIC_API_KEY}&id=${id}`;
      const response = await axios.get(URL);

      // console.log(response.data);

      if (response && response.data) {
        setNews(response.data.results);
        setIsLoading(false);
      }
    } catch (err: any) {
      console.log("Error Message: ", err.message);
    }
  };
  useEffect(() => {
    getNews();
  }, []);

  useEffect(() => {
    if (!isLoading) {
      renderBookmark(newsItem!.article_id);
    }
  }, [isLoading]);
  const saveBookmark = async (item: NewsDataType) => {
    try {
      setBookmark(true);

      const stored = await AsyncStorage.getItem("bookmark");
      let bookmarks: NewsDataType[] = stored ? JSON.parse(stored) : [];

      // prevent duplicates based on article_id
      const exists = bookmarks.some((b) => b.article_id === item.article_id);

      if (!exists) {
        bookmarks.push(item);
        await AsyncStorage.setItem("bookmark", JSON.stringify(bookmarks));
        alert("News Saved!");
      } else {
        alert("Already Bookmarked");
      }
    } catch (err) {
      console.log("Bookmark Error:", err);
    }
  };

  const removeBookmark = async (newsId: string) => {
    try {
      setBookmark(false);

      const stored = await AsyncStorage.getItem("bookmark");
      let bookmarks: NewsDataType[] = stored ? JSON.parse(stored) : [];

      // Remove item by article_id
      const updated = bookmarks.filter((b) => b.article_id !== newsId);

      await AsyncStorage.setItem("bookmark", JSON.stringify(updated));

      alert("News Unsaved!");
    } catch (err) {
      console.log("Bookmark Remove Error:", err);
    }
  };

  const renderBookmark = async (newsId: string) => {
    const stored = await AsyncStorage.getItem("bookmark");
    let bookmarks: NewsDataType[] = stored ? JSON.parse(stored) : [];

    const exists = bookmarks.some((b) => b.article_id === newsId);
    setBookmark(exists);
  };

  return (
    <>
      <Stack.Screen
        options={{
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={22} />
            </TouchableOpacity>
          ),
          headerRight: () => (
            <TouchableOpacity
              onPress={() =>
                bookmark
                  ? removeBookmark(newsItem!.article_id)
                  : saveBookmark(newsItem!)
              }
            >
              <Ionicons
                name={bookmark ? "heart" : "heart-outline"}
                size={22}
                color={bookmark ? "red" : Colors.black}
              />
            </TouchableOpacity>
          ),
          title: "",
        }}
      />
      {isLoading ? (
        <Loading size={"large"} />
      ) : (
        <ScrollView
          contentContainerStyle={styles.contentContainer}
          style={styles.container}
        >
          <Text style={styles.title}> {newsItem?.title}</Text>
          <View style={styles.newsInfoWrapper}>
            <Text style={styles.newsInfo}>
              {Moment(newsItem?.pubDate).format("MMMM DD, hh:mm a")}
            </Text>
            <Text style={styles.newsInfo}>{newsItem?.source_name}</Text>
          </View>
          <Image
            source={{ uri: newsItem?.image_url ?? "" }}
            style={styles.newsImg}
          />
          <Text style={styles.newsContent}>
            {newsItem?.description} The morning sun crept slowly over the
            rooftops as a single bird chirped, announcing a new beginning. The
            quiet street waited patiently for its first footsteps while a cool
            breeze carried the smell of wet earth. A cyclist zoomed past,
            breaking the stillness, and the old newspaper stand opened with a
            rusty clank. Somewhere, a child laughed—bright and carefree—as a
            stray dog stretched lazily near a closed bakery. The sky shifted
            from pale blue to warm gold while a bus halted, sighing like a tired
            giant, and people stepped out, lost in their own thoughts. A vendor
            arranged fruits with practiced care as a soft melody drifted from a
            distant radio. A lone cloud drifted by, slow and unbothered, and the
            city finally woke, alive with a quiet but undeniable energy. As the
            morning settled into a gentle rhythm, the shops along the street
            began to open one by one. Metal shutters rattled upward, releasing
            the warm glow of interior lights onto the pavement. A tea vendor
            stirred his pot, sending curls of fragrant steam into the air as
            customers gathered with sleepy smiles. The world felt slow,
            unhurried, as if giving everyone permission to breathe a little
            deeper. Even the pigeons seemed relaxed, hopping around in lazy
            circles near the bus stop, pecking at crumbs left behind by the
            early commuters. By midday, the once-quiet street had transformed
            into a lively corridor of movement and color. Children darted
            between stalls with uncontainable energy, their laughter rising
            above the hum of conversations. Vendors called out their prices,
            each voice adding to the chorus of everyday life. A gentle warmth
            settled over the city as the sun climbed higher, casting soft
            shadows that danced beneath passing clouds. Yet amidst the bustle,
            there remained a sense of harmony—an unspoken understanding that
            everyone, in their own small way, contributed to the heartbeat of
            the day.The morning sun crept slowly over the rooftops as a single
            bird chirped, announcing a new beginning. The quiet street waited
            patiently for its first footsteps while a cool breeze carried the
            smell of wet earth. A cyclist zoomed past, breaking the stillness,
            and the old newspaper stand opened with a rusty clank. Somewhere, a
            child laughed—bright and carefree—as a stray dog stretched lazily
            near a closed bakery. The sky shifted from pale blue to warm gold
            while a bus halted, sighing like a tired giant, and people stepped
            out, lost in their own thoughts. A vendor arranged fruits with
            practiced care as a soft melody drifted from a distant radio. A lone
            cloud drifted by, slow and unbothered, and the city finally woke,
            alive with a quiet but undeniable energy. As the morning settled
            into a gentle rhythm, the shops along the street began to open one
            by one. Metal shutters rattled upward, releasing the warm glow of
            interior lights onto the pavement. A tea vendor stirred his pot,
            sending curls of fragrant steam into the air as customers gathered
            with sleepy smiles. The world felt slow, unhurried, as if giving
            everyone permission to breathe a little deeper. Even the pigeons
            seemed relaxed, hopping around in lazy circles near the bus stop,
            pecking at crumbs left behind by the early commuters. By midday, the
            once-quiet street had transformed into a lively corridor of movement
            and color. Children darted between stalls with uncontainable energy,
            their laughter rising above the hum of conversations. Vendors called
            out their prices, each voice adding to the chorus of everyday life.
            A gentle warmth settled over the city as the sun climbed higher,
            casting soft shadows that danced beneath passing clouds. Yet amidst
            the bustle, there remained a sense of harmony—an unspoken
            understanding that everyone, in their own small way, contributed to
            the heartbeat of the day.
          </Text>
        </ScrollView>
      )}
    </>
  );
};

export default NewsDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  contentContainer: {
    marginHorizontal: 20,
    paddingBottom: 30,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.black,
    marginVertical: 10,
    letterSpacing: 0.6,
  },
  newsImg: {
    width: "100%",
    height: 300,
    marginBottom: 20,
    borderRadius: 10,
  },
  newsInfoWrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  newsInfo: {
    fontSize: 12,
    color: Colors.darkGrey,
  },
  newsContent: {
    fontSize: 14,
    color: "#555",
    letterSpacing: 0.8,
    lineHeight: 22,
  },
});
