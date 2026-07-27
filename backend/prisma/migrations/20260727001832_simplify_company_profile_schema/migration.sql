/*
  Warnings:

  - You are about to drop the `testimoni` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `updated_at` to the `galeri` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updated_at` to the `produk` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updated_at` to the `programs` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updated_at` to the `users` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `galeri` ADD COLUMN `updated_at` DATETIME(3) NOT NULL;

-- AlterTable
ALTER TABLE `produk` ADD COLUMN `updated_at` DATETIME(3) NOT NULL;

-- AlterTable
ALTER TABLE `programs` ADD COLUMN `updated_at` DATETIME(3) NOT NULL;

-- AlterTable
ALTER TABLE `users` ADD COLUMN `updated_at` DATETIME(3) NOT NULL;

-- DropTable
DROP TABLE `testimoni`;
