import TabIcon from '@/components/TabIcon'
import { Tabs } from 'expo-router'
import React, { useState } from 'react'


const layout = () => {

  const [selected, setSelected] = useState<string>('home')

  return (

    <Tabs screenOptions={{ 
      tabBarShowLabel: false,
      tabBarItemStyle : {
        width : "100%",
        height : "100%",
        justifyContent : "center",
        alignItems : "center"
      },
      tabBarStyle : {
        backgroundColor : "#0F0D23",
        borderRadius : 50,
        marginHorizontal : 23,
        marginBottom : 36,
        height : 52,
        position : "absolute",
        overflow : "hidden",
        borderWidth : 1,
        borderColor : "#0f0d23",
      }
      
      }}>
        <Tabs.Screen name="index" options={{ title: 'Home', headerShown: false, 
       
       tabBarIcon: ({focused}) => (
              < TabIcon icon="home" focused={focused} text="Home" />  
       )
        }} />

        
        <Tabs.Screen 
        name='search' 
        options={{ title: 'Search', headerShown: false ,

          tabBarIcon: ({focused}) => (
              < TabIcon icon="search" focused={focused} text="Search" />  
       )
      }}
      />

     <Tabs.Screen 
        name='saved' 
        options={{ title: 'Saved', headerShown: false ,

          tabBarIcon: ({focused}) => (
              < TabIcon icon="save" focused={focused} text="Saved" />  
       )
      }}
      />

<Tabs.Screen 
        name='profile' 
        options={{ title: 'Profile', headerShown: false ,

          tabBarIcon: ({focused}) => (
              < TabIcon icon="person" focused={focused} text="Profile" />  
       )
      }}
      />

    </Tabs>

  )
} 

export default layout
