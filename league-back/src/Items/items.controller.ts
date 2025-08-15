import { Body, Controller, Get, Post, Query } from "@nestjs/common";
import { itemsService } from "./items.service";

@Controller('items')
export class itemsController {
  constructor(private readonly itemsService: itemsService) {}

  @Get()
  create() {
    return this.itemsService.getItems();
  }

}
