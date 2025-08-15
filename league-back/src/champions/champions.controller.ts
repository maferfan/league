import { Controller, Get, Param } from '@nestjs/common';
import { ChampionsService } from './champions.service';

@Controller('champions')
export class ChampionsController {
  constructor(private readonly championsService: ChampionsService) {}

  @Get()
  async findAll() {
    const champions = await this.championsService.getChampionList();
    return champions;
  }
  @Get('/version')
  async findVersion() {
    const version = await this.championsService.getLatestVersion();
    return version;
  }
  @Get(':id')
  async findOne(@Param('id') id: string) {
    const championId = await this.championsService.getChampionById(id);
    return championId;
  }
}
