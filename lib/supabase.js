import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://zhfzdmwsgyhscqkgnzcw.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpoZnpkbXdzZ3loc2Nxa2duemN3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIzNjcyMzEsImV4cCI6MjA5Nzk0MzIzMX0.Kslau1THL-Xmv9cP_YJI_ll1rZOHjnFWHA072j4VgEo';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);