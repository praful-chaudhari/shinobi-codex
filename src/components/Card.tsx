import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { useTheme } from "../theme/ThemeContext";

interface CardProps {
    title: string;
    subtitle?: string;
    imageUrl?: string;
    onPress: () => void;
}

export const Card: React.FC<CardProps> = ({
    title,
    subtitle,
    imageUrl,
    onPress,
}) => {
    const { theme } = useTheme();

    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={onPress}
            style={[
                styles.cardContainer,
                {
                    backgroundColor: theme.colors.card,
                    borderColor: theme.colors.border,
                },
            ]}
        >
            <View style={styles.contentContainer}>
                {imageUrl ? (
                    <Image
                        source={{ uri: imageUrl }}
                        style={styles.image}
                        resizeMode="cover"
                    />
                ) : (
                    <View
                        style={[
                            styles.placeholderImage,
                            { backgroundColor: theme.colors.border },
                        ]}
                    />
                )}
                <View style={styles.textContainer}>
                    <Text
                        style={[styles.title, { color: theme.colors.text }]}
                        numberOfLines={1}
                    >
                        {title}
                    </Text>
                    {subtitle && (
                        <Text
                            style={[
                                styles.subtitle,
                                { color: theme.colors.subText },
                            ]}
                            numberOfLines={1}
                        >
                            {subtitle}
                        </Text>
                    )}
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    cardContainer: {
        marginVertical: 8,
        marginHorizontal: 16,
        borderRadius: 16,
        borderWidth: 1,
        overflow: "hidden",
        elevation: 4,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    contentContainer: {
        flexDirection: "row",
        alignItems: "center",
        padding: 12,
    },
    image: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: "#ccc",
    },
    placeholderImage: {
        width: 60,
        height: 60,
        borderRadius: 30,
    },
    textContainer: {
        flex: 1,
        marginLeft: 16,
        justifyContent: "center",
    },
    title: {
        fontSize: 18,
        fontWeight: "700",
    },
    subtitle: {
        fontSize: 14,
        marginTop: 4,
    },
});
