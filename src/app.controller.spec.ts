import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

// 1. Crie um mock para o AppService
const mockAppService = {
  // Simule o método que o AppController chama
  getHello: () => 'Hello de Mock do Controller!',
};

describe('AppController', () => {
  let appController: AppController;
  
  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        // 2. Substitua o AppService real pelo mock
        {
          provide: AppService, // O token (classe) que o NestJS está injetando
          useValue: mockAppService, // O objeto mock que será usado
        },
      ],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('root', () => {
    it('should return "Hello de Mock do Controller!"', () => {
      // O teste agora verifica o valor retornado pelo mock, não a lógica real do AppService.
      expect(appController.getHello()).toBe('Hello de Mock do Controller!');
    });
  });
});
