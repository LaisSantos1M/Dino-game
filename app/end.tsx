import { useGame } from "@/hooks/gameHooks";
import { Link } from "expo-router";
import { Image, ImageBackground, StyleSheet, Text, View } from "react-native";

export default function End() {
    const { score } = useGame();

    return <View style={s.container} >
        <ImageBackground
            style={s.container}
            source={require("@/assets/images/fundoocopy.jpg")}
        />

        <View style={s.dino}>
            <Image source={require("@/assets/images/dinorparadin2.png")} style={s.image} resizeMode="contain"
            />
        </View>

        <View style={s.obstacle}>
            <Image source={require("@/assets/images/cactus.png")} style={s.image}
                resizeMode="contain"
            />

        </View>

        <View style={s.textContainer}>

            <Text style={s.text}>Fim de jogo</Text>
            <Text style={s.text}>Score:{score}</Text>

            <Link href="/" asChild>
                <Text style={s.button}>Voltar</Text>
            </Link>

        </View>


    </View>
}

const s = StyleSheet.create({
    container: {
        width: "100%",
        height: "100%",
        backgroundColor: "rgb(247,247,247)",
        position: "relative",
    },
    dino: {
        width: 50,
        height: 100,
        position: "absolute",
        zIndex: 10,
        bottom: "7%",
        left: 50,
    },
    image: {
        width: "100%",
        height: "100%",
    },
    obstacle: {
        width: 65,
        height: 65,
        position: "absolute",
        bottom: "15%",
        right: 0,

    },
    textContainer: {
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: [{ translateX: "-50%" }, { translateY: "-50%" }],
        gap: 10,
    },
    text: {
        width: "auto",
        fontSize: 30,
        fontWeight: "bold",
    },
    button: {
        fontSize: 20,
        width: "auto",
        backgroundColor: "black",
        color: "#ffffff",
        paddingHorizontal: 30,
        paddingVertical: 10,
        borderRadius: 999,
        marginBottom: 70,
    },

})