-- AlterTable
ALTER TABLE "Order" ADD COLUMN     "isSynced" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "offlineOrderId" TEXT;
