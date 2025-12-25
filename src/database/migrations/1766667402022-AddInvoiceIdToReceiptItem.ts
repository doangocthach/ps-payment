import { MigrationInterface, QueryRunner } from "typeorm";

export class AddInvoiceIdToReceiptItem1766667402022 implements MigrationInterface {
    name = 'AddInvoiceIdToReceiptItem1766667402022'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "receipt_item" ADD "invoice_id" uuid NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "receipt_item" DROP COLUMN "invoice_id"`);
    }

}
