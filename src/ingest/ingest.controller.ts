import { Controller, Post, Body } from "@nestjs/common";
import { IngestService } from "./ingest.service";
import { MeterTelemetryDto, VehicleTelemetryDto } from "./telemetry.dto";
import { UsePipes, ValidationPipe } from "@nestjs/common";

@Controller("v1/ingest")
export class IngestController {
  constructor(private readonly ingestService: IngestService) {}

  @Post("meter")
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  async ingestMeter(@Body() data: MeterTelemetryDto) {
    return this.ingestService.ingestMeter(data);
  }

  @Post("vehicle")
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  async ingestVehicle(@Body() data: VehicleTelemetryDto) {
    return this.ingestService.ingestVehicle(data);
  }
}
