import type { CatApiResponse } from "../types/cat";


const API_URL = "https://api.freeapi.app/api/v1/public/cats/cat/random";

export const fetchRandomCat = async () => {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Failed to fetch cat");
    }

    const data: CatApiResponse = await response.json();
    return data.data;
};