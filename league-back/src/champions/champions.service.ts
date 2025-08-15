import { Injectable } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';
import { ChampionDto } from './champions.dto';
import { RiotApiService } from 'src/riotApiService/riot.service';

@Injectable()
export class ChampionsService {
  private readonly baseUrl = 'https://ddragon.leagueoflegends.com';

  constructor(private readonly riotApiService: RiotApiService) {}

  async getLatestVersion(): Promise<string> {
    const { data } = await firstValueFrom(
      this.riotApiService.get(`${this.baseUrl}/api/versions.json`),
    );
    return data[0];
  }

  async getChampionList(): Promise<ChampionDto[]> {
    const version = await this.getLatestVersion();

    const { data } = await firstValueFrom(
      this.riotApiService.get(
        `${this.baseUrl}/cdn/${version}/data/pt_BR/champion.json`,
      ),
    );
    const championsData = data.data;
    return Object.values(championsData).map((item: ChampionDto) => ({
      id: item.id,
      key: item.key,
      name: item.name,
      title: item.title,
      image: item.image,
    }));
  }

  async getChampionById(championId: string): Promise<ChampionDto> {
    const version = await this.getLatestVersion();

    const { data } = await firstValueFrom(
      this.riotApiService.get(
        `${this.baseUrl}/cdn/${version}/data/pt_BR/champion/${championId}.json`,
      ),
    );

    const champ = data.data[championId];

    return {
      id: champ.id,
      key: champ.key,
      name: champ.name,
      title: champ.title,
      image: champ.image,
      lore: champ.lore,
    };
  }
}
