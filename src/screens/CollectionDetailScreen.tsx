import React, { useEffect, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    ActivityIndicator,
} from "react-native";
import { useRoute, RouteProp, useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { useTheme } from "../theme/ThemeContext";
import {
    fetchCharactersByIds,
    Character,
    GenericCollection,
} from "../api/dattebayo";
import { Card } from "../components/Card";

type CollectionRouteParams = {
    itemData: GenericCollection;
};

export const CollectionDetailScreen = () => {
    const { theme } = useTheme();
    const route =
        useRoute<RouteProp<{ params: CollectionRouteParams }, "params">>();
    const navigation = useNavigation<StackNavigationProp<any>>();
    const { itemData } = route.params;

    const [characters, setCharacters] = useState<Character[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const loadCharacters = async () => {
            const charIds = itemData.characters || [];
            if (charIds.length === 0) return;

            const idsToFetch = charIds.slice(0, 10);

            setLoading(true);
            try {
                const fetchedChars = await fetchCharactersByIds(idsToFetch);
                setCharacters(fetchedChars);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        loadCharacters();
    }, [itemData]);

    const renderItem = ({ item }: { item: Character }) => {
        const imageUrl = item.images?.[0] || "";
        const subtitle =
            item.personal?.affiliation?.[0] ||
            item.natureType?.[0] ||
            "Unknown Origin";

        return (
            <Card
                title={item.name}
                subtitle={subtitle}
                imageUrl={imageUrl}
                onPress={() => {
                    navigation.navigate("CharacterDetail", {
                        characterId: item.id,
                        itemData: item,
                    });
                }}
            />
        );
    };

    return (
        <View
            style={[
                styles.container,
                { backgroundColor: theme.colors.background },
            ]}
        >
            <View
                style={[
                    styles.header,
                    { borderBottomColor: theme.colors.border },
                ]}
            >
                <Text style={[styles.title, { color: theme.colors.text }]}>
                    {itemData.name}
                </Text>
                <Text
                    style={[styles.subtitle, { color: theme.colors.subText }]}
                >
                    {itemData.characters?.length || 0} Known Members
                </Text>
            </View>

            {loading ? (
                <ActivityIndicator
                    size="large"
                    color={theme.colors.primary}
                    style={styles.loader}
                />
            ) : (
                <FlatList
                    data={characters}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={renderItem}
                    ListEmptyComponent={
                        <Text
                            style={[
                                styles.emptyText,
                                { color: theme.colors.subText },
                            ]}
                        >
                            {itemData.characters?.length
                                ? "Failed to load characters."
                                : "No characters found in this collection."}
                        </Text>
                    }
                    ListFooterComponent={
                        itemData.characters &&
                        itemData.characters.length > 10 ? (
                            <Text
                                style={[
                                    styles.footerText,
                                    { color: theme.colors.subText },
                                ]}
                            >
                                ...and {itemData.characters.length - 10} more
                            </Text>
                        ) : null
                    }
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        padding: 24,
        alignItems: "center",
        borderBottomWidth: 1,
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
    },
    loader: {
        marginTop: 40,
    },
    emptyText: {
        textAlign: "center",
        marginTop: 50,
        fontSize: 16,
    },
    footerText: {
        textAlign: "center",
        marginVertical: 20,
        fontSize: 14,
        fontStyle: "italic",
    },
});
