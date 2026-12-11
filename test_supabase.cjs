globalThis.process = { env: process.env };
const { createClient } = require('@supabase/supabase-js');

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

console.log('NEXT_PUBLIC_SUPABASE_URL:', url);
console.log('NEXT_PUBLIC_SUPABASE_ANON_KEY:', anonKey ? 'set' : 'not set');
console.log('SUPABASE_SERVICE_ROLE_KEY:', serviceKey ? 'set' : 'not set');

if (url && serviceKey) {
  try {
    const supabase = createClient(url, serviceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    });
    console.log('Supabase admin client created successfully');
    
    supabase.from('news').select('*').order('created_at', { ascending: false }).then(({ data, error }) => {
      console.log('News data:', data);
      console.log('News error:', error);
    }).catch(err => {
      console.error('Error querying news:', err);
    });
  } catch (err) {
    console.error('Error creating client:', err);
  }
} else {
  console.log('Missing environment variables');
}