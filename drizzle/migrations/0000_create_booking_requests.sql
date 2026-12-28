CREATE TABLE public.booking_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL,
  phone text NOT NULL,
  email text,
  service text NOT NULL,
  staff text,
  preferred_date date,
  preferred_time text,
  message text
);
CREATE INDEX booking_requests_created_at_idx ON public.booking_requests (created_at DESC);
GRANT ALL ON public.booking_requests TO service_role;
ALTER TABLE public.booking_requests ENABLE ROW LEVEL SECURITY;