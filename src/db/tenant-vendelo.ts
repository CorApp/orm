import { index, integer, numeric, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { v4 } from "uuid";

// ============================================================
// TABLAS PROPIAS DEL TENANT DE VENDELO
// ============================================================
// Estas 3 tablas viven en la base de cada tenant, pero hasta
// ahora solo existían como SQL a mano en tenant-db-init.ts y
// migrate-all-tenants.ts (por eso se desincronizaban).
// Se definen aquí para que el ORM sea la única fuente de verdad
// del esquema del tenant. Calcan 1:1 el SQL actual — es aditivo.
// ============================================================

// Catálogo de categorías del tenant (categories_tenant)
export const categories_tenant = sqliteTable("categories_tenant", {
  id: text().primaryKey().$default(v4),
  name: text().notNull().unique(),
  meta_set_id: text().default(""),
  created_at: integer().notNull().$default(() => Math.floor(Date.now() / 1000)),
});

// Productos del tenant (tenant_products), con sus 6 slots de media
export const tenant_products = sqliteTable(
  "tenant_products",
  {
    id: text().primaryKey().$default(v4),
    meta_product_id: text().notNull().unique(),
    sku: text().unique(),
    name: text().notNull(),
    category: text().notNull(),
    price: numeric().notNull(),
    description: text(),
    image_url: text(),
    whatsapp_url: text().notNull(),
    available: integer().notNull().default(1),
    media_1_url: text(),
    media_1_type: text(),
    media_text: text(),
    media_2_url: text(),
    media_2_type: text(),
    media_2_text: text(),
    media_3_url: text(),
    media_3_type: text(),
    media_3_text: text(),
    media_4_url: text(),
    media_4_type: text(),
    media_4_text: text(),
    media_5_url: text(),
    media_5_type: text(),
    media_5_text: text(),
    media_6_url: text(),
    media_6_type: text(),
    media_6_text: text(),
    created_at: integer().notNull().$default(() => Math.floor(Date.now() / 1000)),
  },
  (t) => [
    index("tenant_products_category").on(t.category),
    index("tenant_products_name").on(t.name),
  ],
);

// Flujo de upsell post-pedido (upsell_flows)
export const upsell_flows = sqliteTable("upsell_flows", {
  id: text().primaryKey().$default(v4),
  category_name: text().notNull(),
  message: text().notNull(),
  position: integer().notNull().default(0),
  active: integer().notNull().default(1),
  created_at: integer().notNull().$default(() => Math.floor(Date.now() / 1000)),
});