import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { itemsService } from './items.service';
import { itemsController } from './items.controller';
import { ChampionsService } from 'src/champions/champions.service';
import { RiotApiService } from 'src/riotApiService/riot.service';

@Module({
  imports: [HttpModule],
  providers: [itemsService, ChampionsService, RiotApiService],
  controllers: [itemsController],
})
export class ItemsModule {}