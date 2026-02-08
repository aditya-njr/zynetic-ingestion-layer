import { Test, TestingModule } from "@nestjs/testing";
import { IngestService } from "./ingest.service";
import { getRepositoryToken } from "@nestjs/typeorm";
import {
  MeterTelemetryHot,
  MeterTelemetryCold,
  VehicleTelemetryHot,
  VehicleTelemetryCold,
} from "./telemetry.entity";

describe("IngestService", () => {
  let service: IngestService;
  let meterHotRepo: any;
  let meterColdRepo: any;
  let vehicleHotRepo: any;
  let vehicleColdRepo: any;

  beforeEach(async () => {
    meterHotRepo = { upsert: jest.fn(), insert: jest.fn() };
    meterColdRepo = { insert: jest.fn() };
    vehicleHotRepo = { upsert: jest.fn(), insert: jest.fn() };
    vehicleColdRepo = { insert: jest.fn() };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        IngestService,
        {
          provide: getRepositoryToken(MeterTelemetryHot),
          useValue: meterHotRepo,
        },
        {
          provide: getRepositoryToken(MeterTelemetryCold),
          useValue: meterColdRepo,
        },
        {
          provide: getRepositoryToken(VehicleTelemetryHot),
          useValue: vehicleHotRepo,
        },
        {
          provide: getRepositoryToken(VehicleTelemetryCold),
          useValue: vehicleColdRepo,
        },
      ],
    }).compile();
    service = module.get<IngestService>(IngestService);
  });

  it("should ingest valid meter telemetry", async () => {
    const data = {
      meterId: "meter1",
      kwhConsumedAc: 100,
      voltage: 220,
      timestamp: new Date().toISOString(),
    };
    await service.ingestMeter(data);
    expect(meterHotRepo.upsert).toHaveBeenCalledWith(
      expect.objectContaining({ meterId: "meter1" }),
      ["meterId"],
    );
    expect(meterColdRepo.insert).toHaveBeenCalledWith(
      expect.objectContaining({ meterId: "meter1" }),
    );
  });

  it("should throw on invalid meter telemetry", async () => {
    await expect(service.ingestMeter({})).rejects.toThrow(
      "Invalid meter telemetry",
    );
  });

  it("should ingest valid vehicle telemetry", async () => {
    const data = {
      vehicleId: "vehicle1",
      soc: 80,
      kwhDeliveredDc: 90,
      batteryTemp: 35,
      timestamp: new Date().toISOString(),
    };
    await service.ingestVehicle(data);
    expect(vehicleHotRepo.upsert).toHaveBeenCalledWith(
      expect.objectContaining({ vehicleId: "vehicle1" }),
      ["vehicleId"],
    );
    expect(vehicleColdRepo.insert).toHaveBeenCalledWith(
      expect.objectContaining({ vehicleId: "vehicle1" }),
    );
  });

  it("should throw on invalid vehicle telemetry", async () => {
    await expect(service.ingestVehicle({})).rejects.toThrow(
      "Invalid vehicle telemetry",
    );
  });

  it("should handle edge case: zero values", async () => {
    const data = {
      meterId: "meter2",
      kwhConsumedAc: 0,
      voltage: 0,
      timestamp: new Date().toISOString(),
    };
    await service.ingestMeter(data);
    expect(meterHotRepo.upsert).toHaveBeenCalledWith(
      expect.objectContaining({ kwhConsumedAc: 0, voltage: 0 }),
      ["meterId"],
    );
    expect(meterColdRepo.insert).toHaveBeenCalledWith(
      expect.objectContaining({ kwhConsumedAc: 0, voltage: 0 }),
    );
  });

  it("should handle edge case: negative values", async () => {
    const data = {
      vehicleId: "vehicle2",
      soc: -10,
      kwhDeliveredDc: -5,
      batteryTemp: -20,
      timestamp: new Date().toISOString(),
    };
    await service.ingestVehicle(data);
    expect(vehicleHotRepo.upsert).toHaveBeenCalledWith(
      expect.objectContaining({
        soc: -10,
        kwhDeliveredDc: -5,
        batteryTemp: -20,
      }),
      ["vehicleId"],
    );
    expect(vehicleColdRepo.insert).toHaveBeenCalledWith(
      expect.objectContaining({
        soc: -10,
        kwhDeliveredDc: -5,
        batteryTemp: -20,
      }),
    );
  });

  it("should handle multiple ingestions for same meterId (upsert)", async () => {
    const data1 = {
      meterId: "meter3",
      kwhConsumedAc: 50,
      voltage: 210,
      timestamp: new Date().toISOString(),
    };
    const data2 = {
      meterId: "meter3",
      kwhConsumedAc: 60,
      voltage: 215,
      timestamp: new Date().toISOString(),
    };
    await service.ingestMeter(data1);
    await service.ingestMeter(data2);
    expect(meterHotRepo.upsert).toHaveBeenCalledTimes(2);
    expect(meterColdRepo.insert).toHaveBeenCalledTimes(2);
  });
});
