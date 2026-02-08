import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import {
  MeterTelemetryCold,
  VehicleTelemetryCold,
} from "../ingest/telemetry.entity";

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectRepository(MeterTelemetryCold)
    private meterColdRepo: Repository<MeterTelemetryCold>,
    @InjectRepository(VehicleTelemetryCold)
    private vehicleColdRepo: Repository<VehicleTelemetryCold>,
  ) {}

  async getPerformance(vehicleId: string) {
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
    // Get DC delivered and battery temp
    const vehicleRows = await this.vehicleColdRepo
      .createQueryBuilder("v")
      .where("v.vehicleId = :vehicleId", { vehicleId })
      .andWhere("v.timestamp >= :since", { since })
      .select(["v.kwhDeliveredDc", "v.batteryTemp", "v.timestamp"])
      .getMany();
    // Get AC consumed for same timestamps
    const meterRows = await this.meterColdRepo
      .createQueryBuilder("m")
      .where("m.timestamp >= :since", { since })
      .select(["m.kwhConsumedAc", "m.timestamp"])
      .getMany();
    // Aggregate
    const totalDc = vehicleRows.reduce(
      (sum, row) => sum + row.kwhDeliveredDc,
      0,
    );
    const avgTemp = vehicleRows.length
      ? vehicleRows.reduce((sum, row) => sum + row.batteryTemp, 0) /
        vehicleRows.length
      : 0;
    const totalAc = meterRows.reduce((sum, row) => sum + row.kwhConsumedAc, 0);
    const efficiency = totalAc > 0 ? totalDc / totalAc : 0;
    return {
      totalAc,
      totalDc,
      efficiency,
      avgTemp,
    };
  }
}
