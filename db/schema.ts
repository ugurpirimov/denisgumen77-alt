import { integer, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

const id = (name: string) => text(name).primaryKey();
const createdAt = (name = "created_at") => integer(name, { mode: "timestamp_ms" }).notNull();

export const users = sqliteTable("users", {
  id: id("id"),
  identity: text("identity").notNull().unique(),
  email: text("email").notNull(),
  role: text("role", { enum: ["client", "artist", "studio", "admin", "owner"] }).notNull().default("client"),
  status: text("status", { enum: ["active", "suspended", "pending"] }).notNull().default("active"),
  createdAt: createdAt(),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull(),
});

export const profiles = sqliteTable("profiles", {
  id: id("id"),
  userId: text("user_id").notNull().unique().references(() => users.id, { onDelete: "cascade" }),
  displayName: text("display_name").notNull(),
  bio: text("bio").notNull().default(""),
  city: text("city").notNull().default(""),
  avatarKey: text("avatar_key"),
  theme: text("theme", { enum: ["dark", "light"] }).notNull().default("dark"),
  createdAt: createdAt(),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull(),
});

export const studios = sqliteTable("studios", {
  id: id("id"),
  ownerId: text("owner_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description").notNull().default(""),
  city: text("city").notNull().default(""),
  address: text("address").notNull().default(""),
  status: text("status", { enum: ["draft", "published", "moderation", "suspended"] }).notNull().default("draft"),
  createdAt: createdAt(),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull(),
});

export const studioImages = sqliteTable("studio_images", {
  id: id("id"),
  studioId: text("studio_id").notNull().references(() => studios.id, { onDelete: "cascade" }),
  objectKey: text("object_key").notNull(),
  alt: text("alt").notNull().default(""),
  position: integer("position").notNull().default(0),
  createdAt: createdAt(),
});

export const products = sqliteTable("products", {
  id: id("id"),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  category: text("category").notNull(),
  description: text("description").notNull().default(""),
  priceCents: integer("price_cents").notNull(),
  currency: text("currency").notNull().default("EUR"),
  stock: integer("stock").notNull().default(0),
  status: text("status", { enum: ["draft", "active", "archived"] }).notNull().default("draft"),
  createdAt: createdAt(),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull(),
});

export const bookings = sqliteTable("bookings", {
  id: id("id"),
  studioId: text("studio_id").notNull().references(() => studios.id, { onDelete: "cascade" }),
  clientId: text("client_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  artistId: text("artist_id").references(() => users.id, { onDelete: "set null" }),
  startsAt: integer("starts_at", { mode: "timestamp_ms" }).notNull(),
  status: text("status", { enum: ["requested", "confirmed", "cancelled", "completed"] }).notNull().default("requested"),
  note: text("note").notNull().default(""),
  createdAt: createdAt(),
});

export const orders = sqliteTable("orders", {
  id: id("id"),
  customerId: text("customer_id").notNull().references(() => users.id, { onDelete: "restrict" }),
  status: text("status", { enum: ["draft", "awaiting_payment", "paid", "fulfilled", "cancelled"] }).notNull().default("draft"),
  totalCents: integer("total_cents").notNull().default(0),
  currency: text("currency").notNull().default("EUR"),
  createdAt: createdAt(),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull(),
});

export const posts = sqliteTable("posts", {
  id: id("id"),
  authorId: text("author_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  body: text("body").notNull(),
  visibility: text("visibility", { enum: ["public", "followers", "private"] }).notNull().default("public"),
  createdAt: createdAt(),
});

export const conversations = sqliteTable("conversations", {
  id: id("id"),
  createdAt: createdAt(),
});

export const conversationMembers = sqliteTable("conversation_members", {
  id: id("id"),
  conversationId: text("conversation_id").notNull().references(() => conversations.id, { onDelete: "cascade" }),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  createdAt: createdAt(),
}, (table) => [uniqueIndex("conversation_member_unique").on(table.conversationId, table.userId)]);

export const messages = sqliteTable("messages", {
  id: id("id"),
  conversationId: text("conversation_id").notNull().references(() => conversations.id, { onDelete: "cascade" }),
  senderId: text("sender_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  body: text("body").notNull(),
  createdAt: createdAt(),
});
