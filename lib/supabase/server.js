import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// detect if we are on the server or client, if it's client, log error
if (typeof window !== "undefined") {
    console.error("Server side code is running on the client side");
}

export async function createClient() {
    const cookieStore = await cookies();
    return createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
        {
            cookies: {
                getAll() {
                    return cookieStore.getAll();
                },
                setAll(cookiesToSet) {
                    try {
                        cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
                    } catch {
                        // Server Components cannot update cookies; Server Actions handle writes.
                    }
                },
            },
        }
    );
}

// TODO: we need to use raw supabase-js client here
export function createServiceClient() {
    return createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.SUPABASE_SERVICE_KEY,
        {
            cookies: {
                getAll() { return []; },
                setAll() {},
            },
        }
    );
}
