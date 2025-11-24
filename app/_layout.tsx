import { Stack } from "expo-router";
import "./global.css";
import {useFonts} from "expo-font";
import { useEffect } from "react";


export default function RootLayout() {
  const [] = useFonts(map:{
    "QuickSand-Bold": require(id: '../assets/fonts/Quicksand-Bold.ttf'),
    "QuickSand-Regular": require(id: '../assets/fonts/Quicksand-Regular.ttf'),
    "QuickSand-Medium": require(id: '../assets/fonts/Quicksand-Medium.ttf'),
    "QuickSand-SemiBold": require(id: '../assets/fonts/Quicksand-SemiBold.ttf'),
    "QuickSand-Light": require(id: '../assets/fonts/Quicksand-Light.ttf'),
  });
  return <Stack />;
}
