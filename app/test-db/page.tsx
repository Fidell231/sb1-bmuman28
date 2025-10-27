'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function TestDBPage() {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function test() {
      console.log('Testing Supabase connection...');
      console.log('URL:', process.env.NEXT_PUBLIC_SUPABASE_URL);
      console.log('Has anon key:', !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

      try {
        const { data: gemstones, error: fetchError } = await supabase
          .from('gemstones')
          .select('*')
          .eq('is_available', true);

        console.log('Fetch result:', { gemstones, fetchError });

        if (fetchError) {
          setError(fetchError);
        } else {
          setData(gemstones);
        }
      } catch (e) {
        console.error('Exception:', e);
        setError(e);
      } finally {
        setLoading(false);
      }
    }

    test();
  }, []);

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-2xl font-bold mb-4">Database Connection Test</h1>

      <div className="mb-4">
        <strong>Loading:</strong> {loading ? 'Yes' : 'No'}
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-100 text-red-800 rounded">
          <strong>Error:</strong>
          <pre className="mt-2 text-sm overflow-auto">
            {JSON.stringify(error, null, 2)}
          </pre>
        </div>
      )}

      {data && (
        <div className="mb-4 p-4 bg-green-100 text-green-800 rounded">
          <strong>Success! Found {data.length} gemstones</strong>
          <pre className="mt-2 text-sm overflow-auto max-h-96">
            {JSON.stringify(data, null, 2)}
          </pre>
        </div>
      )}

      {!loading && !error && !data && (
        <div className="mb-4 p-4 bg-yellow-100 text-yellow-800 rounded">
          No data returned (but no error either)
        </div>
      )}
    </div>
  );
}
