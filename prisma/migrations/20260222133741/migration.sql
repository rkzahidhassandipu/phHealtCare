/*
  Warnings:

  - You are about to drop the column `profilePhone` on the `doctor` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "doctor" DROP COLUMN "profilePhone",
ADD COLUMN     "profilePhoto" TEXT;
