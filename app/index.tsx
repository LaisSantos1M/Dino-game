import { useGame } from '@/hooks/gameHooks';
import { Link } from 'expo-router';
import { ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function TabOneScreen() {
  const {setScore} = useGame();
  return (
    <ImageBackground source={require('@/assets/images/dinofundo1.png')
    } resizeMode="cover"
      style={s.background}>
      <View style={s.container}>
      <Link href='/game' asChild replace                                                                                                     >
        <TouchableOpacity style={s.button} onPress={() => setScore(0)}>
          <Text style={s.title}>Jogar</Text>
        </TouchableOpacity>
      </Link>
      </View>
    </ImageBackground>

  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color:'white',
  },
  background: {
    width: '100%',
    height: '100%'
  },
  button:{
    backgroundColor:"black",
    paddingHorizontal:30,
    paddingVertical:10,
    borderRadius:999,
    marginBottom:70,
  },

});
