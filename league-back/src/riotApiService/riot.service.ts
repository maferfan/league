import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';

@Injectable()
export class RiotApiService {
  private readonly apiKey = process.env.RIOT_API_KEY;

  constructor(private readonly httpService: HttpService) {}

  get(url: string, params?: any) {
    return this.httpService.get(url, {
      headers: { 'X-Riot-Token': this.apiKey },
      params,
    });
  }

  post(url: string, body: any, params?: any) {
    return this.httpService.post(url, body, {
      headers: { 'X-Riot-Token': this.apiKey },
      params,
    });
  }

  put(url: string, body: any, params?: any) {
    return this.httpService.put(url, body, {
      headers: { 'X-Riot-Token': this.apiKey },
      params,
    });
  }

  delete(url: string, params?: any) {
    return this.httpService.delete(url, {
      headers: { 'X-Riot-Token': this.apiKey },
      params,
    });
  }
}
