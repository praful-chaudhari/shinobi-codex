import React from "react";
import { View, StyleSheet, Image, StatusBar } from "react-native";
import { useRoute, RouteProp } from "@react-navigation/native";
import { useTheme } from "../theme/ThemeContext";
import CharacterDetailTabs from "../navigation/CharacterDetailTabs";

type DetailRouteParams = {
    characterId: number;
    itemData: any;
};

export const CharacterDetailScreen = () => {
    const { theme, isDark } = useTheme();
    const route =
        useRoute<RouteProp<{ params: DetailRouteParams }, "params">>();
    const { itemData } = route.params;

    const imageUrl = itemData?.images?.[0] || "https://via.placeholder.com/300";

    return (
        <View
            style={[
                styles.container,
                { backgroundColor: theme.colors.background },
            ]}
        >
            <StatusBar
                barStyle={isDark ? "light-content" : "dark-content"}
                backgroundColor={theme.colors.background}
            />
            <View
                style={[
                    styles.header,
                    { borderBottomColor: theme.colors.border },
                ]}
            >
                <Image
                    source={{ uri: imageUrl }}
                    style={styles.image}
                    resizeMode="contain"
                />
            </View>
            <View style={styles.tabsContainer}>
                <CharacterDetailTabs characterData={itemData} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        padding: 20,
        alignItems: "center",
        borderBottomWidth: 1,
    },
    image: {
        width: 200,
        height: 200,
        borderRadius: 8,
    },
    tabsContainer: {
        flex: 1,
    },
});
