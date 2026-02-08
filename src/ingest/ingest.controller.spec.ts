import { Test, TestingModule } from "@nestjs/testing";
import { IngestController } from "./ingest.controller";
import { IngestService } from "./ingest.service";

describe("IngestController", () => {
  let controller: IngestController;
  let service: IngestService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [IngestController],
      providers: [
        {
          provide: IngestService,
          useValue: {
            ingestMeter: jest.fn().mockResolvedValue({ status: "ok" }),
            ingestVehicle: jest.fn().mockResolvedValue({ status: "ok" }),
          },
        },
      ],
    }).compile();
    controller = module.get<IngestController>(IngestController);
    service = module.get<IngestService>(IngestService);
  });

  it("should call ingestMeter on service", async () => {
    const data = {
      meterId: "m1",
      kwhConsumedAc: 1,
      voltage: 220,
      timestamp: new Date().toISOString(),
    };
    await controller.ingestMeter(data);
    expect(service.ingestMeter).toHaveBeenCalledWith(data);
  });

  it("should call ingestVehicle on service", async () => {
    const data = {
      vehicleId: "v1",
      soc: 50,
      kwhDeliveredDc: 10,
      batteryTemp: 30,
      timestamp: new Date().toISOString(),
    };
    await controller.ingestVehicle(data);
    expect(service.ingestVehicle).toHaveBeenCalledWith(data);
  });
});
