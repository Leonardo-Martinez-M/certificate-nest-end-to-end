import { CreatePokemonDto } from './create-pokemon.dto.js';
import { validate } from 'class-validator';
import 'reflect-metadata';

describe('CreatePokemonDto', () => {
  it('should validate with valid data', async () => {
    const dto = new CreatePokemonDto();
    dto.name = 'Pikachu';
    dto.types = 'Electric';
    dto.hp = 100;
    dto.sprites = ['sprite1.png', 'sprite2.png'];

    const errors = await validate(dto);
    expect(errors.length).toBe(0);
  });

  it('should validate without optional hp', async () => {
    const dto = new CreatePokemonDto();
    dto.name = 'Pikachu';
    dto.types = 'Electric';
    dto.sprites = ['sprite1.png'];

    const errors = await validate(dto);
    expect(errors.length).toBe(0);
  });

  it('should not validate with invalid name', async () => {
    const dto = new CreatePokemonDto();
    dto.name = '';
    dto.types = 'Electric';
    dto.sprites = ['sprite1.png'];

    const errors = await validate(dto);
    const nameError = errors.find((error) => error.property === 'name');

    expect(nameError).toBeDefined();
    expect(nameError?.constraints?.isNotEmpty).toBeDefined();
  });

  it('should not validate with invalid types', async () => {
    const dto = new CreatePokemonDto();
    dto.name = 'Pikachu';
    dto.types = '';
    dto.sprites = ['sprite1.png'];

    const errors = await validate(dto);
    const typesError = errors.find((error) => error.property === 'types');

    expect(typesError).toBeDefined();
    expect(typesError?.constraints?.isNotEmpty).toBeDefined();
  });

  it('should not validate with negative hp', async () => {
    const dto = new CreatePokemonDto();
    dto.name = 'Pikachu';
    dto.types = 'Electric';
    dto.hp = -10;
    dto.sprites = ['sprite1.png'];

    const errors = await validate(dto);
    const hpError = errors.find((error) => error.property === 'hp');

    expect(hpError).toBeDefined();
    expect(hpError?.constraints?.min).toBeDefined();
  });

  it('should not validate if sprites is not an array', async () => {
    const dto = new CreatePokemonDto();
    dto.name = 'Pikachu';
    dto.types = 'Electric';
    dto.sprites = 'not-an-array' as any;

    const errors = await validate(dto);
    const spritesError = errors.find((error) => error.property === 'sprites');

    expect(spritesError).toBeDefined();
    expect(spritesError?.constraints?.isArray).toBeDefined();
  });

  it('should not validate if sprites contains non-string elements', async () => {
    const dto = new CreatePokemonDto();
    dto.name = 'Pikachu';
    dto.types = 'Electric';
    dto.sprites = ['sprite1.png', 123 as any];

    const errors = await validate(dto);
    const spritesError = errors.find((error) => error.property === 'sprites');

    expect(spritesError).toBeDefined();
    expect(spritesError?.constraints?.isString).toBeDefined();
  });
});