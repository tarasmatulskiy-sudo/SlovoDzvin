
import { createClient } from
  "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

// ВСТАВ СВОЇ ДАНІ З SUPABASE
const SUPABASE_URL = "https://bnrytokxhompkuwupcwa.supabase.co";
const SUPABASE_KEY = "sb_publishable__YtMQ2_QqPeCunu0OLr7lg_9TTOk1n4";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);