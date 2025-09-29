import { jwtDecode } from "jwt-decode";

export interface TokenPayload {
    id: string;
    role: string;
    email: string;
    exp: number;
    iat: number;
    // Add more fields based on your JWT payload structure
}

export const decodeToken = (token: any): TokenPayload | null => {
    try {
        return jwtDecode<TokenPayload>(token);
    } catch (error) {
        console.error("Failed to decode token:", error);
        return null;
    }
};
