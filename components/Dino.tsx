import { useGame } from "@/hooks/gameHooks";
import { useEffect } from "react";
import { Easing, Image, StyleSheet } from "react-native";
import Animated, { useAnimatedStyle, withSequence, withTiming } from "react-native-reanimated";


export default function Dino() {
    const { jumping, stopJump } = useGame();
    const {dinoHeight} = useGame();


    function handleJump() {
        dinoHeight.value = withSequence(
            withTiming(-100, {
                duration: 400,
                easing: Easing.linear,
            }),
            withTiming(0, {
                duration: 400,
                easing: Easing.linear,
            },
                () => stopJump(),
            ),
        );
    }

    useEffect(() => {
        if (jumping) {
            handleJump();
        }
    }, [jumping]);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{
            translateY: dinoHeight.value
        }]
    }))

    return (
        <Animated.View style={[s.dino, animatedStyle]}>
            {jumping ? (
             <Image source={require("@/assets/images/dinopulando.png")}
                resizeMode="contain"
                style={s.image}
            />   
            ) : (
              <Image source={require("@/assets/images/dinow.gif")}
                resizeMode="contain"
                style={s.image}
            />    
            )
        }
         
        </Animated.View>
    )
}

const s = StyleSheet.create({
    image: {
        width: "100%",
        height: "100%",
    },
    dino: {
        width: 50,
        height: 100,
        position: "absolute",
        zIndex: 10,
        top: "65%",
        left: 50,
    }
})