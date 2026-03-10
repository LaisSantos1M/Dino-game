import Dino from "@/components/Dino";
import MovingBackground from "@/components/MovingBackground";
import Obstacle from "@/components/Obstacle";
import Score from "@/components/score";
import { useGame } from "@/hooks/gameHooks";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";



export default function GameScreen() {
    const { jump } = useGame();
    const [obstacles, setObstacles] = useState([] as any)

    function spawnObstacle() {
        setObstacles((oldValue: any) => [...oldValue, Date.now().toString()]);
        console.log
    }

    function removeObstacle(id: any) {
        setObstacles((oldValue: any) => oldValue.filter((obstacle: any) => obstacle !== id),
    )
    }

    useEffect(() => {
        const interval = setInterval(() => spawnObstacle(), 10000);

        return () => clearInterval(interval);
    }, [])

    return (
        <Pressable onPress={jump} style={s.button}>
            <View style={s.container} >
                <MovingBackground />
                <Dino />
                <Score />
                {obstacles.map((obstacle: any) => (
                    <Obstacle key={obstacle} onEnd={() => removeObstacle(obstacle)}
                        />
                ))}
            </View>
        </Pressable>

    )
}

const s = StyleSheet.create({
    button: {
        width: "100%",
        height: "100%"
    },
    container: {
        width: "100%",
        height: "100%",
        backgroundColor: "rgb(247,247,247)",
        position: "relative",
    },
    image: {
        width: "100%",
        height: "100%",
    }
})