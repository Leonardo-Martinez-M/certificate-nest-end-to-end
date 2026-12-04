
export class PokemonApiResponse {
    count: number;
    next: string;
    previous: null;
    results: Response[];
}

export interface Response{
    name : string;
    url : string;
}