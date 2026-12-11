
-- Створення файлових сховищ
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
(
  'materials',
  'materials',
  true,
  20971520,
  array[
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ]
),
(
  'gallery',
  'gallery',
  true,
  5242880,
  array[
    'image/jpeg',
    'image/png',
    'image/webp'
  ]
)
on conflict (id) do nothing;

-- Публічне переглядання файлів
create policy "Public reads materials"
on storage.objects for select
to anon, authenticated
using (bucket_id in ('materials', 'gallery'));

-- Завантажувати файли можуть лише адміністратори
create policy "Admin uploads files"
on storage.objects for insert
to authenticated
with check (
  bucket_id in ('materials', 'gallery')
  and public.is_admin()
);

-- Адміністратор редагує файли
create policy "Admin updates files"
on storage.objects for update
to authenticated
using (
  bucket_id in ('materials', 'gallery')
  and public.is_admin()
)
with check (
  bucket_id in ('materials', 'gallery')
  and public.is_admin()
);

-- Адміністратор видаляє файли
create policy "Admin deletes files"
on storage.objects for delete
to authenticated
using (
  bucket_id in ('materials', 'gallery')
  and public.is_admin()
);
