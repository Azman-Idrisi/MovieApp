import {
  Image,
  ScrollView,
  Text,
  View,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { images } from "@/constants/images";
import { icons } from "@/constants/icons";
import SearchBar from "@/components/SearchBar";
import MovieCard from "@/components/MovieCard";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";

export default function Index() {
  const router = useRouter();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMovies = () => {
    setLoading(true);
    setError(null);

    fetch("https://movieapp-backend-steel.vercel.app/api/movies/trending")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch movies");
        }
        return res.json();
      })
      .then((data) => {
        setMovies(data.results || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load movies. Please try again.");
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-primary" edges={["top"]}>
      <Image source={images.bg} className="absolute z-0" />

      <ScrollView
        className="flex-1 px-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          minHeight: "100%",
          paddingBottom: 10,
        }}
      >
        <Image source={icons.logo} className="w-12 h-10 mt-20 mb-5 mx-auto" />

        <View className="flex-row items-center mt-2">
          <SearchBar
            onPress={() => router.push("/search")}
            placeholder="Search for a movie"
          />
        </View>

        <Text className="text-white text-xl font-bold mt-6 mb-4">
          Trending Movies
        </Text>

        {loading ? (
          <View className="flex-1 justify-center items-center py-20">
            <ActivityIndicator size="large" color="#E50914" />
            <Text className="text-white text-base mt-4">Loading movies...</Text>
          </View>
        ) : error ? (
          <View className="flex-1 justify-center items-center py-20">
            <Image
              source={icons.search}
              className="size-16 mb-4"
              tintColor="#666"
            />
            <Text className="text-white text-lg font-semibold mb-2">Oops!</Text>
            <Text className="text-light-300 text-center mb-6 px-8">
              {error}
            </Text>
            <TouchableOpacity
              onPress={fetchMovies}
              className="bg-secondary px-6 py-3 rounded-full"
            >
              <Text className="text-primary font-semibold">Try Again</Text>
            </TouchableOpacity>
          </View>
        ) : movies.length === 0 ? (
          <View className="flex-1 justify-center items-center py-20">
            <Text className="text-light-300 text-center">No movies found</Text>
          </View>
        ) : (
          <View className="flex-row flex-wrap justify-between gap-y-4">
            {movies.map((movie: Movie) => (
              <MovieCard key={movie.id} {...movie} />
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
