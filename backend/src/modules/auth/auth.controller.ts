import { Controller, Get, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

/**
 * AUTH CONTROLLER - CURRENTLY DISABLED
 * 
 * This controller handles authentication endpoints.
 * All endpoints currently return mock data / bypass auth.
 * 
 * To re-enable authentication:
 * 1. Implement proper JWT token generation
 * 2. Add password hashing and validation
 * 3. Remove mock responses
 */
@ApiTags('Auth')
@Controller('auth')
export class AuthController {
    /**
     * Login endpoint - BYPASSED
     * Always returns a mock successful response
     */
    @Post('login')
    @ApiOperation({ summary: 'Login (Currently bypassed - returns default admin)' })
    @ApiResponse({ status: 200, description: 'Returns mock admin user' })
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

        // ============================================
        // UNCOMMENT BELOW TO RE-ENABLE AUTH
        // ============================================
        /*
        const user = await this.authService.validateUser(body.email, body.password);
        if (!user) {
          throw new UnauthorizedException('Invalid credentials');
        }
        return this.authService.login(user);
        */
    }

    /**
     * Get current user - BYPASSED
     * Always returns the default admin user
     */
    @Get('me')
    @ApiOperation({ summary: 'Get current user (Returns default admin)' })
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
    @ApiOperation({ summary: 'Logout (No-op when auth is disabled)' })
    logout() {
        return {
            success: true,
            message: 'Logged out (auth is disabled)',
        };
    }
}
