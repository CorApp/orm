import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { relations } from "drizzle-orm";
import { v4 } from "uuid";

export const flows = sqliteTable("flows", {
  id: text().primaryKey().$default(v4),
  name: text().notNull(),
  active: integer().notNull().default(1),
  created_at: text().notNull().$default(() => new Date().toISOString()),
});

export const nodes = sqliteTable("nodes", {
  id: text().primaryKey().$default(v4),
  flow_id: text().notNull().references(() => flows.id),
  type: text().notNull(), // 'list' | 'text' | 'open' | 'human'
  message: text().notNull(),
  position: integer().notNull().default(0),
  created_at: text().notNull().$default(() => new Date().toISOString()),
});

export const node_options = sqliteTable("node_options", {
  id: text().primaryKey().$default(v4),
  node_id: text().notNull().references(() => nodes.id),
  label: text().notNull(),
  next_node_id: text(),
  position: integer().notNull().default(0),
});

export const flowsRelations = relations(flows, ({ many }) => ({
  nodes: many(nodes),
}));

export const nodesRelations = relations(nodes, ({ one, many }) => ({
  flow: one(flows, { fields: [nodes.flow_id], references: [flows.id] }),
  options: many(node_options),
}));

export const nodeOptionsRelations = relations(node_options, ({ one }) => ({
  node: one(nodes, { fields: [node_options.node_id], references: [nodes.id] }),
  next_node: one(nodes, { fields: [node_options.next_node_id], references: [nodes.id] }),
}));