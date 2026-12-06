-- ============================================================================
-- BuyMeThings Escrow Platform - Supabase Database Schema (17 ตาราง เชื่อมกันด้วย Foreign Key)
-- รันซ้ำได้ปลอดภัย: ใช้ได้ทั้งโปรเจกต์ใหม่ และโปรเจกต์ที่มีตาราง/ข้อมูลเดิมอยู่แล้ว
--
-- ความสัมพันธ์ (Foreign Keys)
--   safehiew_users (user_id)  <-- ตารางหลัก
--     ├─ safehiew_posts.author_id, shopper_id
--     ├─ safehiew_orders.customer_id, shopper_id
--     ├─ safehiew_transactions.from_user_id, to_user_id
--     ├─ safehiew_scans.shopper_id
--     └─ safehiew_messages.sender_id
--   safehiew_posts (id)
--     └─ safehiew_orders.post_id
--   safehiew_orders (order_id)
--     ├─ safehiew_transactions.order_id
--     ├─ safehiew_scans.order_id
--     ├─ safehiew_messages.order_id
--     └─ safehiew_reviews.order_id
--
--   ตารางใหม่ (ข้อมูลที่ซิงก์จากเว็บ): safehiew_follows, safehiew_reviews,
--     safehiew_kyc_submissions, safehiew_ai_chat_logs
--   ตารางอ้างอิง (Lookup, PK = code): safehiew_roles, safehiew_categories,
--     safehiew_post_statuses, safehiew_order_statuses, safehiew_transaction_types,
--     safehiew_wallet_buckets, safehiew_payment_rails
-- ============================================================================

