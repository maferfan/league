import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ChampionsController } from './champions.controller';
import { ChampionsService } from './champions.service';
import { RiotApiService } from 'src/riotApiService/riot.service';
@Module({
  imports: [HttpModule],
  controllers: [ChampionsController],
  providers: [ChampionsService, RiotApiService],
})
export class ChampionsModule {}
