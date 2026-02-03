import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
   return (
      <Tabs
         screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: 'black',
         }}
      >
         <Tabs.Screen
            name="index"
            options={{
               title: 'หน้าแรก',
               tabBarIcon: ({ color, size }) => (
                  <Ionicons name="home" size={size} color={color} />
               ),
            }}
         />

         <Tabs.Screen
            name="shorts"
            options={{
               title: 'Shorts',
               tabBarIcon: ({ color, size }) => (
                  <Ionicons name="play-circle" size={size} color={color} />
               ),
            }}
         />

         <Tabs.Screen
            name="add"
            options={{
               title: '',
               tabBarIcon: () => (
                  <Ionicons name="add-circle" size={40} color="black" />
               ),
            }}
         />

         <Tabs.Screen
            name="subs"
            options={{
               title: 'การติดตาม',
               tabBarIcon: ({ color, size }) => (
                  <Ionicons name="albums" size={size} color={color} />
               ),
            }}
         />

         <Tabs.Screen
            name="profile"
            options={{
               title: 'คุณ',
               tabBarIcon: ({ color, size }) => (
                  <Ionicons name="person" size={size} color={color} />
               ),
            }}
         />
      </Tabs>
   );
}