-- 1. ผู้ใช้งานและกระเป๋าเงินแยกส่วน
CREATE TABLE IF NOT EXISTS public.safehiew_users (
  user_id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  password TEXT,
  address TEXT,
  role TEXT DEFAULT 'customer',
  bio TEXT,
  avatar TEXT,
  kyc_verified BOOLEAN DEFAULT FALSE,
  kyc_status TEXT DEFAULT 'VERIFIED_BASIC',
  kyc_fullname TEXT,
  kyc_id_number TEXT,
  kyc_bank_name TEXT,
  kyc_bank_account TEXT,
  kyc_doc_image TEXT,
  kyc_submitted_at TEXT,
  rating NUMERIC DEFAULT 5.0,
  rating_count INT DEFAULT 0,
  main_balance NUMERIC DEFAULT 2000,
  product_scan_wallet NUMERIC DEFAULT 0,
  fee_pending_wallet NUMERIC DEFAULT 0,
  fee_available_wallet NUMERIC DEFAULT 0,
  followed_store_ids JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. โพสต์รับฝากซื้อ / โพสต์ตามหาร้านรับหิ้ว
CREATE TABLE IF NOT EXISTS public.safehiew_posts (
  id TEXT PRIMARY KEY,
  post_type TEXT DEFAULT 'SHOPPER_OFFER',
  title TEXT NOT NULL,
  category TEXT,
  status TEXT DEFAULT 'OPEN',
  item_price NUMERIC DEFAULT 0,
  base_fee NUMERIC DEFAULT 0,
  followers_count INT DEFAULT 0,
  image TEXT,
  author_id TEXT,
  author_name TEXT,
  author_role TEXT,
  shopper_id TEXT,
  shopper_name TEXT,
  shopper_avatar TEXT,
  location TEXT,
  description TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. บิลคำสั่งซื้อ Escrow
CREATE TABLE IF NOT EXISTS public.safehiew_orders (
  order_id TEXT PRIMARY KEY,
  post_id TEXT,
  customer_id TEXT,
  shopper_id TEXT,
  shopper_name TEXT,
  store_name TEXT,
  items TEXT,
  product_amount NUMERIC DEFAULT 0,
  fee_amount NUMERIC DEFAULT 0,
  total_amount NUMERIC DEFAULT 0,
  status TEXT DEFAULT 'PENDING_PAYMENT',
  rated BOOLEAN DEFAULT FALSE,
  rating_given NUMERIC,
  rating_comment TEXT,
  created_at TEXT
);

-- 4. ประวัติธุรกรรมกระเป๋าเงิน
CREATE TABLE IF NOT EXISTS public.safehiew_transactions (
  tx_id TEXT PRIMARY KEY,
  order_id TEXT,
  type TEXT,
  bucket TEXT,
  from_user TEXT,
  from_user_id TEXT,
  to_user TEXT,
  to_user_id TEXT,
  amount NUMERIC,
  note TEXT,
  timestamp TEXT
);

-- 5. บันทึกการสแกนจ่ายร้านค้า
CREATE TABLE IF NOT EXISTS public.safehiew_scans (
  scan_id TEXT PRIMARY KEY,
  order_id TEXT,
  shopper_id TEXT,
  merchant_qr_name TEXT,
  amount_paid NUMERIC,
  payment_rail TEXT,
  timestamp TEXT
);

-- 6. ข้อความแชทและบิลตกลงราคา
CREATE TABLE IF NOT EXISTS public.safehiew_messages (
  id TEXT PRIMARY KEY,
  sender TEXT,
  sender_id TEXT,
  sender_name TEXT,
  text TEXT,
  order_id TEXT,
  store_name TEXT,
  items TEXT,
  product_amount NUMERIC,
  fee_amount NUMERIC,
  total_amount NUMERIC,
  time TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 7-13. ตารางอ้างอิง (Lookup) : กำหนดค่าที่อนุญาตให้ใช้ในตารางหลัก
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.safehiew_roles             (code TEXT PRIMARY KEY, label TEXT, created_at TIMESTAMPTZ DEFAULT NOW());
CREATE TABLE IF NOT EXISTS public.safehiew_categories        (code TEXT PRIMARY KEY, label TEXT, created_at TIMESTAMPTZ DEFAULT NOW());
CREATE TABLE IF NOT EXISTS public.safehiew_post_statuses     (code TEXT PRIMARY KEY, label TEXT, created_at TIMESTAMPTZ DEFAULT NOW());
CREATE TABLE IF NOT EXISTS public.safehiew_order_statuses    (code TEXT PRIMARY KEY, label TEXT, created_at TIMESTAMPTZ DEFAULT NOW());
CREATE TABLE IF NOT EXISTS public.safehiew_transaction_types (code TEXT PRIMARY KEY, label TEXT, created_at TIMESTAMPTZ DEFAULT NOW());
CREATE TABLE IF NOT EXISTS public.safehiew_wallet_buckets    (code TEXT PRIMARY KEY, label TEXT, created_at TIMESTAMPTZ DEFAULT NOW());
CREATE TABLE IF NOT EXISTS public.safehiew_payment_rails     (code TEXT PRIMARY KEY, label TEXT, created_at TIMESTAMPTZ DEFAULT NOW());

INSERT INTO public.safehiew_roles (code, label) VALUES
  ('customer','ผู้ฝากซื้อ'), ('shopper','ผู้รับฝากหิ้ว'), ('admin','แอดมิน')
ON CONFLICT (code) DO NOTHING;
INSERT INTO public.safehiew_categories (code, label) VALUES
  ('limited','🎁 ลิมิเต็ด & อีเวนต์'), ('food','🥐 อาหาร & คาเฟ่ดัง'), ('fashion','👜 แฟชั่น & เสื้อผ้า'),
  ('beauty','💄 เครื่องสำอาง & บิวตี้'), ('gadget','🎧 ของใช้ & แก๊ดเจ็ต')
ON CONFLICT (code) DO NOTHING;
INSERT INTO public.safehiew_post_statuses (code, label) VALUES
  ('OPEN','กำลังเปิดรับ / กำลังตามหา'), ('CLOSING_SOON','ใกล้ปิดรอบ / ด่วน'), ('SOLD_OUT','ปิดรอบ / ได้ครบแล้ว')
ON CONFLICT (code) DO NOTHING;
INSERT INTO public.safehiew_order_statuses (code, label) VALUES
  ('PENDING_PAYMENT','รอชำระเงิน'), ('ESCROW_FUNDED','เงินอยู่ในระบบกลาง'),
  ('MERCHANT_PAID','ผู้รับหิ้วสแกนจ่ายร้านแล้ว'), ('COMPLETED','เสร็จสมบูรณ์')
ON CONFLICT (code) DO NOTHING;
INSERT INTO public.safehiew_transaction_types (code, label) VALUES
  ('QR_WALLET_TOPUP','เติมเงินด้วย QR'), ('ESCROW_SPLIT_DEPOSIT','แยกยอดเข้า Escrow'),
  ('ESCROW_FEE_RELEASED','ปล่อยค่าฝากหิ้ว'), ('MERCHANT_QR_SCAN_PAY','สแกนจ่ายร้านค้า'),
  ('SHOPPER_FEE_WITHDRAWAL','ถอนค่าฝากหิ้ว')
ON CONFLICT (code) DO NOTHING;
INSERT INTO public.safehiew_wallet_buckets (code, label) VALUES
  ('CUSTOMER_MAIN_BALANCE','กระเป๋าหลักผู้ฝากซื้อ'), ('PRODUCT_SCAN_WALLET','กระเป๋าค่าสินค้า (สแกนจ่ายเท่านั้น)'),
  ('SHOPPER_FEE_PENDING','ค่าฝากหิ้วรอปล่อย'), ('SHOPPER_FEE_AVAILABLE','ค่าฝากหิ้วพร้อมถอน')
ON CONFLICT (code) DO NOTHING;
INSERT INTO public.safehiew_payment_rails (code, label) VALUES
  ('THAI_QR_SCAN_ONLY','Thai QR (สแกนจ่ายเท่านั้น)')
ON CONFLICT (code) DO NOTHING;

-- ----------------------------------------------------------------------------
-- 14-16. ตารางข้อมูลเพิ่มเติม
-- ----------------------------------------------------------------------------
-- 14. การติดตามโพสต์ (แยกออกจาก followed_store_ids ใน users)
CREATE TABLE IF NOT EXISTS public.safehiew_follows (
  follow_id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  post_id TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (user_id, post_id)
);

-- 15. รีวิว/ให้คะแนนผู้รับหิ้ว (1 บิล = 1 รีวิว)
CREATE TABLE IF NOT EXISTS public.safehiew_reviews (
  review_id TEXT PRIMARY KEY,
  order_id TEXT NOT NULL UNIQUE,
  reviewer_id TEXT,
  reviewee_id TEXT,
  rating NUMERIC NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 16. คำขอยืนยันตัวตน KYC (1 ผู้ใช้ = 1 คำขอล่าสุด)
CREATE TABLE IF NOT EXISTS public.safehiew_kyc_submissions (
  kyc_id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL UNIQUE,
  fullname TEXT,
  id_number TEXT,
  bank_name TEXT,
  bank_account TEXT,
  doc_image TEXT,
  status TEXT,
  submitted_at TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 17. ประวัติคำถาม-คำตอบ AI ผู้ช่วยแอดมิน
CREATE TABLE IF NOT EXISTS public.safehiew_ai_chat_logs (
  log_id TEXT PRIMARY KEY,
  user_id TEXT,
  question TEXT NOT NULL,
  answer TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- กรณีมีตารางเดิมอยู่แล้ว: เพิ่มคอลัมน์สำหรับเชื่อมความสัมพันธ์
-- ----------------------------------------------------------------------------
ALTER TABLE public.safehiew_orders       ADD COLUMN IF NOT EXISTS post_id TEXT;
ALTER TABLE public.safehiew_transactions ADD COLUMN IF NOT EXISTS from_user_id TEXT;
ALTER TABLE public.safehiew_transactions ADD COLUMN IF NOT EXISTS to_user_id TEXT;
ALTER TABLE public.safehiew_messages     ADD COLUMN IF NOT EXISTS sender_id TEXT;

-- ----------------------------------------------------------------------------
-- เคลียร์ข้อมูลเดิมให้พร้อมผูก FK (ค่าว่าง '' หรือค่าที่ไม่มีอยู่จริง -> NULL)
-- ----------------------------------------------------------------------------
UPDATE public.safehiew_transactions t
   SET from_user_id = u.user_id
  FROM public.safehiew_users u
 WHERE t.from_user_id IS NULL
   AND (t.from_user = u.user_id OR t.from_user LIKE u.user_id || ' (%');

UPDATE public.safehiew_transactions t
   SET to_user_id = u.user_id
  FROM public.safehiew_users u
 WHERE t.to_user_id IS NULL
   AND (t.to_user = u.user_id OR t.to_user LIKE u.user_id || ' (%');

UPDATE public.safehiew_posts SET author_id  = NULL WHERE author_id  IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.safehiew_users u WHERE u.user_id = safehiew_posts.author_id);
UPDATE public.safehiew_posts SET shopper_id = NULL WHERE shopper_id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.safehiew_users u WHERE u.user_id = safehiew_posts.shopper_id);

UPDATE public.safehiew_orders SET customer_id = NULL WHERE customer_id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.safehiew_users u WHERE u.user_id = safehiew_orders.customer_id);
UPDATE public.safehiew_orders SET shopper_id  = NULL WHERE shopper_id  IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.safehiew_users u WHERE u.user_id = safehiew_orders.shopper_id);
UPDATE public.safehiew_orders SET post_id     = NULL WHERE post_id     IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.safehiew_posts p WHERE p.id = safehiew_orders.post_id);

UPDATE public.safehiew_transactions SET order_id     = NULL WHERE order_id     IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.safehiew_orders o WHERE o.order_id = safehiew_transactions.order_id);
UPDATE public.safehiew_transactions SET from_user_id = NULL WHERE from_user_id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.safehiew_users u WHERE u.user_id = safehiew_transactions.from_user_id);
UPDATE public.safehiew_transactions SET to_user_id   = NULL WHERE to_user_id   IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.safehiew_users u WHERE u.user_id = safehiew_transactions.to_user_id);

