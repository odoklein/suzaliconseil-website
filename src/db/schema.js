import { pgTable, uuid, text, timestamp, jsonb, bigserial, index } from "drizzle-orm/pg-core";

// 0. Clients (for portal – companies we do SDR/meetings for)
export const clients = pgTable("clients", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  email: text("email").notNull(),
  portalToken: text("portal_token").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow(),
});

// 1. Offers (Packages/Services)
export const offers = pgTable("offers", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(), // e.g., "Pack Standard", "Custom"
  price: text("price"), // e.g. "990€"
  category: text("category").notNull().default("growth"),
  description: text("description"),
  features: text("features").array(),
  createdAt: timestamp("created_at").defaultNow(),
});

// 2. Leads (Offer Requests)
export const leads = pgTable("leads", {
  id: uuid("id").defaultRandom().primaryKey(),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  companyName: text("company_name"),
  offerId: uuid("offer_id").references(() => offers.id), // Link to chosen offer
  message: text("message"), // Optional note
  status: text("status").default("new"), // new, contacted, closed
  createdAt: timestamp("created_at").defaultNow(),
});

// 3. Contacts (General Inquiries)
export const contacts = pgTable("contacts", {
  id: uuid("id").defaultRandom().primaryKey(),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  subject: text("subject"),
  message: text("message").notNull(),
  status: text("status").default("new"),
  createdAt: timestamp("created_at").defaultNow(),
});

// 4. Projects (Collaborations/Portfolio)
export const projects = pgTable("projects", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
  tags: text("tags").array(),
  link: text("link"),
  createdAt: timestamp("created_at").defaultNow(),
});

// 5. Career Applications (Recruitment)
export const careerApplications = pgTable("career_applications", {
  id: uuid("id").defaultRandom().primaryKey(),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  position: text("position").notNull(),
  linkedInUrl: text("linked_in_url"),
  cvFileName: text("cv_file_name"),
  message: text("message"),
  status: text("status").default("new"),
  createdAt: timestamp("created_at").defaultNow(),
});

// 6. SDR contacts (prospects contacted by SDR, per client)
export const sdrContacts = pgTable("sdr_contacts", {
  id: uuid("id").defaultRandom().primaryKey(),
  clientId: uuid("client_id").notNull().references(() => clients.id, { onDelete: "cascade" }),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  company: text("company"),
  status: text("status").notNull().default("contacted"), // contacted, meeting_scheduled, qualified, closed_won, closed_lost
  contactedAt: timestamp("contacted_at").defaultNow(),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// 7. Meetings (booked meetings, per client)
export const meetings = pgTable("meetings", {
  id: uuid("id").defaultRandom().primaryKey(),
  clientId: uuid("client_id").notNull().references(() => clients.id, { onDelete: "cascade" }),
  sdrContactId: uuid("sdr_contact_id").references(() => sdrContacts.id, { onDelete: "set null" }),
  title: text("title").notNull(),
  scheduledAt: timestamp("scheduled_at").notNull(),
  status: text("status").notNull().default("scheduled"), // scheduled, completed, cancelled, no_show
  meetingUrl: text("meeting_url"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// 8. Posts (Actualities / Blog)
export const posts = pgTable("posts", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: text("title").notNull(),
  slug: text("slug").notNull(),
  excerpt: text("excerpt"),
  seoTitle: text("seo_title"),
  seoDescription: text("seo_description"),
  content: text("content").notNull(),
  coverImageUrl: text("cover_image_url"),
  publishedAt: timestamp("published_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  source: text("source").default("manual"), // "manual" | "auto"
  topic: text("topic").default("commercial"), // "commercial" | "digital" (from generation when auto-generated)
  targetKeyword: text("target_keyword"), // mot-clé principal ciblé (recherche GSC), pour le maillage et l'anti-doublon
  metaKeywords: text("meta_keywords"), // mots-clés secondaires générés, désormais persistés (auparavant jetés avant l'insert)
  faq: jsonb("faq"), // [{ question, answer }] généré avec l'article, rendu en FAQPage JSON-LD + accordéon visible
});

// 9. Content generator settings (singleton for cron + admin)
export const contentGeneratorSettings = pgTable("content_generator_settings", {
  id: uuid("id").defaultRandom().primaryKey(),
  frequencyPerWeek: text("frequency_per_week").notNull().default("3"), // "2" | "3" | "4"
  tone: text("tone").notNull().default("expert"), // "expert" | "accessible" | "professional"
  autoPublish: text("auto_publish").notNull().default("true"), // "true" | "false"
  lastRunAt: timestamp("last_run_at"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// 10. Journal des essais de génération d'articles (plafond : 3 par 24 h, rejets compris).
// Voir src/lib/article-attempts.js. Le dernier essai (« lastAttemptAt ») est le plus récent attemptedAt.
export const articleGenerationAttempts = pgTable("article_generation_attempts", {
  id: uuid("id").defaultRandom().primaryKey(),
  attemptedAt: timestamp("attempted_at").notNull().defaultNow(),
});

// 11. Chat du site (assistant IA + messagerie de l'équipe). Tables créées par docs/chat-tables.sql.
export const chatConversations = pgTable("chat_conversations", {
  id: uuid("id").defaultRandom().primaryKey(),
  tokenHash: text("token_hash").notNull(),
  mode: text("mode").notNull().default("ai"), // "ai" | "human"
  status: text("status").notNull().default("open"), // "open" | "closed"
  visitorName: text("visitor_name"),
  visitorEmail: text("visitor_email"),
  pageUrl: text("page_url"),
  ipHash: text("ip_hash"),
  humanRequestedAt: timestamp("human_requested_at", { withTimezone: true }),
  lastVisitorMessageAt: timestamp("last_visitor_message_at", { withTimezone: true }),
  visitorLastSeenAt: timestamp("visitor_last_seen_at", { withTimezone: true }),
  adminLastReadAt: timestamp("admin_last_read_at", { withTimezone: true }),
  lastNotifiedAt: timestamp("last_notified_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
}, (table) => [index("chat_conversations_updated_at_idx").on(table.updatedAt.desc())]);

export const chatMessages = pgTable("chat_messages", {
  id: bigserial("id", { mode: "number" }).primaryKey(),
  conversationId: uuid("conversation_id")
    .notNull()
    .references(() => chatConversations.id, { onDelete: "cascade" }),
  role: text("role").notNull(), // "visitor" | "assistant" | "admin" | "system"
  content: text("content").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (table) => [
  index("chat_messages_conversation_idx").on(table.conversationId, table.id),
  index("chat_messages_created_at_idx").on(table.createdAt),
]);

// 12. Navigateurs de l'équipe abonnés aux notifications bureau (Web Push).
export const adminPushSubscriptions = pgTable("admin_push_subscriptions", {
  id: uuid("id").defaultRandom().primaryKey(),
  endpoint: text("endpoint").notNull().unique(),
  p256dh: text("p256dh").notNull(),
  auth: text("auth").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
