import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";

import { Payment } from "./payment.model";
import { ReceiptItem } from "./receipt-item.model";

@Entity({ name: "receipt" })
export class Receipt {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ name: "receipt_number", type: "varchar", length: 100 })
  receiptNumber: string;

  @Column({ name: "total_paid", type: "decimal", precision: 12, scale: 2 })
  totalPaid: number;

  @Column({
    name: "remaining_balance",
    type: "decimal",
    precision: 12,
    scale: 2,
  })
  remainingBalance: number;

  @CreateDateColumn({
    name: "receipt_date",
    default: () => "CURRENT_TIMESTAMP",
  })
  receiptDate: Date;

  @UpdateDateColumn({
    name: "updated_at",
    default: () => "CURRENT_TIMESTAMP",
  })
  updatedAt: Date;

  @DeleteDateColumn({ name: "deleted_at" })
  deletedAt?: Date;

  @Column({ name: "payment_id", type: "uuid" })
  paymentId: string;

  @OneToOne(() => Payment)
  @JoinColumn({ name: "payment_id" })
  payment: Payment;

  @OneToMany(() => ReceiptItem, (receiptItem) => receiptItem.receipt, {
    cascade: true,
    eager: true,
  })
  items: ReceiptItem[];
}