UPDATE public.safehiew_scans SET order_id   = NULL WHERE order_id   IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.safehiew_orders o WHERE o.order_id = safehiew_scans.order_id);
UPDATE public.safehiew_scans SET shopper_id = NULL WHERE shopper_id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.safehiew_users u WHERE u.user_id = safehiew_scans.shopper_id);

UPDATE public.safehiew_messages SET order_id  = NULL WHERE order_id  IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.safehiew_orders o WHERE o.order_id = safehiew_messages.order_id);
UPDATE public.safehiew_messages SET sender_id = NULL WHERE sender_id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.safehiew_users u WHERE u.user_id = safehiew_messages.sender_id);

-- ค่าว่าง '' -> NULL และเก็บค่าที่ใช้อยู่จริงในข้อมูลเดิมเข้าตารางอ้างอิง ก่อนผูก FK
UPDATE public.safehiew_users        SET role         = NULL WHERE role         = '';
UPDATE public.safehiew_posts        SET category     = NULL WHERE category     = '';
UPDATE public.safehiew_posts        SET status       = NULL WHERE status       = '';
UPDATE public.safehiew_orders       SET status       = NULL WHERE status       = '';
UPDATE public.safehiew_transactions SET type         = NULL WHERE type         = '';
UPDATE public.safehiew_transactions SET bucket       = NULL WHERE bucket       = '';
UPDATE public.safehiew_scans        SET payment_rail = NULL WHERE payment_rail = '';

