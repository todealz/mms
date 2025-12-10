import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';

/**
 * AUTH MODULE - CURRENTLY DISABLED
 * 
 * This module provides authentication functionality.
 * Currently all auth is bypassed.
 * 
 * To re-enable:
 * 1. Add JwtModule configuration
 * 2. Add AuthService with proper validation
 * 3. Configure passport strategies
 * 
 * Example (commented):
 * imports: [
 *   JwtModule.register({
 *     secret: process.env.JWT_SECRET,
 *     signOptions: { expiresIn: '7d' },
 *   }),
 *   PassportModule,
 * ],
 * providers: [AuthService, JwtStrategy],
 */
@Module({
    controllers: [AuthController],
    providers: [],
    exports: [],
})
export class AuthModule { }
