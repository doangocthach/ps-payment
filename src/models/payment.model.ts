import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";

import { Invoice } from "./invoice.model";
import { PaymentStatus } from "@/types/payment.type";
import { PaymentMethod } from "@/types/payment.type";

@Entity({ name: "payment" })
export class Payment {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ name: "payment_method", type: "enum", enum: PaymentMethod })
  paymentMethod: PaymentMethod;

  @Column({ name: "amount", type: "decimal", precision: 12, scale: 2 })
  amount: number;

  @Column({ name: "reference_number", type: "varchar", length: 100 })
  referenceNumber: string;

  @Column({
    name: "status",
    type: "enum",
    enum: PaymentStatus,
    default: PaymentStatus.PROCESSING,
  })
  status: PaymentStatus;

  @CreateDateColumn({
    name: "payment_date",
    default: () => "CURRENT_TIMESTAMP",
  })
  paymentDate: Date;

  @UpdateDateColumn({
    name: "updated_at",
    default: () => "CURRENT_TIMESTAMP",
  })
  updatedAt: Date;

  @DeleteDateColumn({ name: "deleted_at" })
  deletedAt?: Date;

  @Column({ name: "invoice_id", type: "uuid" })
  invoiceId: string;

  @ManyToOne(() => Invoice)
  @JoinColumn({ name: "invoice_id" })
  invoice: string;
}

