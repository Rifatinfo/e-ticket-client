import { ResponseCookie } from "next/dist/compiled/@edge-runtime/cookies";
import { cookies } from "next/headers";

export const getAuthCookieOptions = (
    options: Partial<ResponseCookie> = {}
): Partial<ResponseCookie> => {
    const secure = process.env.NODE_ENV === "production";
    const sameSite = secure ? options.sameSite || "none" : "lax";

    return {
        ...options,
        secure,
        httpOnly: true,
        sameSite,
        path: options.path || "/",
    };
};

export const setCookie = async (key: string, value: string, options: Partial<ResponseCookie>) => {
    const cookieStore = await cookies();
    cookieStore.set(key, value, options);
}

export const getCookie = async (key: string) => {
    const cookieStore = await cookies();
    return cookieStore.get(key)?.value || null;
}

export const deleteCookie = async (key: string) => {
    const cookieStore = await cookies();
    cookieStore.delete(key);
}
