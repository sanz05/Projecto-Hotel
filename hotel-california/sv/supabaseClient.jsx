import { createClient } from '@supabase/supabase-js'
const supabaseUrl = 'https://iumwziawhgiuevxfecwe.supabase.co/rest/v1/'
const supabaseKey = 'sb_publishable_cyD7Gbt9aQ_h2A1ZKG38ug_KKBillGr'
export const supabase = createClient(supabaseUrl, supabaseKey)
