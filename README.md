# 🧪 Testes Unitários e E2E em NestJS

Este repositório contém uma aplicação construída com [NestJS](https://nestjs.com/) desenvolvida como projeto acadêmico para demonstrar a implementação e as melhores práticas de **Testes Unitários** e **Testes Ponta-a-Ponta (E2E)** em um ecossistema TypeScript.

O foco principal do projeto é aplicar conceitos de qualidade de software, isolamento de dependências através de *mocks* e simulação de requisições HTTP para validação de rotas.

## 🚀 Tecnologias Utilizadas

* **Linguagem:** TypeScript
* **Framework:** NestJS (v11)
* **Testrunner e Asserções:** Jest
* **Testes HTTP (E2E):** Supertest

## 📂 Estrutura de Testes

O projeto está organizado para separar claramente as responsabilidades:

* **Testes Unitários (`src/**/*.spec.ts`):** Focados em testar serviços e componentes isolados. Utilizam a técnica de *mocking* para simular dependências externas (como o `ConfigService` injetado no `AppService`), garantindo que o teste valide estritamente a regra de negócio da unidade em questão.
* **Testes E2E (`test/**/*.e2e-spec.ts`):** Focados em testar o fluxo completo da aplicação. O ecossistema de testes do NestJS sobe uma instância real da aplicação em memória e o Supertest realiza requisições HTTP reais (como `GET /`) para validar o retorno integrado da rota, incluindo o Status Code (`200 OK`) e o corpo da resposta.

## 🛠️ Como Executar Localmente

### Pré-requisitos
* Node.js instalado.

### Instalação

Clone o repositório e instale as dependências:

```bash
git clone [https://github.com/Laricf/Testes.git](https://github.com/Laricf/Testes.git)
cd Testes
npm install

Comandos de Teste
A suíte de testes está configurada no package.json. Utilize os scripts abaixo de acordo com a sua necessidade:

Testes Unitários:

Bash
# Executa todos os testes unitários
npm run test

# Executa os testes em modo de observação (watch)
npm run test:watch
Testes Ponta-a-Ponta (E2E):

Bash
# Executa os testes E2E validando os endpoints
npm run test:e2e
Cobertura de Código (Coverage):

Bash
# Gera um relatório completo mostrando a porcentagem de código coberta
npm run test:cov
🧠 Conceitos Aplicados em Código
1. Injeção de Dependências e Mocking (Unitário)
No arquivo app.service.spec.ts, o provedor real do ConfigService é substituído por um objeto simulado. Isso garante que a lógica de saudação do AppService possa ser validada sem depender de variáveis de ambiente reais:

TypeScript
{
  provide: ConfigService, 
  useValue: mockConfigService,
}
2. Validação de API com Supertest (E2E)
No arquivo app.e2e-spec.ts, o módulo principal (AppModule) é compilado e testado de ponta a ponta sem subir o servidor de produção na porta padrão:

TypeScript
return request(app.getHttpServer())
  .get('/')
  .expect(200)
  .expect('Saudações, World!');


Desenvolvido por: Larissa Conrado de Figueiredo 
