import { plainToInstance } from "class-transformer";
import { PaginationDto } from "./pagination.dto.js";
import { validate } from "class-validator";
import 'reflect-metadata';

describe('paginationDto', () => {
  it('should validate with default values', async () => {
    const dto = new PaginationDto();
    const errors = await validate(dto);
    console.log(errors);
    expect(errors.length).toBe(0);
  }); 
  
  it('should validate with valid data', async () => {
    const dto = new PaginationDto();
    
    dto.limit = 20;
    dto.page = 2;
    
    const errors = await validate(dto);

    expect(errors.length).toBe(0);
  }); 
  
  it('should not validate with invalid page', async () => {
    const dto = new PaginationDto();

    dto.page = -1;
    
    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThanOrEqual(1);

    errors.forEach(error => {
        if (error.property === 'page') {
            expect(error.constraints?.min).toBeDefined();
        } else {
            expect(true).toBeFalsy();
        }
    });
  });
  
  it('should not validate with invalid limit', async () => {
    const dto = new PaginationDto();
    dto.limit = -1;
    
    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThanOrEqual(1);

    errors.forEach(error => {
        if (error.property === 'limit') {
            expect(error.constraints?.min).toBeDefined();
        } else {
            expect(true).toBeFalsy();
        }
    });
  });

  it('should convert string into number', async () => {
    const input = {page : '2', limit : '10'};
    const dto = plainToInstance(PaginationDto, input);

    const errors = await validate(dto);

    expect(errors.length).toBe(0);
    expect(dto.page).toBe(2);
    expect(dto.limit).toBe(10);
  });
});