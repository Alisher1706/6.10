interface TokenPayload {
    id: number;
    username: string;
    email: string;
    role?: string;
}
declare const accessToken: (payload: TokenPayload) => string;
declare const refreshToken: (payload: TokenPayload) => string;
export { accessToken, refreshToken };
//# sourceMappingURL=token-generator.d.ts.map