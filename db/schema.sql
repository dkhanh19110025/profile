-- Chạy trong pgAdmin 4 (Query Tool) trên database của bạn.
-- Khi deploy lên Supabase: chạy lại file này trong SQL Editor.
create table if not exists leads (
  id           bigint generated always as identity primary key,
  kind         text        not null check (kind in ('quote', 'contact')),
  name         text        not null,
  email        text        not null,
  message      text        not null,
  project_type text,
  budget       text,
  status       text        not null default 'new',
  created_at   timestamptz not null default now()
);

-- Supabase: bật RLS, không tạo policy nào => khách không đọc/ghi trực tiếp qua API công khai.
-- Server kết nối bằng DATABASE_URL (quyền chủ sở hữu) nên vẫn ghi được.
alter table leads enable row level security;
