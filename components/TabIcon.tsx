import { icons } from '@/constants/icons'
import { images } from '@/constants/images'
import React from 'react'
import { Image, ImageBackground, Text, View } from 'react-native'


const TabIcon = ({ icon, focused , text }: { icon: keyof typeof icons, focused: boolean, text: string }) => {

if(focused){
  return (
    <ImageBackground
    source={images.highlight}
    className={`flex flex-row items-center justify-center w-full flex-1 min-w-[112px] min-h-14 mt-4 rounded-full overflow-hidden`}
    >
      <Image source={icons[icon]} tintColor="#151312" className='size-5' />
      <Text className={`text-secondary font-semibold text-base ml-2`}>{text}</Text>
    </ImageBackground>
  )
}


return (
  <View className="size-full justify-center items-center mt-4 rounded-full">
    <Image source={icons[icon]} tintColor="#A8B5DB" className="size-5" />
  </View>
);
};

export default TabIcon;