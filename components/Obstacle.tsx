import cactusBitmap from "@/assets/bitmaps/cactus.json";
import dinocorrendo from "@/assets/bitmaps/dino.json";
import dinopulando from "@/assets/bitmaps/dinopulando.json";
import { useGame } from "@/hooks/gameHooks";
import { router } from "expo-router";
import { useEffect } from "react";
import { Dimensions, Easing, Image, StyleSheet } from "react-native";
import Animated, { useAnimatedReaction, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";

export default function Obstacle({ onEnd }: any) {
    const { width } = Dimensions.get("window");
    const offset = useSharedValue(0);
    const { dinoHeight } = useGame();

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ translateX: -offset.value }]
    }));

    useEffect(() => {
        offset.value = withTiming(width, {
            duration: 3500,
            easing: Easing.linear
        },
            onEnd,
        )
    }, []);

    useAnimatedReaction(() => {
        return offset.value
    }, (currentValue) => {
        const cactusPosition = width - Math.round(currentValue)
        const left = Math.max(50, cactusPosition);
        const right = Math.min(130, cactusPosition + 65);
        const bottom = Math.max(0, dinoHeight.value);
        const top = 65;

        if (left > right || bottom > top) {
            return;
        }

        console.log("collision");
        for (let x = left; x < right; x++) {
            for (let y = bottom; y < top; y++) {
                console.log(x, y);
                const xDino = left - 50;
                const xCacto = x - cactusPosition;

                const yDino = 80 - (y - dinoHeight.value)
                const yCacto = 65 - y;

                const dinoBitmap =
                    dinoHeight.value > 0 ? dinopulando :
                        dinocorrendo;

                if (xDino < 80 &&
                    xDino > -1 &&
                    yDino < 80 &&
                    yDino > -1 &&
                    xCacto < 65 &&
                    xCacto > -1 &&
                    yCacto < 65 &&
                    yCacto > -1 &&
                     dinoBitmap[xDino][yDino] && cactusBitmap
                    [xCacto][yCacto]) {

              router.replace("/end")          
    } 
    

}
        }
    },
    );

return (
    <Animated.View style={[s.obstacle, animatedStyle]}>
        <Image
            source={require("@/assets/images/cactus.png")}
            resizeMode="contain"
            style={s.image}
        />
    </Animated.View>
)
}

const s = StyleSheet.create({
    image: {
        width: '100%',
        height: "100%"
    },
    obstacle: {
        width: 65,
        height: 65,
        position: "absolute",
        bottom: "15%",
        right: 0,

    },
})