INSERT INTO public.safehiew_roles             (code, label) SELECT DISTINCT role,         role         FROM public.safehiew_users        WHERE role         IS NOT NULL ON CONFLICT (code) DO NOTHING;
INSERT INTO public.safehiew_categories        (code, label) SELECT DISTINCT category,     category     FROM public.safehiew_posts        WHERE category     IS NOT NULL ON CONFLICT (code) DO NOTHING;
INSERT INTO public.safehiew_post_statuses     (code, label) SELECT DISTINCT status,       status       FROM public.safehiew_posts        WHERE status       IS NOT NULL ON CONFLICT (code) DO NOTHING;
INSERT INTO public.safehiew_order_statuses    (code, label) SELECT DISTINCT status,       status       FROM public.safehiew_orders       WHERE status       IS NOT NULL ON CONFLICT (code) DO NOTHING;
INSERT INTO public.safehiew_transaction_types (code, label) SELECT DISTINCT type,         type         FROM public.safehiew_transactions WHERE type         IS NOT NULL ON CONFLICT (code) DO NOTHING;
INSERT INTO public.safehiew_wallet_buckets    (code, label) SELECT DISTINCT bucket,       bucket       FROM public.safehiew_transactions WHERE bucket       IS NOT NULL ON CONFLICT (code) DO NOTHING;
INSERT INTO public.safehiew_payment_rails     (code, label) SELECT DISTINCT payment_rail, payment_rail FROM public.safehiew_scans        WHERE payment_rail IS NOT NULL ON CONFLICT (code) DO NOTHING;

