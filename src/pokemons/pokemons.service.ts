import { PokemonAPIPokemonResponse } from './interfaces/pokemonapi-pokemon.response.js';
import { PokemonApiResponse } from './interfaces/pokemonapi.response.js';
import { PaginationDto } from '../shared/dtos/pagination.dto.js';
import { CreatePokemonDto } from './dto/create-pokemon.dto.js';
import { UpdatePokemonDto } from './dto/update-pokemon.dto.js';
import { Pokemon } from './entities/pokemon.entity.js';
import { Injectable } from '@nestjs/common';

@Injectable()
export class PokemonsService {

  paginatedPokemonCache = new Map<string, Pokemon[]>();

  create(createPokemonDto: CreatePokemonDto) {
    return 'This action adds a new pokemon';
  }

  async findAll(paginationDto: PaginationDto): Promise<Pokemon[]> {

    const { limit = 10, page = 1 } = paginationDto;
    const offset = (page - 1) * limit;

    const cacheKey = `${limit}-${page}`;

    if (this.paginatedPokemonCache.has(cacheKey)) {
      return this.paginatedPokemonCache.get(cacheKey)!;
    }

    const url = `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`;
    const response = await fetch(url)
    const data = (await response.json()) as PokemonApiResponse;

    const PromiseResponse = data.results.map(result => {
      const url = result.url;
      const id = url.split('/').at(-2)!;

      return this.findPokemonInformationById(+id);
    });

    const pokemons = await Promise.all(PromiseResponse);
    return pokemons;  
  }

  findOne(id: number) {
    return `This action returns a #${id} pokemon`;
  }

  update(id: number, updatePokemonDto: UpdatePokemonDto) {
    return `This action updates a #${id} pokemon`;
  }

  remove(id: number) {
    return `This action removes a #${id} pokemon`;
  }

  private async findPokemonInformationById(id: number): Promise<Pokemon> {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
   
    const data = (await response.json()) as PokemonAPIPokemonResponse;

    return {
      id : data.id,
      name : data.name,
      type : data.types[0].type.name,
      hp : data.stats[0].base_stat,
      sprites : [ data.sprites.front_default!, data.sprites.back_default! ]
    }
  }
}
