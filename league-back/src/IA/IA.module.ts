import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { AiService } from './IA.service';
import { AiController } from './IA.controller';
import { ChampionsService } from 'src/champions/champions.service';
import { RiotApiService } from 'src/riotApiService/riot.service';

@Module({
  imports: [HttpModule],
  providers: [AiService, ChampionsService, RiotApiService],
  controllers: [AiController],
})
export class IAModule {}