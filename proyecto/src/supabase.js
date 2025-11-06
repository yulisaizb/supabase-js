// src/supabase.js
import { createClient } from '@supabase/supabase-js';
const supabaseUrl = 'https://olvaozaalafcswxkomez.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9sdmFvemFhbGFmY3N3eGtvbWV6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI0NDg4MjUsImV4cCI6MjA3ODAyNDgyNX0.4raU676pOOi7LCehSeevuuoQyadWXzCrr9O3VMjCKyM';
export const supabase = createClient(supabaseUrl, supabaseKey);