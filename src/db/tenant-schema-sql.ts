// AUTO-GENERADO por bundle-tenant-sql.ts - NO editar a mano.
// Fuente: drizzle/tenant/*.sql (generado desde el ORM).
export const TENANT_SCHEMA_SQL = `
CREATE TABLE "document_types" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL
);

CREATE INDEX "document_types_index" ON "document_types" ("id");
CREATE UNIQUE INDEX "document_types_name_unique" ON "document_types" ("name");
CREATE TABLE "roles" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL
);

CREATE INDEX "roles_index" ON "roles" ("id");
CREATE UNIQUE INDEX "roles_name_unique" ON "roles" ("name");
CREATE TABLE "users" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"phone" text NOT NULL,
	"thread" text,
	"balance" numeric DEFAULT '0' NOT NULL,
	"telegram" text,
	"email" text NOT NULL,
	"password" text NOT NULL,
	"role_id" text NOT NULL,
	"document" text NOT NULL,
	"document_type_id" text NOT NULL,
	"created" text NOT NULL,
	"temp" text DEFAULT '{"status":"unstarted","tgStatus":"unstarted","last_message":0}' NOT NULL,
	FOREIGN KEY ("role_id") REFERENCES "roles"("id") ON UPDATE no action ON DELETE no action,
	FOREIGN KEY ("document_type_id") REFERENCES "document_types"("id") ON UPDATE no action ON DELETE no action
);

CREATE INDEX "users_index" ON "users" ("id");
CREATE UNIQUE INDEX "users_phone_unique" ON "users" ("phone");
CREATE UNIQUE INDEX "users_email_unique" ON "users" ("email");
CREATE TABLE "qualities" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL
);

CREATE INDEX "qualities_index" ON "qualities" ("id");
CREATE TABLE "udms" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"height" numeric DEFAULT '1' NOT NULL,
	"width" numeric DEFAULT '1' NOT NULL,
	"length" numeric DEFAULT '1' NOT NULL,
	"weight" numeric DEFAULT '1' NOT NULL
);

CREATE INDEX "udms_index" ON "udms" ("id");
CREATE TABLE "cities" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"country_id" text NOT NULL,
	FOREIGN KEY ("country_id") REFERENCES "countries"("id") ON UPDATE no action ON DELETE no action
);

CREATE INDEX "cities_index" ON "cities" ("id");
CREATE TABLE "countries" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL
);

CREATE INDEX "countries_index" ON "countries" ("id");
CREATE UNIQUE INDEX "countries_name_unique" ON "countries" ("name");
CREATE TABLE "squares" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"city_id" text NOT NULL,
	FOREIGN KEY ("city_id") REFERENCES "cities"("id") ON UPDATE no action ON DELETE no action
);

CREATE INDEX "squares_index" ON "squares" ("id");
CREATE UNIQUE INDEX "squares_name_unique" ON "squares" ("name");
CREATE TABLE "stands" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"code" text NOT NULL,
	"seller_id" text NOT NULL,
	"warehouse_id" text NOT NULL,
	FOREIGN KEY ("seller_id") REFERENCES "users"("id") ON UPDATE no action ON DELETE no action,
	FOREIGN KEY ("warehouse_id") REFERENCES "warehouses"("id") ON UPDATE no action ON DELETE no action
);

CREATE INDEX "stands_index" ON "stands" ("id");
CREATE UNIQUE INDEX "stands_code_unique" ON "stands" ("code");
CREATE TABLE "warehouses" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"code" text NOT NULL,
	"square_id" text NOT NULL,
	FOREIGN KEY ("square_id") REFERENCES "squares"("id") ON UPDATE no action ON DELETE no action
);

CREATE INDEX "warehouses_index" ON "warehouses" ("id");
CREATE UNIQUE INDEX "warehouses_code_unique" ON "warehouses" ("code");
CREATE TABLE "posts" (
	"id" text PRIMARY KEY NOT NULL,
	"price" numeric NOT NULL,
	"extra" numeric DEFAULT '0',
	"min" integer DEFAULT 1 NOT NULL,
	"description" text,
	"seller_id" text NOT NULL,
	"udm_id" text NOT NULL,
	"quality_id" text NOT NULL,
	"product_id" text NOT NULL,
	"stand_id" text NOT NULL,
	"wholesale" integer DEFAULT 0 NOT NULL,
	"published" integer DEFAULT 0 NOT NULL,
	"updated" integer DEFAULT 0 NOT NULL,
	"offer" integer DEFAULT 0 NOT NULL,
	"created" text NOT NULL,
	FOREIGN KEY ("seller_id") REFERENCES "users"("id") ON UPDATE no action ON DELETE no action,
	FOREIGN KEY ("udm_id") REFERENCES "udms"("id") ON UPDATE no action ON DELETE no action,
	FOREIGN KEY ("quality_id") REFERENCES "qualities"("id") ON UPDATE no action ON DELETE no action,
	FOREIGN KEY ("product_id") REFERENCES "products"("id") ON UPDATE no action ON DELETE no action,
	FOREIGN KEY ("stand_id") REFERENCES "stands"("id") ON UPDATE no action ON DELETE no action
);

CREATE INDEX "posts_index" ON "posts" ("id");
CREATE TABLE "categories" (
	"id" text PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"name" text NOT NULL,
	"img" text NOT NULL
);

CREATE UNIQUE INDEX "categories_slug_unique" ON "categories" ("slug");
CREATE INDEX "categories_index" ON "categories" ("id");
CREATE TABLE "products" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"photo" text NOT NULL,
	"code" text NOT NULL,
	"code_meta" text,
	"meta_product_id" text,
	"category_id" text NOT NULL,
	FOREIGN KEY ("category_id") REFERENCES "categories"("id") ON UPDATE no action ON DELETE no action
);

CREATE INDEX "products_index" ON "products" ("id");
CREATE UNIQUE INDEX "code_product_unique" ON "products" ("code");
CREATE TABLE "order_items" (
	"id" text PRIMARY KEY NOT NULL,
	"order_id" text NOT NULL,
	"post_id" text NOT NULL,
	"quantity" text NOT NULL,
	"price" text NOT NULL,
	FOREIGN KEY ("order_id") REFERENCES "orders"("id") ON UPDATE no action ON DELETE no action,
	FOREIGN KEY ("post_id") REFERENCES "posts"("id") ON UPDATE no action ON DELETE no action
);

CREATE INDEX "order_item_index" ON "order_items" ("id");
CREATE TABLE "orders" (
	"id" text PRIMARY KEY NOT NULL,
	"buyer_id" text NOT NULL,
	"delivery" text NOT NULL,
	"payment" text NOT NULL,
	"paid" numeric NOT NULL,
	"status" text NOT NULL,
	"extra" text DEFAULT '{}' NOT NULL,
	"created" text NOT NULL,
	"driver_id" text,
	"order_number" text,
	FOREIGN KEY ("buyer_id") REFERENCES "users"("id") ON UPDATE no action ON DELETE no action,
	FOREIGN KEY ("driver_id") REFERENCES "users"("id") ON UPDATE no action ON DELETE no action
);

CREATE INDEX "orders_index" ON "orders" ("id");
CREATE TABLE "vehicles" (
	"id" text PRIMARY KEY NOT NULL,
	"driver_id" text NOT NULL,
	"type" text NOT NULL,
	"max_weight" numeric NOT NULL,
	"status" text DEFAULT 'sleeping' NOT NULL,
	FOREIGN KEY ("driver_id") REFERENCES "users"("id") ON UPDATE no action ON DELETE no action
);

CREATE TABLE "shorts" (
	"id" text PRIMARY KEY NOT NULL,
	"url" text NOT NULL
);

CREATE INDEX "shorts_index" ON "shorts" ("id");
CREATE UNIQUE INDEX "shorts_url_unique" ON "shorts" ("url");
CREATE TABLE "places_banned" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL
);

CREATE INDEX "places_banned_index" ON "places_banned" ("id");
CREATE TABLE "messages" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"role" text NOT NULL,
	"content" text NOT NULL,
	"created_at" integer NOT NULL,
	FOREIGN KEY ("user_id") REFERENCES "users"("id") ON UPDATE no action ON DELETE no action
);

CREATE INDEX "messages_user_id_index" ON "messages" ("user_id");
CREATE TABLE "templates" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"description" text NOT NULL,
	"query" text,
	"params" text,
	"active" integer DEFAULT 1 NOT NULL,
	"created_at" integer NOT NULL
);

CREATE INDEX "templates_id_index" ON "templates" ("id");
CREATE TABLE "settings" (
	"key" text PRIMARY KEY NOT NULL,
	"value" text NOT NULL
);

CREATE TABLE "flows" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"active" integer DEFAULT 1 NOT NULL,
	"created_at" text NOT NULL
);

CREATE TABLE "node_options" (
	"id" text PRIMARY KEY NOT NULL,
	"node_id" text NOT NULL,
	"label" text NOT NULL,
	"next_node_id" text,
	"position" integer DEFAULT 0 NOT NULL,
	FOREIGN KEY ("node_id") REFERENCES "nodes"("id") ON UPDATE no action ON DELETE no action
);

CREATE TABLE "nodes" (
	"id" text PRIMARY KEY NOT NULL,
	"flow_id" text NOT NULL,
	"type" text NOT NULL,
	"message" text NOT NULL,
	"position" integer DEFAULT 0 NOT NULL,
	"created_at" text NOT NULL,
	FOREIGN KEY ("flow_id") REFERENCES "flows"("id") ON UPDATE no action ON DELETE no action
);

CREATE TABLE "categories_tenant" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"meta_set_id" text DEFAULT '',
	"created_at" integer NOT NULL
);

CREATE UNIQUE INDEX "categories_tenant_name_unique" ON "categories_tenant" ("name");
CREATE TABLE "tenant_products" (
	"id" text PRIMARY KEY NOT NULL,
	"meta_product_id" text NOT NULL,
	"sku" text,
	"name" text NOT NULL,
	"category" text NOT NULL,
	"price" numeric NOT NULL,
	"description" text,
	"image_url" text,
	"whatsapp_url" text NOT NULL,
	"available" integer DEFAULT 1 NOT NULL,
	"media_1_url" text,
	"media_1_type" text,
	"media_text" text,
	"media_2_url" text,
	"media_2_type" text,
	"media_2_text" text,
	"media_3_url" text,
	"media_3_type" text,
	"media_3_text" text,
	"media_4_url" text,
	"media_4_type" text,
	"media_4_text" text,
	"media_5_url" text,
	"media_5_type" text,
	"media_5_text" text,
	"media_6_url" text,
	"media_6_type" text,
	"media_6_text" text,
	"created_at" integer NOT NULL
);

CREATE UNIQUE INDEX "tenant_products_meta_product_id_unique" ON "tenant_products" ("meta_product_id");
CREATE UNIQUE INDEX "tenant_products_sku_unique" ON "tenant_products" ("sku");
CREATE INDEX "tenant_products_category" ON "tenant_products" ("category");
CREATE INDEX "tenant_products_name" ON "tenant_products" ("name");
CREATE TABLE "upsell_flows" (
	"id" text PRIMARY KEY NOT NULL,
	"category_name" text NOT NULL,
	"message" text NOT NULL,
	"position" integer DEFAULT 0 NOT NULL,
	"active" integer DEFAULT 1 NOT NULL,
	"created_at" integer NOT NULL
);
`;
