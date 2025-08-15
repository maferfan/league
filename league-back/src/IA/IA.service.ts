import { Injectable } from '@nestjs/common';
import OpenAI from 'openai';
import { ChampionsService } from 'src/champions/champions.service';

@Injectable()
export class AiService {
  private readonly apiKeyOPENAI = process.env.OPENAI_API_KEY;
  private readonly client = new OpenAI({
    apiKey: this.apiKeyOPENAI,
  });
 constructor(
    private readonly championService: ChampionsService,
  ) {}
  async getMatchupBuild(champ1: string, champ2: string) {
    const version = await this.championService.getLatestVersion()
    const system =
      `Responda em português. Retorne SOMENTE JSON válido no formato {${champ1}:[6], ${champ2}:[6]}. Sem explicações. da versão ${version}`;

    const user = `build ${champ1} x ${champ2}, 
    me diga quais 6 itens cada um faz quando se enfrentam, nao precisa explicar, só digue os itens, em português.`;

    const completion = await this.client.chat.completions.create({
      model: 'gpt-5',
      reasoning_effort: 'low',
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: system }, 
        { role: 'user', content: user }, 
      ],
    });

    return completion.choices[0].message.content;
  }
}
