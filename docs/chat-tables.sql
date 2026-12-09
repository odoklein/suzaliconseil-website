-- Tables du chat du site (assistant IA + messagerie de l'équipe).
-- À exécuter UNE FOIS sur la base de production (console Neon > SQL Editor).
-- Idempotent : peut être relancé sans effet. N'agit sur aucune table existante.
-- Tant que ces tables n'existent pas, la bulle de chat ne s'affiche pas sur le site.
-- Voir docs/chat-setup.md.

CREATE TABLE IF NOT EXISTS chat_conversations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  token_hash text NOT NULL,
  mode text NOT NULL DEFAULT 'ai',            -- 'ai' : l'assistant répond ; 'human' : l'équipe a pris la main
  status text NOT NULL DEFAULT 'open',        -- 'open' | 'closed'
  visitor_name text,
  visitor_email text,
  page_url text,
  ip_hash text,
  human_requested_at timestamptz,
  last_visitor_message_at timestamptz,
  visitor_last_seen_at timestamptz,
  admin_last_read_at timestamptz,
  last_notified_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS chat_conversations_updated_at_idx
  ON chat_conversations (updated_at DESC NULLS LAST);

CREATE TABLE IF NOT EXISTS chat_messages (
  id bigserial PRIMARY KEY,
  conversation_id uuid NOT NULL
    CONSTRAINT chat_messages_conversation_id_chat_conversations_id_fk
    REFERENCES chat_conversations(id) ON DELETE CASCADE,
  role text NOT NULL,                         -- 'visitor' | 'assistant' | 'admin' | 'system'
  content text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS chat_messages_conversation_idx
  ON chat_messages (conversation_id, id);
CREATE INDEX IF NOT EXISTS chat_messages_created_at_idx
  ON chat_messages (created_at);

-- Navigateurs de l'équipe abonnés aux notifications bureau (Web Push).
CREATE TABLE IF NOT EXISTS admin_push_subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  endpoint text NOT NULL CONSTRAINT admin_push_subscriptions_endpoint_unique UNIQUE,
  p256dh text NOT NULL,
  auth text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Vérification (doit renvoyer 0 la première fois) :
-- SELECT count(*) FROM chat_conversations;

-- Retour arrière, si besoin (supprime uniquement les données du chat) :
-- DROP TABLE IF EXISTS chat_messages; DROP TABLE IF EXISTS chat_conversations; DROP TABLE IF EXISTS admin_push_subscriptions;
