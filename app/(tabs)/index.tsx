import {  StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import { Colors } from '../components/Colors';
import Animated, { useAnimatedScrollHandler, useSharedValue, useAnimatedStyle, interpolate } from 'react-native-reanimated';
import { useState } from 'react';
import { mockItemData } from '../components/MockData';


export default function HomeScreen() {
  const scrollY = useSharedValue(0);
  const scrollHandler = useAnimatedScrollHandler((event)=>{
    scrollY.value = event.contentOffset.y;
  });
  const [filteredData, setFilteredData] = useState(mockItemData);
  const onSearch =(text:string)=>{
    const filteredItems = mockItemData.filter((item)=>{
      return item.title.toLowerCase().includes(text.toLowerCase());
    });
    setFilteredData(filteredItems);
  }
  const animatedTextStyle = useAnimatedStyle(() => {
    return{
      paddingTop: interpolate(scrollY.value,[0,100],[0,30]),
      marginBottom: interpolate(scrollY.value,[0,100],[0,-100]),
      opacity: interpolate(scrollY.value,[0,50],[1,0]),
      transform:[
        { translateY: interpolate(scrollY.value,[0,100],[0,-30]) }
      ]
    }
  });

  return (
    <LinearGradient colors={[Colors.gradientStart, Colors.gradientEnd]}  style={styles.gradient}>
     <SafeAreaView style={styles.container}>
      <Animated.View style={[animatedTextStyle, styles.headerWrap]}>
        <Header onSearch={onSearch}/>

        </Animated.View>


     </SafeAreaView>

    </LinearGradient>

  );
}

const styles = StyleSheet.create({
  gradient:{
    flex:1,
  },
  container:{
    flex:1,
  },
  headerWrap:{
    zIndex:10,
  },
});
