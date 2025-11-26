import { Injectable } from '@nestjs/common';

@Injectable()
export class ConfigService {
  get(key: string): string {
    // Lógica real de configuração (ex: lendo de um .env)
    if (key === 'GREETING_PREFIX') {
        return 'Saudações, '; 
    }
    return '';
  }
}