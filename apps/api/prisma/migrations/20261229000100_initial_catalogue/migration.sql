CREATE TYPE "Collection" AS ENUM ('gifts', 'flowers');

CREATE TABLE "Product" (
    "id" TEXT NOT NULL,
    "collection" "Collection" NOT NULL,
    "category" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "nameTa" TEXT NOT NULL,
    "descriptionEn" TEXT NOT NULL,
    "descriptionTa" TEXT NOT NULL,
    "unitEn" TEXT NOT NULL,
    "unitTa" TEXT NOT NULL,
    "pricePaise" INTEGER,
    "images" TEXT[] NOT NULL,
    "sample" BOOLEAN NOT NULL DEFAULT false,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "displayOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "Product_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "Product_pricePaise_nonnegative" CHECK ("pricePaise" >= 0)
);
CREATE INDEX "Product_collection_category_active_idx" ON "Product"("collection", "category", "active");
