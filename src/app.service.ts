// src/app.service.ts - Código CORRIGIDO
import { Injectable } from '@nestjs/common';
import { ConfigService } from './config/config.service'; // Mantenha a dependência

@Injectable()
export class AppService {
  constructor(private readonly configService: ConfigService) {}

  getHello(): string {
    // 1. Obtém o prefixo do ConfigService (que no teste, será o MOCK)
    const prefix = this.configService.get('GREETING_PREFIX');
    
    // 2. Combina o prefixo. Como o MOCK retorna 'Olá de Mock, ' com o espaço,
    // o resultado final será a combinação exata esperada pelo teste.
    return `${prefix}World!`;
    
    // Se a lógica do seu ConfigService real garantir que 'get' nunca retorna undefined/null,
    // esta linha simples resolve o problema.
  }
}