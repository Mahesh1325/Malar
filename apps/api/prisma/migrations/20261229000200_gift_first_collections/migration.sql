ALTER TYPE "Collection" ADD VALUE IF NOT EXISTS 'bouquets';
ALTER TYPE "Collection" ADD VALUE IF NOT EXISTS 'garlands';
UPDATE "Product" SET "active" = false WHERE "collection" = 'flowers';
