// ============================================================
// ESQUEMA DE LA BASE DE UN TENANT (fuente única para drizzle-kit)
// ============================================================
// Reexporta SOLO las tablas que viven en la base propia de cada
// tenant. NO incluye las del SaaS (plans, tenants, whatsapp_numbers,
// billing, onboarding) porque esas viven en corapp-saas, otra base.
// drizzle-kit genera el SQL del tenant a partir de este archivo.
// ============================================================

export * from "@/db/users";          // document_types, roles, users
export * from "@/db/udms";           // udms, qualities
export * from "@/db/stands";         // countries, cities, squares, warehouses, stands
export * from "@/db/posts";          // posts
export * from "@/db/products";       // categories, products
export * from "@/db/orders";         // orders (con order_number), order_items
export * from "@/db/vehicles";       // vehicles
export * from "@/db/shorts";         // shorts
export * from "@/db/places-banned";  // places_banned
export * from "@/db/messages";       // messages
export * from "@/db/templates";      // templates
export * from "@/db/settings";       // settings
export * from "@/db/flows";          // flows, nodes, node_options
export * from "@/db/tenant-vendelo"; // categories_tenant, tenant_products, upsell_flows