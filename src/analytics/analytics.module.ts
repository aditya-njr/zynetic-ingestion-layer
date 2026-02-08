import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AnalyticsController } from "./analytics.controller";
import { AnalyticsService } from "./analytics.service";
import {
  MeterTelemetryCold,
  VehicleTelemetryCold,
} from "../ingest/telemetry.entity";

@Module({
  imports: [
    TypeOrmModule.forFeature([MeterTelemetryCold, VehicleTelemetryCold]),
  ],
  controllers: [AnalyticsController],
  providers: [AnalyticsService],
})
export class AnalyticsModule {}
