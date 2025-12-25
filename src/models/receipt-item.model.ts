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

import { Receipt } from "./receipt.model";

@Entity({ name: "receipt_item" })
export class ReceiptItem {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ name: "description", type: "varchar", length: 255 })
  description: string;

  @Column({ name: "quantity", type: "int", default: 1 })
  quantity: number;

  @Column({ name: "unit_price", type: "decimal", precision: 12, scale: 2 })
  unitPrice: number;

  @Column({ name: "tax_rate", type: "decimal", precision: 5, scale: 4 })
  taxRate: number;

  @Column({ name: "tax_amount", type: "decimal", precision: 12, scale: 2 })
  taxAmount: number;

  @CreateDateColumn({ name: "created_at", default: () => "CURRENT_TIMESTAMP" })
  createdAt: Date;

  @UpdateDateColumn({
    name: "updated_at",
    default: () => "CURRENT_TIMESTAMP",
  })
  updatedAt: Date;

  @DeleteDateColumn({ name: "deleted_at" })
  deletedAt?: Date;

  @Column({ name: "receipt_id", type: "uuid" })
  receiptId: string;

  @Column({ name: "invoice_id", type: "uuid" })
  invoiceId: string;

  @ManyToOne(() => Receipt, (receipt) => receipt.items, { onDelete: "CASCADE" })
  @JoinColumn({ name: "receipt_id" })
  receipt: Receipt;
}

