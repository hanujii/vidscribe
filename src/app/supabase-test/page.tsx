import { createClient } from '@/utils/supabase/server'

export default async function Page() {
    const supabase = await createClient()

    // Try to inspect the connection - though usually we need a table to select from.
    // We'll just check if the client initializes and maybe check auth session.
    const { data: { session }, error } = await supabase.auth.getSession()

    return (
        <div className="p-8 font-sans">
            <h1 className="text-2xl font-bold mb-4">Supabase Connection Test</h1>

            <div className="space-y-4">
                <div className="p-4 border rounded">
                    <h2 className="font-semibold text-lg">Status</h2>
                    {error ? (
                        <p className="text-red-500">Error: {error.message}</p>
                    ) : (
                        <p className="text-green-500">Client initialized successfully</p>
                    )}
                </div>

                <div className="p-4 border rounded">
                    <h2 className="font-semibold text-lg">Session Info</h2>
                    <pre className="bg-gray-100 p-2 rounded overflow-auto text-sm">
                        {session ? JSON.stringify(session, null, 2) : 'No active session (This is expected if not logged in)'}
                    </pre>
                </div>

                <p className="text-sm text-gray-500 mt-4">
                    Note: Ensure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set in `.env.local`
                </p>
            </div>
        </div>
    )
}
