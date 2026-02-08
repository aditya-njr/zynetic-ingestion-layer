import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { IngestController } from "./ingest.controller";
import { IngestService } from "./ingest.service";
import {
  MeterTelemetryHot,
  MeterTelemetryCold,
  VehicleTelemetryHot,
  VehicleTelemetryCold,
} from "./telemetry.entity";

@Module({
  imports: [
    TypeOrmModule.forFeature([
      MeterTelemetryHot,
      MeterTelemetryCold,
      VehicleTelemetryHot,
      VehicleTelemetryCold,
    ]),
  ],
  controllers: [IngestController],
  providers: [IngestService],
})
export class IngestModule {}
