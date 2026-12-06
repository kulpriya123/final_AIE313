# BuyMeThings - แพลตฟอร์มรับฝากซื้อสินค้าปลอดภัย (Dual-Wallet Escrow + Supabase)

## โครงสร้างไฟล์โปรเจกต์
- `index.html` — หน้าเว็บหลักครบทั้ง 7 หน้า (ล็อกอิน/สมัครสมาชิก, ร้านรับฝาก, แชท & บิล, ชำระเงิน Escrow, กระเป๋าเงินแยกส่วน, โปรไฟล์/KYC, และฐานข้อมูลแอดมิน + AI)
- `styles.css` — สไตล์เสริม, Animation เลเซอร์สแกน QR, และ Custom Scrollbar
- `app.js` — ระบบจัดการสถานะ, การยืนยันตัวตน KYC, ระบบ Dual-Wallet Scan-Only, และการซิงก์ข้อมูล 2 ทางกับ Supabase
- `01_supabase_schema.sql` — สคริปต์สร้างตารางทั้ง 6 ตารางใน Supabase พร้อมผูก Foreign Key ทุกตารางและตั้งค่า RLS Policy (รันซ้ำได้ ใช้อัปเกรดฐานข้อมูลเดิมได้)

## วิธีติดตั้งและเชื่อมต่อ Supabase
1. เข้าสู่โปรเจกต์ **Supabase** ของคุณ → ไปที่เมนู **SQL Editor** → กด **New query**
2. คัดลอกโค้ดทั้งหมดจากไฟล์ `01_supabase_schema.sql` ไปวางแล้วกด **Run**
3. เปิดไฟล์ `index.html` บนเบราว์เซอร์ → ไปที่แท็บ **แอดมิน** (ล็อกอินด้วย `admin@safehiew.th` / `SafeHiew@2026`)
4. กรอก **Project URL** และ **Anon Public Key** ในส่วน **การเชื่อมต่อ Supabase Cloud** แล้วกดบันทึก ระบบจะซิงก์ข้อมูลทั้ง 6 ตารางให้อัตโนมัติ

## ฐานข้อมูล 17 ตาราง (เชื่อมกันด้วย Foreign Key ทั้งหมด)

| กลุ่ม | ตาราง |
|---|---|
| ตารางหลัก (6) | `safehiew_users`, `safehiew_posts`, `safehiew_orders`, `safehiew_transactions`, `safehiew_scans`, `safehiew_messages` |
| ข้อมูลเพิ่มเติม (4) | `safehiew_follows` (ติดตามโพสต์), `safehiew_reviews` (รีวิวผู้รับหิ้ว), `safehiew_kyc_submissions` (คำขอ KYC), `safehiew_ai_chat_logs` (ประวัติ AI แอดมิน) |
| ตารางอ้างอิง (7) | `safehiew_roles`, `safehiew_categories`, `safehiew_post_statuses`, `safehiew_order_statuses`, `safehiew_transaction_types`, `safehiew_wallet_buckets`, `safehiew_payment_rails` |

```
safehiew_users.user_id
  ├─ posts.author_id / shopper_id          ├─ scans.shopper_id
  ├─ orders.customer_id / shopper_id       ├─ messages.sender_id
  ├─ transactions.from_user_id / to_user_id├─ follows.user_id
  ├─ reviews.reviewer_id / reviewee_id     ├─ kyc_submissions.user_id
  └─ ai_chat_logs.user_id
safehiew_posts.id    ── orders.post_id, follows.post_id
safehiew_orders.order_id ── transactions / scans / messages / reviews .order_id
ตารางอ้างอิง (code):
  users.role -> roles | posts.category -> categories | posts.status -> post_statuses
  orders.status -> order_statuses | transactions.type -> transaction_types
  transactions.bucket -> wallet_buckets | scans.payment_rail -> payment_rails
```
- ตารางหลัก: ลบต้นทางแล้วช่องอ้างอิงเป็น `NULL` (ไม่ลบประวัติการเงิน), ตารางอ้างอิง: ห้ามลบค่าที่ยังถูกใช้อยู่, ตารางติดตาม/รีวิว/KYC: ลบตามผู้ใช้หรือบิล (`CASCADE`)
- ค่าที่ไม่ใช่บิลจริง (`WALLET-TOPUP`, `FEE-PAYOUT`, `DIRECT-SCAN`, `SHOPPER-OPEN`) เก็บเป็น `NULL` ในฐานข้อมูล และแสดงกลับเป็นค่าเดิมในหน้าเว็บ
- รัน `01_supabase_schema.sql` ซ้ำได้ ระบบจะเพิ่มตาราง/คอลัมน์/FK ที่ยังขาดให้เอง ข้อมูลเดิมไม่หาย
- `02_supabase_normalized_schema.sql` เป็นแบบร่างอีกชุด (20 ตารางตามแผนภาพ ER ใช้ Supabase Auth) ยังไม่ได้เชื่อมกับหน้าเว็บ
