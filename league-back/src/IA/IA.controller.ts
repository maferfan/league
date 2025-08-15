import { Body, Controller, Get, Post, Query } from "@nestjs/common";
import { AiService } from "./IA.service";

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('conversations')
  create(@Body() body: { champ1: string; champ2: string }) {
    return this.aiService.getMatchupBuild(body.champ1, body.champ2);
  }

}
