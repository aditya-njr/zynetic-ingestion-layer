import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import {
  MeterTelemetryHot,
  MeterTelemetryCold,
  VehicleTelemetryHot,
  VehicleTelemetryCold,
} from "./telemetry.entity";

@Injectable()
export class IngestService {
  constructor(
    @InjectRepository(MeterTelemetryHot)
    private meterHotRepo: Repository<MeterTelemetryHot>,
    @InjectRepository(MeterTelemetryCold)
    private meterColdRepo: Repository<MeterTelemetryCold>,
    @InjectRepository(VehicleTelemetryHot)
    private vehicleHotRepo: Repository<VehicleTelemetryHot>,
    @InjectRepository(VehicleTelemetryCold)
    private vehicleColdRepo: Repository<VehicleTelemetryCold>,
  ) {}

  async ingestMeter(data: any) {
    // Validate
    if (
      !data.meterId ||
      typeof data.kwhConsumedAc !== "number" ||
      typeof data.voltage !== "number" ||
      !data.timestamp
    ) {
      throw new Error("Invalid meter telemetry");
    }
    // Upsert hot
    await this.meterHotRepo.upsert(
      {
        meterId: data.meterId,
        kwhConsumedAc: data.kwhConsumedAc,
        voltage: data.voltage,
        timestamp: new Date(data.timestamp),
      },
      ["meterId"],
    );
    // Insert cold
    await this.meterColdRepo.insert({
      meterId: data.meterId,
      kwhConsumedAc: data.kwhConsumedAc,
      voltage: data.voltage,
      timestamp: new Date(data.timestamp),
    });
    return { status: "ok" };
  }

  async ingestVehicle(data: any) {
    // Validate
    if (
      !data.vehicleId ||
      typeof data.soc !== "number" ||
      typeof data.kwhDeliveredDc !== "number" ||
      typeof data.batteryTemp !== "number" ||
      !data.timestamp
    ) {
      throw new Error("Invalid vehicle telemetry");
    }
    // Upsert hot
    await this.vehicleHotRepo.upsert(
      {
        vehicleId: data.vehicleId,
        soc: data.soc,
        kwhDeliveredDc: data.kwhDeliveredDc,
        batteryTemp: data.batteryTemp,
        timestamp: new Date(data.timestamp),
      },
      ["vehicleId"],
    );
    // Insert cold
    await this.vehicleColdRepo.insert({
      vehicleId: data.vehicleId,
      soc: data.soc,
      kwhDeliveredDc: data.kwhDeliveredDc,
      batteryTemp: data.batteryTemp,
      timestamp: new Date(data.timestamp),
    });
    return { status: "ok" };
  }
}
