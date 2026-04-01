import React from "react";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useTheme } from "../theme/ThemeContext";

const Tab = createMaterialTopTabNavigator();

const InfoTab = ({ route }: any) => {
    const { characterData } = route.params;
    const { theme } = useTheme();

    return (
        <ScrollView
            style={[
                styles.tabContent,
                { backgroundColor: theme.colors.background },
            ]}
        >
            <Text
                style={[styles.sectionTitle, { color: theme.colors.primary }]}
            >
                Personal Info
            </Text>
            <Text style={[styles.text, { color: theme.colors.text }]}>
                <Text style={styles.bold}>Birthdate: </Text>
                {characterData?.personal?.birthdate || "N/A"}
            </Text>
            <Text style={[styles.text, { color: theme.colors.text }]}>
                <Text style={styles.bold}>Sex: </Text>
                {characterData?.personal?.sex || "N/A"}
            </Text>
            <Text style={[styles.text, { color: theme.colors.text }]}>
                <Text style={styles.bold}>Rank: </Text>
                {characterData?.rank?.ninjaRank?.["Part II"] ||
                    characterData?.rank?.ninjaRank?.["Part I"] ||
                    "N/A"}
            </Text>

            <Text
                style={[
                    styles.sectionTitle,
                    { color: theme.colors.primary, marginTop: 16 },
                ]}
            >
                Nature Types
            </Text>
            {characterData?.natureType?.map((n: string, i: number) => (
                <Text
                    key={i}
                    style={[styles.text, { color: theme.colors.text }]}
                >
                    - {n}
                </Text>
            )) || (
                <Text style={[styles.text, { color: theme.colors.subText }]}>
                    Unknown
                </Text>
            )}

            {characterData?.uniqueTraits &&
                characterData.uniqueTraits.length > 0 && (
                    <>
                        <Text
                            style={[
                                styles.sectionTitle,
                                { color: theme.colors.primary, marginTop: 16 },
                            ]}
                        >
                            Unique Traits
                        </Text>
                        {characterData.uniqueTraits.map(
                            (t: string, i: number) => (
                                <Text
                                    key={i}
                                    style={[
                                        styles.text,
                                        { color: theme.colors.text },
                                    ]}
                                >
                                    - {t}
                                </Text>
                            ),
                        )}
                    </>
                )}
        </ScrollView>
    );
};

const JutsusTab = ({ route }: any) => {
    const { characterData } = route.params;
    const { theme } = useTheme();

    return (
        <ScrollView
            style={[
                styles.tabContent,
                { backgroundColor: theme.colors.background },
            ]}
        >
            <Text
                style={[styles.sectionTitle, { color: theme.colors.primary }]}
            >
                Known Jutsus
            </Text>
            {characterData?.jutsu?.map((jutsu: string, i: number) => (
                <Text
                    key={i}
                    style={[
                        styles.text,
                        { color: theme.colors.text, marginBottom: 4 },
                    ]}
                >
                    • {jutsu}
                </Text>
            )) || (
                <Text style={[styles.text, { color: theme.colors.subText }]}>
                    None
                </Text>
            )}
        </ScrollView>
    );
};

const ToolsTab = ({ route }: any) => {
    const { characterData } = route.params;
    const { theme } = useTheme();

    return (
        <ScrollView
            style={[
                styles.tabContent,
                { backgroundColor: theme.colors.background },
            ]}
        >
            <Text
                style={[styles.sectionTitle, { color: theme.colors.primary }]}
            >
                Tools
            </Text>
            {characterData?.tools?.map((tool: string, i: number) => (
                <Text
                    key={i}
                    style={[
                        styles.text,
                        { color: theme.colors.text, marginBottom: 4 },
                    ]}
                >
                    • {tool}
                </Text>
            )) || (
                <Text style={[styles.text, { color: theme.colors.subText }]}>
                    None
                </Text>
            )}
        </ScrollView>
    );
};

export default function CharacterDetailTabs({
    characterData,
}: {
    characterData: any;
}) {
    const { theme } = useTheme();

    return (
        <Tab.Navigator
            screenOptions={{
                tabBarActiveTintColor: theme.colors.primary,
                tabBarInactiveTintColor: theme.colors.subText,
                tabBarStyle: { backgroundColor: theme.colors.card },
                tabBarIndicatorStyle: { backgroundColor: theme.colors.primary },
            }}
        >
            <Tab.Screen
                name="Info"
                component={InfoTab}
                initialParams={{ characterData }}
            />
            <Tab.Screen
                name="Jutsus"
                component={JutsusTab}
                initialParams={{ characterData }}
            />
            <Tab.Screen
                name="Tools"
                component={ToolsTab}
                initialParams={{ characterData }}
            />
        </Tab.Navigator>
    );
}

const styles = StyleSheet.create({
    tabContent: {
        flex: 1,
        padding: 16,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 8,
    },
    text: {
        fontSize: 16,
        lineHeight: 24,
    },
    bold: {
        fontWeight: "bold",
    },
});
