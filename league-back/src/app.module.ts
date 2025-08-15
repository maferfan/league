import { Module } from '@nestjs/common';
import { ChampionsModule } from './champions/champions.module';
import { IAModule } from './IA/IA.module';
import { ItemsModule } from './Items/items.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    IAModule,
    ChampionsModule,
    ItemsModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  ],
})
export class AppModule {}
