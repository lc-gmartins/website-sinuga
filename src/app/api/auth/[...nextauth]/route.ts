import { handlers } from "@/lib/auth";

// Route handler do NextAuth v5
// Expõe os endpoints: GET /api/auth/* e POST /api/auth/*
export const { GET, POST } = handlers;
