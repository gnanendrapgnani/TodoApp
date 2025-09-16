import "./global.css"
import { StatusBar, Text, View, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useEffect } from 'react';

// Firebase modular API
import { getApp } from '@react-native-firebase/app';
import { getMessaging, requestPermission, getToken, AuthorizationStatus } from '@react-native-firebase/messaging';
import inAppMessaging from '@react-native-firebase/in-app-messaging';


function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const app = getApp();
  const messaging = getMessaging(app);

  async function requestUserPermission() {
    const authStatus = await requestPermission(messaging);
    const enabled =
      authStatus === AuthorizationStatus.AUTHORIZED ||
      authStatus === AuthorizationStatus.PROVISIONAL;

    if (enabled) {
      console.log('Authorization status:', authStatus);
    }
  }

  const fetchToken = async () => {
    const token = await getToken(messaging);
    console.log('Token =', token);
  };

  useEffect(() => {
    requestUserPermission();
    fetchToken();
  }, []);

  return (
    <SafeAreaProvider>
      <View className="flex-1 items-center justify-center bg-white">
        <Text className="font-bold text-2xl text-black">Hello Gnani 👋</Text>
      </View>
    </SafeAreaProvider>
  );
}

export default App;
