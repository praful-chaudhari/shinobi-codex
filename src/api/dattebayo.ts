export const BASE_URL = "https://dattebayo-api.onrender.com";

export interface PaginatedResponse<T, Key extends string> {
    currentPage: number;
    pageSize: number;
    total: number;
}

export type ApiResponse<T, Key extends string> = PaginatedResponse<T, Key> & {
    [K in Key]: T[];
};

export interface Character {
    id: number;
    name: string;
    images: string[];
    debut?: any;
    family?: any;
    jutsu?: string[];
    natureType?: string[];
    personal?: any;
    rank?: any;
    tools?: string[];
    voiceActors?: any;
    uniqueTraits?: string[];
}

export interface Clan {
    id: number;
    name: string;
    characters?: number[];
}

export interface Village {
    id: number;
    name: string;
    characters?: number[];
}

export interface GenericCollection {
    id: number;
    name: string;
    characters?: number[];
}

export async function fetchCharacters(
    page: number = 1,
    limit: number = 20,
): Promise<ApiResponse<Character, "characters">> {
    const url = `${BASE_URL}/characters?page=${page}&limit=${limit}`;
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("Failed to fetch characters");
    }
    return response.json();
}

export async function fetchClans(
    page: number = 1,
    limit: number = 20,
): Promise<ApiResponse<Clan, "clans">> {
    const url = `${BASE_URL}/clans?page=${page}&limit=${limit}`;
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("Failed to fetch clans");
    }
    return response.json();
}

export async function fetchVillages(
    page: number = 1,
    limit: number = 20,
): Promise<ApiResponse<GenericCollection, "villages">> {
    const url = `${BASE_URL}/villages?page=${page}&limit=${limit}`;
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("Failed to fetch villages");
    }
    return response.json();
}

export async function fetchKekkeiGenkai(
    page: number = 1,
    limit: number = 20,
): Promise<ApiResponse<GenericCollection, "kekkei-genkai">> {
    const url = `${BASE_URL}/kekkei-genkai?page=${page}&limit=${limit}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to fetch kekkei-genkai");
    return response.json();
}

export async function fetchTailedBeasts(
    page: number = 1,
    limit: number = 20,
): Promise<ApiResponse<Character, "tailed-beasts">> {
    const url = `${BASE_URL}/tailed-beasts?page=${page}&limit=${limit}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to fetch tailed beasts");
    return response.json();
}

export async function fetchTeams(
    page: number = 1,
    limit: number = 20,
): Promise<ApiResponse<GenericCollection, "teams">> {
    const url = `${BASE_URL}/teams?page=${page}&limit=${limit}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to fetch teams");
    return response.json();
}

export async function fetchAkatsuki(
    page: number = 1,
    limit: number = 20,
): Promise<ApiResponse<Character, "akatsuki">> {
    const url = `${BASE_URL}/akatsuki?page=${page}&limit=${limit}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to fetch akatsuki");
    return response.json();
}

export async function fetchKara(
    page: number = 1,
    limit: number = 20,
): Promise<ApiResponse<Character, "kara">> {
    const url = `${BASE_URL}/kara?page=${page}&limit=${limit}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to fetch kara");
    return response.json();
}

export async function fetchCharacterById(id: number): Promise<Character> {
    const url = `${BASE_URL}/characters/${id}`;
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("Failed to fetch character details");
    }
    return response.json();
}

export async function fetchCharactersByIds(
    ids: number[],
): Promise<Character[]> {
    const results: Character[] = [];

    for (const id of ids) {
        try {
            const char = await fetchCharacterById(id);
            results.push(char);
        } catch (e) {
            console.warn(`Failed to fetch character ${id}`);
        }
    }
    return results;
}
