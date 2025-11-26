// src/app.module.ts (Código CORRIGIDO)
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigService } from './config/config.service'; // Certifique-se de importar

@Module({
  imports: [],
  controllers: [AppController],
  providers: [
    AppService, 
    // AGORA ESTÁ INCLUÍDO: O NestJS pode resolver a dependência do AppService
    ConfigService 
  ],
})
export class AppModule {}