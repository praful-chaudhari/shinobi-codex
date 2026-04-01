import React, { useEffect } from "react";
import { View, StyleSheet, Pressable } from "react-native";
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    interpolateColor,
    interpolate,
} from "react-native-reanimated";
import { useTheme } from "../theme/ThemeContext";

export const ThemeToggle = () => {
    const { theme, toggleTheme, isDark } = useTheme();

    const animValue = useSharedValue(isDark ? 1 : 0);

    useEffect(() => {
        animValue.value = withTiming(isDark ? 1 : 0, { duration: 150 });
    }, [isDark, animValue]);

    const switchStyle = useAnimatedStyle(() => {
        return {
            backgroundColor: interpolateColor(
                animValue.value,
                [0, 1],
                ["#e2e8f0", "#1e293b"],
            ),
            borderColor: interpolateColor(
                animValue.value,
                [0, 1],
                ["#cbd5e1", "#334155"],
            ),
        };
    });

    const circleStyle = useAnimatedStyle(() => {
        return {
            transform: [
                {
                    translateX: interpolate(animValue.value, [0, 1], [4, 32]),
                },
            ],
            backgroundColor: interpolateColor(
                animValue.value,
                [0, 1],
                ["#ffffff", "#0f172a"],
            ),
        };
    });

    const sunOpacityStyle = useAnimatedStyle(() => {
        return {
            opacity: interpolate(animValue.value, [0, 1], [1, 0.3]),
        };
    });

    const moonOpacityStyle = useAnimatedStyle(() => {
        return {
            opacity: interpolate(animValue.value, [0, 1], [0.3, 1]),
        };
    });

    return (
        <View style={styles.container}>
            <Pressable onPress={toggleTheme}>
                <Animated.View style={[styles.switchTrack, switchStyle]}>
                    <View style={styles.iconContainer}>
                        <Animated.Text style={[styles.icon, sunOpacityStyle]}>
                            ☀️
                        </Animated.Text>
                        <Animated.Text style={[styles.icon, moonOpacityStyle]}>
                            🌙
                        </Animated.Text>
                    </View>
                    <Animated.View style={[styles.switchThumb, circleStyle]} />
                </Animated.View>
            </Pressable>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        padding: 8,
    },
    switchTrack: {
        width: 64,
        height: 32,
        borderRadius: 16,
        borderWidth: 1,
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
    },
    iconContainer: {
        position: "absolute",
        width: "100%",
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: 8,
        alignItems: "center",
    },
    icon: {
        fontSize: 14,
    },
    switchThumb: {
        width: 24,
        height: 24,
        borderRadius: 12,
        position: "absolute",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 2.5,
        elevation: 4,
    },
});
