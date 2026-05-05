export interface Cat {
    id: number;
    name: string;
    temperament: string;
    origin: string;
    description: string;
    life_span: string;
    intelligence: number;
    affection_level: number;
    energy_level: number;
    image: string;
}

export interface CatApiResponse {
    statusCode: number;
    data: Cat;
    message: string;
    success: boolean;
}