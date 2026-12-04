import { IsArray, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from "class-validator";
import 'reflect-metadata';

export class CreatePokemonDto {
    @IsNotEmpty({message: 'El nombre es obligatorio'})
    @IsString({message: 'El nombre debe ser una cadena de texto'})
    name: string;

    @IsNotEmpty({message: 'Los tipos son obligatorios'})
    @IsString({message: 'Los tipos deben ser una cadena de texto'})
    types: string;
 
    @IsOptional({message: 'El HP es opcional'})
    @IsNumber({},{message: 'El HP debe ser un número'})
    @Min(0, {message: 'El HP debe ser mayor o igual a 0'})
    hp?: number

    @IsNotEmpty({message: 'Los sprites son obligatorios'})
    @IsArray({message: 'Los sprites deben ser un arreglo de cadenas de texto'})
    @IsString({each: true, message: 'Cada sprite debe ser una cadena de texto'})
    sprites: string[]

}