-- ----------------------------------------------------------------------------
-- ผูก Foreign Key (ตารางหลัก: ลบต้นทาง -> NULL ไม่ลบประวัติการเงิน / ตารางอ้างอิง: ห้ามลบค่าที่ยังใช้อยู่)
-- ----------------------------------------------------------------------------
DO $$
DECLARE
  fk RECORD;
BEGIN
  FOR fk IN
    SELECT * FROM (VALUES
      -- ตารางหลัก -> ผู้ใช้ / โพสต์ / บิล
      ('safehiew_posts',        'fk_posts_author',      'author_id',    'safehiew_users',  'user_id',  'SET NULL'),
      ('safehiew_posts',        'fk_posts_shopper',     'shopper_id',   'safehiew_users',  'user_id',  'SET NULL'),
      ('safehiew_orders',       'fk_orders_customer',   'customer_id',  'safehiew_users',  'user_id',  'SET NULL'),
      ('safehiew_orders',       'fk_orders_shopper',    'shopper_id',   'safehiew_users',  'user_id',  'SET NULL'),
      ('safehiew_orders',       'fk_orders_post',       'post_id',      'safehiew_posts',  'id',       'SET NULL'),
      ('safehiew_transactions', 'fk_tx_order',          'order_id',     'safehiew_orders', 'order_id', 'SET NULL'),
      ('safehiew_transactions', 'fk_tx_from_user',      'from_user_id', 'safehiew_users',  'user_id',  'SET NULL'),
      ('safehiew_transactions', 'fk_tx_to_user',        'to_user_id',   'safehiew_users',  'user_id',  'SET NULL'),
      ('safehiew_scans',        'fk_scans_order',       'order_id',     'safehiew_orders', 'order_id', 'SET NULL'),
      ('safehiew_scans',        'fk_scans_shopper',     'shopper_id',   'safehiew_users',  'user_id',  'SET NULL'),
      ('safehiew_messages',     'fk_messages_order',    'order_id',     'safehiew_orders', 'order_id', 'SET NULL'),
      ('safehiew_messages',     'fk_messages_sender',   'sender_id',    'safehiew_users',  'user_id',  'SET NULL'),
      -- ตารางหลัก -> ตารางอ้างอิง (ห้ามลบค่าที่ยังถูกใช้อยู่)
      ('safehiew_users',        'fk_users_role',        'role',         'safehiew_roles',             'code', 'NO ACTION'),
      ('safehiew_posts',        'fk_posts_category',    'category',     'safehiew_categories',        'code', 'NO ACTION'),
      ('safehiew_posts',        'fk_posts_status',      'status',       'safehiew_post_statuses',     'code', 'NO ACTION'),
      ('safehiew_orders',       'fk_orders_status',     'status',       'safehiew_order_statuses',    'code', 'NO ACTION'),
      ('safehiew_transactions', 'fk_tx_type',           'type',         'safehiew_transaction_types', 'code', 'NO ACTION'),
      ('safehiew_transactions', 'fk_tx_bucket',         'bucket',       'safehiew_wallet_buckets',    'code', 'NO ACTION'),
      ('safehiew_scans',        'fk_scans_rail',        'payment_rail', 'safehiew_payment_rails',     'code', 'NO ACTION'),
      -- ตารางข้อมูลเพิ่มเติม
      ('safehiew_follows',         'fk_follows_user',    'user_id',     'safehiew_users',  'user_id',  'CASCADE'),
      ('safehiew_follows',         'fk_follows_post',    'post_id',     'safehiew_posts',  'id',       'CASCADE'),
      ('safehiew_reviews',         'fk_reviews_order',   'order_id',    'safehiew_orders', 'order_id', 'CASCADE'),
      ('safehiew_reviews',         'fk_reviews_reviewer','reviewer_id', 'safehiew_users',  'user_id',  'SET NULL'),
      ('safehiew_reviews',         'fk_reviews_reviewee','reviewee_id', 'safehiew_users',  'user_id',  'SET NULL'),
      ('safehiew_kyc_submissions', 'fk_kyc_user',        'user_id',     'safehiew_users',  'user_id',  'CASCADE'),
      ('safehiew_ai_chat_logs',    'fk_ailogs_user',     'user_id',     'safehiew_users',  'user_id',  'SET NULL')
    ) AS v(tbl, cname, col, ref_tbl, ref_col, on_del)
  LOOP
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = fk.cname) THEN
      EXECUTE format(
        'ALTER TABLE public.%I ADD CONSTRAINT %I FOREIGN KEY (%I) REFERENCES public.%I(%I) ON DELETE %s ON UPDATE CASCADE;',
        fk.tbl, fk.cname, fk.col, fk.ref_tbl, fk.ref_col, fk.on_del
      );
    END IF;
    -- index ที่คอลัมน์ FK เพื่อให้ JOIN / ค้นหาเร็วขึ้น
    EXECUTE format('CREATE INDEX IF NOT EXISTS %I ON public.%I (%I);', 'idx_' || fk.cname, fk.tbl, fk.col);
  END LOOP;
END $$;

-- ----------------------------------------------------------------------------
-- เปิด Row Level Security (RLS) และ Policy ให้เชื่อมต่อจากหน้าเว็บได้ทันที
-- ----------------------------------------------------------------------------
DO $$
DECLARE t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY['safehiew_users','safehiew_posts','safehiew_orders','safehiew_transactions','safehiew_scans','safehiew_messages',
    'safehiew_roles','safehiew_categories','safehiew_post_statuses','safehiew_order_statuses','safehiew_transaction_types',
    'safehiew_wallet_buckets','safehiew_payment_rails','safehiew_follows','safehiew_reviews','safehiew_kyc_submissions','safehiew_ai_chat_logs']
  LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', t);
    EXECUTE format('DROP POLICY IF EXISTS "public_all" ON public.%I;', t);
    EXECUTE format('CREATE POLICY "public_all" ON public.%I FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);', t);
    EXECUTE format('GRANT ALL ON TABLE public.%I TO anon, authenticated;', t);
  END LOOP;
END $$;

-- รีเฟรช Schema Cache ทันที
NOTIFY pgrst, 'reload schema';
