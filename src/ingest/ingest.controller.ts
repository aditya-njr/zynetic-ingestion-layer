import { Controller, Post, Body } from "@nestjs/common";
import { IngestService } from "./ingest.service";

@Controller("v1/ingest")
export class IngestController {
  constructor(private readonly ingestService: IngestService) {}

  @Post("meter")
  async ingestMeter(@Body() data: any) {
    return this.ingestService.ingestMeter(data);
  }

  @Post("vehicle")
  async ingestVehicle(@Body() data: any) {
    return this.ingestService.ingestVehicle(data);
  }
}
