import { createHash, timingSafeEqual } from 'crypto';
import type { NextFunction, Request, Response } from 'express';

const digest = (value: string) => createHash('sha256').update(value).digest();

// Protects routes that change data. Send the key in the x-api-key header.
// If ADMIN_API_KEY is not set on the server, these routes stay closed.
export function requireApiKey(req: Request, res: Response, next: NextFunction) {
    const expected = process.env.ADMIN_API_KEY;
    if (!expected) {
        return res.status(503).json({ error: 'Editing is disabled: ADMIN_API_KEY is not set.' });
    }

    const provided = req.get('x-api-key');
    if (!provided || !timingSafeEqual(digest(provided), digest(expected))) {
        return res.status(401).json({ error: 'Missing or invalid API key.' });
    }

    next();
}
