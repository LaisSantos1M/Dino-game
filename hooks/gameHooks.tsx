import { createContext, useContext, useState, } from "react";
import { useSharedValue, } from "react-native-reanimated";


const GameContext = createContext
    ({} as any);

export function GameProvider({ children }: any) {
    const [jumping, setJuping] = useState(false);
    const [score, setScore] = useState(0);
    const dinoHeight = useSharedValue(0);
    function jump() {
        setJuping(true)
    }

    function stopJump() {
        setJuping(false);
    }

    return <GameContext.Provider
        value={{
            jump,
            jumping,
            stopJump,
            score,
            setScore,
            dinoHeight,
        }}> {children}</GameContext.Provider>
}

export const useGame = () => useContext(GameContext);