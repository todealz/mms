import { Controller, Get, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';

/**
 * AUTH CONTROLLER - CURRENTLY DISABLED (Development Mode)
 * 
 * This controller handles authentication endpoints.
 * All endpoints currently bypass authentication for development purposes.
 * 
 * To re-enable authentication:
 * 1. Implement proper JWT token generation in AuthService
 * 2. Add password hashing and validation
 * 3. Uncomment the guards in main.ts
 */
@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
    /**
     * Login endpoint - BYPASSED
     * Always returns a mock successful response
     */
    @Post('login')
    @ApiOperation({
        summary: '🚧 Login to the system (DISABLED - Development Mode)',
        description: `
**⚠️ This endpoint is currently bypassed for development.**

When enabled, this endpoint authenticates a user and returns a JWT token.
Currently, it always returns a mock admin user without validating credentials.

**Normal behavior (when enabled):**
- Validates email and password
- Returns a JWT token for subsequent requests
- Sets user session
        `
    })
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                email: { type: 'string', example: 'admin@example.com', description: 'User email address' },
                password: { type: 'string', example: 'password123', description: 'User password' },
            },
            required: ['email', 'password'],
        },
    })
    @ApiResponse({ status: 200, description: 'Returns mock admin user (auth disabled)' })
    async login(@Body() body: { email: string; password: string }) {
        // ============================================
        // AUTH DISABLED - Return mock admin user
        // ============================================
        return {
            success: true,
            message: 'Auth is disabled. Using default admin user.',
            user: {
                id: 'temp-admin-id',
                name: 'TemporaryUser',
                email: 'admin@temp.local',
                role: 'ADMIN',
            },
            token: 'mock-jwt-token-auth-disabled',
        };
    }

    /**
     * Get current user - BYPASSED
     * Always returns the default admin user
     */
    @Get('me')
    @ApiOperation({
        summary: '🚧 Get current logged-in user (DISABLED - Development Mode)',
        description: `
**⚠️ This endpoint is currently bypassed for development.**

Returns the currently authenticated user's profile.
When auth is disabled, it always returns the default admin user.
        `
    })
    @ApiResponse({ status: 200, description: 'Returns current user profile' })
    getCurrentUser() {
        return {
            id: 'temp-admin-id',
            name: 'TemporaryUser',
            email: 'admin@temp.local',
            role: 'ADMIN',
        };
    }

    /**
     * Logout endpoint - BYPASSED
     * Just returns success
     */
    @Post('logout')
    @ApiOperation({
        summary: '🚧 Logout from the system (DISABLED - Development Mode)',
        description: `
**⚠️ This endpoint is a no-op when auth is disabled.**

When enabled, this endpoint invalidates the user's session and JWT token.
        `
    })
    @ApiResponse({ status: 200, description: 'Logout successful' })
    logout() {
        return {
            success: true,
            message: 'Logged out (auth is disabled)',
        };
    }
}
