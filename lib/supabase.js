import { createClient } from '@supabase/supabase-js';

const SUPABSE_URL = 'https://dwdrdpgvpemwshfaakqv.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR3ZHJkcGd2cGVtd3NoZmFha3F2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIxMDY4MTMsImV4cCI6MjA5NzY4MjgxM30._jF1E4KvoajRFoi5epcPRuD1oLh3ZaMfAdQGapXVNT4';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);