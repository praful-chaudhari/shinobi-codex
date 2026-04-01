import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { createStackNavigator } from "@react-navigation/stack";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { ListScreen } from "../screens/ListScreen";
import { CharacterDetailScreen } from "../screens/CharacterDetailScreen";
import { CollectionDetailScreen } from "../screens/CollectionDetailScreen";
import { useTheme } from "../theme/ThemeContext";
import { ThemeToggle } from "../components/ThemeToggle";
import { View } from "react-native";

const Drawer = createDrawerNavigator();
const Stack = createStackNavigator();

function CharactersStack() {
    const { theme } = useTheme();

    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: { backgroundColor: theme.colors.card },
                headerTintColor: theme.colors.text,
            }}
        >
            <Stack.Screen
                name="CharacterList"
                component={ListScreen}
                initialParams={{ type: "characters" }}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="CharacterDetail"
                component={CharacterDetailScreen}
                options={({ route }: any) => ({
                    title: route.params?.itemData?.name || "Details",
                    headerBackTitleVisible: false,
                })}
            />
            <Stack.Screen
                name="CollectionDetail"
                component={CollectionDetailScreen}
                options={({ route }: any) => ({
                    title: route.params?.itemData?.name || "Collection",
                    headerBackTitleVisible: false,
                })}
            />
        </Stack.Navigator>
    );
}

function ClansStack() {
    const { theme } = useTheme();
    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: { backgroundColor: theme.colors.card },
                headerTintColor: theme.colors.text,
            }}
        >
            <Stack.Screen
                name="ClanList"
                component={ListScreen}
                initialParams={{ type: "clans" }}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="CollectionDetail"
                component={CollectionDetailScreen}
                options={({ route }: any) => ({
                    title: route.params?.itemData?.name || "Collection",
                    headerBackTitleVisible: false,
                })}
            />
            <Stack.Screen
                name="CharacterDetail"
                component={CharacterDetailScreen}
                options={({ route }: any) => ({
                    title: route.params?.itemData?.name || "Details",
                    headerBackTitleVisible: false,
                })}
            />
        </Stack.Navigator>
    );
}

function VillagesStack() {
    const { theme } = useTheme();
    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: { backgroundColor: theme.colors.card },
                headerTintColor: theme.colors.text,
            }}
        >
            <Stack.Screen
                name="VillageList"
                component={ListScreen}
                initialParams={{ type: "villages" }}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="CollectionDetail"
                component={CollectionDetailScreen}
                options={({ route }: any) => ({
                    title: route.params?.itemData?.name || "Collection",
                    headerBackTitleVisible: false,
                })}
            />
            <Stack.Screen
                name="CharacterDetail"
                component={CharacterDetailScreen}
                options={({ route }: any) => ({
                    title: route.params?.itemData?.name || "Details",
                    headerBackTitleVisible: false,
                })}
            />
        </Stack.Navigator>
    );
}

function createCollectionStack(typeName: string, routeName: string) {
    return function GenericStack() {
        const { theme } = useTheme();
        return (
            <Stack.Navigator
                screenOptions={{
                    headerStyle: { backgroundColor: theme.colors.card },
                    headerTintColor: theme.colors.text,
                }}
            >
                <Stack.Screen
                    name={routeName}
                    component={ListScreen}
                    initialParams={{ type: typeName }}
                    options={{ headerShown: false }}
                />
                <Stack.Screen
                    name="CollectionDetail"
                    component={CollectionDetailScreen}
                    options={({ route }: any) => ({
                        title: route.params?.itemData?.name || "Collection",
                        headerBackTitleVisible: false,
                    })}
                />
                <Stack.Screen
                    name="CharacterDetail"
                    component={CharacterDetailScreen}
                    options={({ route }: any) => ({
                        title: route.params?.itemData?.name || "Details",
                        headerBackTitleVisible: false,
                    })}
                />
            </Stack.Navigator>
        );
    };
}

const KekkeiGenkaiStack = createCollectionStack(
    "kekkei-genkai",
    "KekkeiGenkaiList",
);
const TailedBeastStack = createCollectionStack(
    "tailed-beasts",
    "TailedBeastList",
);
const TeamStack = createCollectionStack("teams", "TeamList");
const AkatsukiStack = createCollectionStack("akatsuki", "AkatsukiList");
const KaraStack = createCollectionStack("kara", "KaraList");

export const RootNavigator = () => {
    const { theme } = useTheme();

    return (
        <NavigationContainer
            theme={{
                ...DefaultTheme,
                dark: theme.type === "dark",
                colors: {
                    ...DefaultTheme.colors,
                    primary: theme.colors.primary,
                    background: theme.colors.background,
                    card: theme.colors.card,
                    text: theme.colors.text,
                    border: theme.colors.border,
                    notification: theme.colors.danger,
                },
            }}
        >
            <Drawer.Navigator
                screenOptions={{
                    headerStyle: { backgroundColor: theme.colors.card },
                    headerTintColor: theme.colors.text,
                    drawerStyle: { backgroundColor: theme.colors.background },
                    drawerActiveTintColor: theme.colors.primary,
                    drawerInactiveTintColor: theme.colors.text,
                    headerRight: () => (
                        <View style={{ marginRight: 15 }}>
                            <ThemeToggle />
                        </View>
                    ),
                }}
                initialRouteName="Characters"
            >
                <Drawer.Screen name="Characters" component={CharactersStack} />
                <Drawer.Screen name="Clans" component={ClansStack} />
                <Drawer.Screen name="Villages" component={VillagesStack} />
                <Drawer.Screen
                    name="Kekkei Genkai"
                    component={KekkeiGenkaiStack}
                />
                <Drawer.Screen
                    name="Tailed Beasts"
                    component={TailedBeastStack}
                />
                <Drawer.Screen name="Teams" component={TeamStack} />
                <Drawer.Screen name="Akatsuki" component={AkatsukiStack} />
                <Drawer.Screen name="Kara" component={KaraStack} />
            </Drawer.Navigator>
        </NavigationContainer>
    );
};
