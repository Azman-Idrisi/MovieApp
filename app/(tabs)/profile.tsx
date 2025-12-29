import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { View, Text, Image, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Profile = () => {
  return (
    <SafeAreaView className="bg-primary flex-1" edges={["top"]}>
      <Image source={images.bg} className="absolute z-0" />

      <ScrollView
        className="flex-1 px-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          minHeight: "100%",
          paddingBottom: 10,
        }}
      >
        <Image source={icons.logo} className="w-12 h-10 mt-20 mb-10 mx-auto" />

        {/* Profile Avatar */}
        <View className="items-center mb-8">
          <View className="bg-dark-200 rounded-full p-8 mb-4">
            <Image
              source={icons.person}
              className="size-20"
              tintColor="#AB8BFF"
            />
          </View>
          <Text className="text-white text-2xl font-bold mb-1">
            Movie Lover
          </Text>
          <Text className="text-light-300 text-sm">
            Explore and discover amazing movies
          </Text>
        </View>

        {/* Stats */}
        <View className="flex-row justify-around mb-8 bg-dark-200 rounded-2xl py-6 px-4">
          <View className="items-center">
            <Text className="text-white text-2xl font-bold mb-1">0</Text>
            <Text className="text-light-300 text-xs">Saved</Text>
          </View>
          <View className="w-px bg-light-300/20" />
          <View className="items-center">
            <Text className="text-white text-2xl font-bold mb-1">0</Text>
            <Text className="text-light-300 text-xs">Watched</Text>
          </View>
          <View className="w-px bg-light-300/20" />
          <View className="items-center">
            <Text className="text-white text-2xl font-bold mb-1">0</Text>
            <Text className="text-light-300 text-xs">Reviews</Text>
          </View>
        </View>

        {/* Menu Items */}
        <View className="gap-y-3">
          <TouchableOpacity className="bg-dark-200 rounded-xl px-5 py-4 flex-row items-center justify-between">
            <View className="flex-row items-center gap-x-3">
              <Image
                source={icons.person}
                className="size-5"
                tintColor="#AB8BFF"
              />
              <Text className="text-white text-base font-medium">
                Edit Profile
              </Text>
            </View>
            <Image
              source={icons.arrow}
              className="size-4"
              tintColor="#A8B5DB"
            />
          </TouchableOpacity>

          <TouchableOpacity className="bg-dark-200 rounded-xl px-5 py-4 flex-row items-center justify-between">
            <View className="flex-row items-center gap-x-3">
              <Image
                source={icons.save}
                className="size-5"
                tintColor="#AB8BFF"
              />
              <Text className="text-white text-base font-medium">
                My Watchlist
              </Text>
            </View>
            <Image
              source={icons.arrow}
              className="size-4"
              tintColor="#A8B5DB"
            />
          </TouchableOpacity>

          <TouchableOpacity className="bg-dark-200 rounded-xl px-5 py-4 flex-row items-center justify-between">
            <View className="flex-row items-center gap-x-3">
              <Image
                source={icons.star}
                className="size-5"
                tintColor="#AB8BFF"
              />
              <Text className="text-white text-base font-medium">
                My Reviews
              </Text>
            </View>
            <Image
              source={icons.arrow}
              className="size-4"
              tintColor="#A8B5DB"
            />
          </TouchableOpacity>

          <TouchableOpacity className="bg-dark-200 rounded-xl px-5 py-4 flex-row items-center justify-between">
            <View className="flex-row items-center gap-x-3">
              <Image
                source={icons.search}
                className="size-5"
                tintColor="#AB8BFF"
              />
              <Text className="text-white text-base font-medium">Settings</Text>
            </View>
            <Image
              source={icons.arrow}
              className="size-4"
              tintColor="#A8B5DB"
            />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Profile;
