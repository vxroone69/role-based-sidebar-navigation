export type userRole = "admin" | "validator" | "viewer";

//mock role for dev
//todo: replace with actual role from auth

export function getUserRole(): userRole {
    return "admin";
}
