import { Entity, PrimaryGeneratedColumn, Column, Index } from "typeorm";

@Entity("meter_telemetry_hot")
@Index(["meterId"], { unique: true })
export class MeterTelemetryHot {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  meterId!: string;

  @Column("float")
  kwhConsumedAc!: number;

  @Column("float")
  voltage!: number;

  @Column("timestamp")
  timestamp!: Date;
}

@Entity("meter_telemetry_cold")
export class MeterTelemetryCold {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  meterId!: string;

  @Column("float")
  kwhConsumedAc!: number;

  @Column("float")
  voltage!: number;

  @Column("timestamp")
  timestamp!: Date;
}

@Entity("vehicle_telemetry_hot")
@Index(["vehicleId"], { unique: true })
export class VehicleTelemetryHot {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  vehicleId!: string;

  @Column("float")
  soc!: number;

  @Column("float")
  kwhDeliveredDc!: number;

  @Column("float")
  batteryTemp!: number;

  @Column("timestamp")
  timestamp!: Date;
}

@Entity("vehicle_telemetry_cold")
export class VehicleTelemetryCold {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  vehicleId!: string;

  @Column("float")
  soc!: number;

  @Column("float")
  kwhDeliveredDc!: number;

  @Column("float")
  batteryTemp!: number;

  @Column("timestamp")
  timestamp!: Date;
}
