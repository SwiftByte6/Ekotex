-- Razorpay-specific tables (renamed)
create table if not exists public.razorpay_orders (
  id uuid primary key default gen_random_uuid(),
  product_id text not null,
  product_name text not null,
  amount bigint not null,         -- smallest currency unit (e.g., paise)
  currency text not null default 'INR',
  razorpay_order_id text,
  status text not null check (status in ('pending','paid','failed')) default 'pending',
  customer_name text,
  phone text,
  address text,
  state text,
  email text,
  created_at timestamptz not null default now()
);

create table if not exists public.razorpay_payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references public.razorpay_orders(id) on delete cascade,
  razorpay_payment_id text,
  amount bigint not null,         -- smallest currency unit (e.g., paise)
  status text not null,
  email text,
  created_at timestamptz not null default now()
);

create index if not exists razorpay_payments_order_id_idx on public.razorpay_payments(order_id);
create index if not exists razorpay_orders_rzp_order_id_idx on public.razorpay_orders(razorpay_order_id);
