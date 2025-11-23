import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor() {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: 'MI CODIGO SECRETO', // ← Mismo secreto que en auth.module.ts
        });
    }
    
    async validate(payload: any) {
        // Se ajusta al payload que estás generando actualmente
        return { 
            userId: payload.id,     // ← de tu payload { id: 1 }
            email: payload.email,   // ← de tu payload { email: "admin@gmail.com" }
        };
    }
}