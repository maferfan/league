import { NestFactory } from '@nestjs/core';
import { ChampionsModule } from './champions/champions.module';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors()
  await app.listen(3000);
}
bootstrap();
