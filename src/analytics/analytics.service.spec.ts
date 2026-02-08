import { Test, TestingModule } from "@nestjs/testing";
import { AnalyticsService } from "./analytics.service";
import { getRepositoryToken } from "@nestjs/typeorm";
import {
  MeterTelemetryCold,
  VehicleTelemetryCold,
} from "../ingest/telemetry.entity";

describe("AnalyticsService", () => {
  let service: AnalyticsService;
  let meterRepo: any;
  let vehicleRepo: any;

  beforeEach(async () => {
    meterRepo = {
      createQueryBuilder: jest.fn(() => ({
        where: jest.fn().mockReturnThis(),
        andWhere: jest.fn().mockReturnThis(),
        select: jest.fn().mockReturnThis(),
        getMany: jest
          .fn()
          .mockResolvedValue([{ kwhConsumedAc: 100, timestamp: new Date() }]),
      })),
    };
    vehicleRepo = {
      createQueryBuilder: jest.fn(() => ({
        where: jest.fn().mockReturnThis(),
        andWhere: jest.fn().mockReturnThis(),
        select: jest.fn().mockReturnThis(),
        getMany: jest
          .fn()
          .mockResolvedValue([
            { kwhDeliveredDc: 90, batteryTemp: 30, timestamp: new Date() },
          ]),
      })),
    };
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AnalyticsService,
        {
          provide: getRepositoryToken(MeterTelemetryCold),
          useValue: meterRepo,
        },
        {
          provide: getRepositoryToken(VehicleTelemetryCold),
          useValue: vehicleRepo,
        },
      ],
    }).compile();
    service = module.get<AnalyticsService>(AnalyticsService);
  });

  it("should return analytics summary", async () => {
    const result = await service.getPerformance("v1");
    expect(result).toHaveProperty("totalAc");
    expect(result).toHaveProperty("totalDc");
    expect(result).toHaveProperty("efficiency");
    expect(result).toHaveProperty("avgTemp");
  });
});
