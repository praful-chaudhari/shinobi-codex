import React, { useEffect, useState } from "react";
import {
    View,
    FlatList,
    ActivityIndicator,
    StyleSheet,
    Text,
} from "react-native";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { useTheme } from "../theme/ThemeContext";
import {
    fetchCharacters,
    fetchClans,
    fetchVillages,
    fetchKekkeiGenkai,
    fetchTailedBeasts,
    fetchTeams,
    fetchAkatsuki,
    fetchKara,
    ApiResponse,
} from "../api/dattebayo";
import { Card } from "../components/Card";

type ListRouteParams = {
    type:
        | "characters"
        | "clans"
        | "villages"
        | "kekkei-genkai"
        | "tailed-beasts"
        | "teams"
        | "akatsuki"
        | "kara";
};

const DEFAULT_IMAGES = [
    "https://images.unsplash.com/photo-1677143016924-82f8c6da9daa?q=80&w=400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1541562232579-512a21360020?q=80&w=400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?q=80&w=400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1743168624828-5de6eb24a2ce?q=80&w=400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1528360983277-13d401cdc186?q=80&w=400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1519638399535-1b036603ac77?q=80&w=400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1492571350019-22de08371fd3?q=80&w=400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?q=80&w=400&auto=format&fit=crop",
];

const getDefaultImage = (name: string) => {
    const index = name.length % DEFAULT_IMAGES.length;
    return DEFAULT_IMAGES[index];
};

export const ListScreen = () => {
    const { theme } = useTheme();
    const route = useRoute<RouteProp<{ params: ListRouteParams }, "params">>();
    const navigation = useNavigation<StackNavigationProp<any>>();
    const listType = route.params?.type || "characters";

    const [data, setData] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);

    const loadData = async (pageNum: number, isRefresh: boolean = false) => {
        if (!hasMore && !isRefresh) return;
        if (isRefresh) setRefreshing(true);
        else setLoading(true);

        try {
            let res: any;
            if (listType === "characters") {
                res = await fetchCharacters(pageNum);
            } else if (listType === "clans") {
                res = await fetchClans(pageNum);
            } else if (listType === "villages") {
                res = await fetchVillages(pageNum);
            } else if (listType === "kekkei-genkai") {
                res = await fetchKekkeiGenkai(pageNum);
            } else if (listType === "tailed-beasts") {
                res = await fetchTailedBeasts(pageNum);
            } else if (listType === "teams") {
                res = await fetchTeams(pageNum);
            } else if (listType === "akatsuki") {
                res = await fetchAkatsuki(pageNum);
            } else if (listType === "kara") {
                res = await fetchKara(pageNum);
            }

            const items =
                res.characters ||
                res.clans ||
                res.villages ||
                res["kekkei-genkai"] ||
                res["tailed-beasts"] ||
                res.teams ||
                res.akatsuki ||
                res.kara ||
                [];
            setData((prev) => (isRefresh ? items : [...prev, ...items]));

            if (items.length === 0 || items.length < res.pageSize) {
                setHasMore(false);
            } else {
                setHasMore(true);
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        loadData(1, true);
    }, [listType]);

    const handleLoadMore = () => {
        if (!loading && hasMore) {
            const nextPage = page + 1;
            setPage(nextPage);
            loadData(nextPage);
        }
    };

    const onRefresh = () => {
        setPage(1);
        setHasMore(true);
        loadData(1, true);
    };

    const renderItem = ({ item }: { item: any }) => {
        let title = item.name;
        let subtitle = "";
        let imageUrl = "";

        const isCharacterData = [
            "characters",
            "tailed-beasts",
            "akatsuki",
            "kara",
        ].includes(listType);

        if (isCharacterData) {
            imageUrl = item.images?.[0] || "";
            subtitle =
                item.personal?.affiliation?.[0] ||
                item.natureType?.[0] ||
                item.personal?.classification ||
                "Unknown Origin";
        } else {
            imageUrl = getDefaultImage(
                item.name || item.id?.toString() || "default",
            );
            subtitle = `${item.characters?.length || 0} Members`;
        }

        return (
            <Card
                title={item.name}
                subtitle={subtitle}
                imageUrl={imageUrl}
                onPress={() => {
                    if (isCharacterData) {
                        navigation.navigate("CharacterDetail", {
                            characterId: item.id,
                            itemData: item,
                        });
                    } else {
                        navigation.navigate("CollectionDetail", {
                            itemData: item,
                        });
                    }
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
            <FlatList
                data={data}
                keyExtractor={(item) => `${listType}-${item.id}`}
                renderItem={renderItem}
                onEndReached={handleLoadMore}
                onEndReachedThreshold={0.5}
                refreshing={refreshing}
                onRefresh={onRefresh}
                ListFooterComponent={() =>
                    loading && !refreshing ? (
                        <ActivityIndicator
                            size="large"
                            color={theme.colors.primary}
                            style={styles.loader}
                        />
                    ) : null
                }
                ListEmptyComponent={() =>
                    !loading && !refreshing ? (
                        <Text
                            style={[
                                styles.emptyText,
                                { color: theme.colors.subText },
                            ]}
                        >
                            No items found
                        </Text>
                    ) : null
                }
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    loader: {
        marginVertical: 20,
    },
    emptyText: {
        textAlign: "center",
        marginTop: 50,
        fontSize: 16,
    },
});
