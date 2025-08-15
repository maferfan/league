import { Injectable } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';
import { ChampionsService } from 'src/champions/champions.service';
import { RiotApiService } from 'src/riotApiService/riot.service';

@Injectable()
export class itemsService {
  private readonly baseUrl = 'https://ddragon.leagueoflegends.com';

  constructor(
    private readonly riotApiService: RiotApiService,
    private readonly championService: ChampionsService,
  ) {}

  async getItems() {
    const version = await this.championService.getLatestVersion();
    const res = await firstValueFrom(
      this.riotApiService.get(
        `${this.baseUrl}/cdn/${version}/data/pt_BR/item.json`,
      ),
    );

    const items = Object.values(res.data.data).map((item: {
        name: string,
        image: {
            full: string
        }
    }) => {
        return {
            name: item.name,
            image: item.image.full
        }
    })

    return items;
  }
}
