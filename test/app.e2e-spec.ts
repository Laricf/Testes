import request from 'supertest'; // Biblioteca para fazer requisições HTTP
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication;
  
  // O 'beforeAll' configura e inicializa a aplicação
  beforeAll(async () => {
    // 1. Cria um módulo de teste usando o AppModule principal
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    // 2. Cria a instância da aplicação NestJS
    app = moduleFixture.createNestApplication();
    await app.init(); // Inicia o servidor HTTP da aplicação
  });

  // O teste em si
  it('/ (GET) - deve retornar a saudação real do AppService (status 200)', () => {
    // 3. Usa supertest para fazer uma requisição GET para a rota raiz ('/')
    return request(app.getHttpServer())
      .get('/')
      .expect(200) // 4. Espera que o status HTTP seja 200 (OK)
      .expect('Saudações, World!'); // 5. Espera que o corpo da resposta seja o valor retornado pela lógica real da aplicação
  });

  // Limpeza
  afterAll(async () => {
    // Adiciona uma verificação para garantir que 'app' foi inicializado
    if (app) { 
      await app.close();
    }
  });
});
