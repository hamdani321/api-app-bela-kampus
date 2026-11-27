import { Test, TestingModule } from '@nestjs/testing';
import { KelasController } from './kelas.controller.js';
import { KelasService } from './kelas.service.js';

describe('KelasController', () => {
  let controller: KelasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [KelasController],
      providers: [KelasService],
    }).compile();

    controller = module.get<KelasController>(KelasController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
