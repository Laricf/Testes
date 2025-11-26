import { Test, TestingModule } from '@nestjs/testing';
import { AppService } from './app.service';
import { ConfigService } from './config/config.service'; // Dependência real

// Mock da dependência ConfigService:
const mockConfigService = {
  // O valor retornado por 'get' no mock substitui o valor real
  get: (key: string) => {
    if (key === 'GREETING_PREFIX') {
      return 'Olá de Mock, '; // O valor mockado
    }
    return '';
  },
};

describe('AppService', () => {
  let service: AppService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AppService,
        {
          // **CHAVE AQUI**: Diz ao Nest para usar este provedor mockado
          provide: ConfigService, 
          useValue: mockConfigService, // Usamos o nosso objeto simples como valor
        },
      ],
    }).compile(); // Compila o módulo de teste

    service = module.get<AppService>(AppService);
  });

  it('1. deve ser definido', () => {
    expect(service).toBeDefined();
  });

  it('2. deve retornar a saudação com o prefixo do ConfigService MOCKADO', () => {
    // O AppService real está usando o ConfigService MOCKADO.
    expect(service.getHello()).toBe('Olá de Mock, World!');
  });
});