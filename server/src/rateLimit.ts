import { rateLimit } from "express-rate-limit"

// Limites par adresse IP contre le spam et les abus (formulaires, connexion, chatbot)
const limiter = (windowMinutes: number, limit: number, error: string) =>
    rateLimit({
        windowMs: windowMinutes * 60 * 1000,
        limit,
        standardHeaders: "draft-8",
        legacyHeaders: false,
        message: { error },
    })

export const contactLimiter = limiter(60, 5, "Trop de messages envoyés. Réessayez dans une heure.")
export const authLimiter = limiter(15, 10, "Trop de tentatives. Réessayez dans 15 minutes.")
export const chatLimiter = limiter(15, 30, "Trop de messages envoyés à l'assistant. Réessayez dans quelques minutes.")
