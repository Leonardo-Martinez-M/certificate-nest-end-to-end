import { UpdatePokemonDto } from './update-pokemon.dto.js';
import { validate } from 'class-validator';
import 'reflect-metadata';

describe('UpdatePokemonDto', () => {
  it('should validate with valid data', async () => {
    const dto = new UpdatePokemonDto();

    const errors = await validate(dto);
    expect(errors.length).toBe(0);
  });


  it('should not validate with negative hp', async () => {
    const dto = new UpdatePokemonDto();
    dto.hp = -10;

    const errors = await validate(dto);
    const hpError = errors.find((error) => error.property === 'hp');

    expect(hpError).toBeDefined();
    expect(hpError?.constraints?.min).toBeDefined();
  });
});