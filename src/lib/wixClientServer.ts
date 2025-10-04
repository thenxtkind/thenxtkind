import { OAuthStrategy, createClient, TokenRole } from "@wix/sdk";
import { collections, products } from "@wix/stores";
import { orders } from "@wix/ecom";
import { cookies } from "next/headers";
import { members } from '@wix/members';

export const wixClientServer = async () => {
    let refreshToken: { value: string; expiresAt: number; role: TokenRole } | undefined;

    // Skip cookie access during static generation to avoid dynamic server usage
    if (process.env.NEXT_PHASE === 'phase-production-build') {
        refreshToken = undefined;
    } else {
        try {
            const cookieStore = await cookies();
            const tokenValue = cookieStore.get("refreshToken")?.value;
            refreshToken = tokenValue ? JSON.parse(tokenValue) : undefined;
        } catch (e) {
            console.error('Error parsing refresh token from server cookies:', e);
            refreshToken = undefined;
        }
    }

    if (!process.env.NEXT_PUBLIC_WIX_CLIENT_ID) {
        throw new Error("NEXT_PUBLIC_WIX_CLIENT_ID is not defined in environment variables");
    }

    const wixClient = createClient({
        modules: {
            products,
            collections,
            orders,
            members,
        },
        auth: OAuthStrategy({
            clientId: process.env.NEXT_PUBLIC_WIX_CLIENT_ID,
            tokens: {
                refreshToken: refreshToken || { value: "", expiresAt: Date.now(), role: TokenRole.NONE },
                accessToken: { value: "", expiresAt: Date.now() },
            },
        }),
    });

    return wixClient;
};
