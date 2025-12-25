import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";

import { InvoiceItem } from "./invoice-item.model";
import { InvoiceStatus } from "@/types/invoice.type";

@Entity({ name: "invoice" })
export class Invoice {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ name: "invoice_number", type: "varchar", length: 50 })
  invoiceNumber: string;

  @Column({ name: "total_amount", type: "decimal", precision: 12, scale: 2 })
  totalAmount: number;

  @Column({ name: "total_tax", type: "decimal", precision: 12, scale: 2 })
  totalTax: number;

  @Column({
    name: "outstanding_amount",
    type: "decimal",
    precision: 12,
    scale: 2,
  })
  outstandingAmount: number;

  @Column({
    type: "enum",
    enum: InvoiceStatus,
    default: InvoiceStatus.OPEN,
  })
  status: InvoiceStatus;

  @OneToMany(() => InvoiceItem, (invoiceItem) => invoiceItem.invoice, {
    cascade: true,
    eager: true,
  })
  items: InvoiceItem[];

  @CreateDateColumn({
    name: "invoice_date",
    default: () => "CURRENT_TIMESTAMP",
  })
  invoiceDate: Date;

  @UpdateDateColumn({
    name: "updated_at",
    default: () => "CURRENT_TIMESTAMP",
  })
  updatedAt: Date;

  @DeleteDateColumn({ name: "deleted_at" })
  deletedAt?: Date;
}

