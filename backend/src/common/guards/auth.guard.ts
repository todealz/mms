import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Role } from '@prisma/client';

export const ROLES_KEY = 'roles';

/**
 * AUTH GUARD - CURRENTLY DISABLED
 * 
 * This guard is kept for future authentication implementation.
 * When auth is re-enabled:
 * 1. Uncomment the validation logic below
 * 2. Add JWT validation
 * 3. Apply @UseGuards(JwtAuthGuard, RolesGuard) to protected routes
 */
@Injectable()
export class RolesGuard implements CanActivate {
    constructor(private reflector: Reflector) { }

    canActivate(context: ExecutionContext): boolean {
        // ============================================
        // AUTH DISABLED - Always allow access
        // ============================================
        return true;

        // ============================================
        // UNCOMMENT BELOW TO RE-ENABLE AUTH
        // ============================================
        /*
        const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
          context.getHandler(),
          context.getClass(),
        ]);
    
        if (!requiredRoles) {
          return true;
        }
    
        const { user } = context.switchToHttp().getRequest();
        
        if (!user) {
          return false;
        }
    
        return requiredRoles.some((role) => user.role === role);
        */
    }
}

/**
 * JWT AUTH GUARD - CURRENTLY DISABLED
 * 
 * Placeholder for JWT authentication guard.
 * Will validate JWT tokens when auth is re-enabled.
 */
@Injectable()
export class JwtAuthGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
        // ============================================
        // AUTH DISABLED - Always allow access
        // Inject default user for compatibility
        // ============================================
        const request = context.switchToHttp().getRequest();

        // Set default admin user
        request.user = {
            id: 'temp-admin-id',
            name: 'TemporaryUser',
            email: 'admin@temp.local',
            role: 'ADMIN',
        };

        return true;

        // ============================================
        // UNCOMMENT BELOW TO RE-ENABLE JWT AUTH
        // ============================================
        /*
        const request = context.switchToHttp().getRequest();
        const token = this.extractTokenFromHeader(request);
        
        if (!token) {
          throw new UnauthorizedException();
        }
        
        try {
          const payload = await this.jwtService.verifyAsync(token, {
            secret: process.env.JWT_SECRET,
          });
          request.user = payload;
        } catch {
          throw new UnauthorizedException();
        }
        
        return true;
        */
    }

    /*
    private extractTokenFromHeader(request: Request): string | undefined {
      const [type, token] = request.headers.authorization?.split(' ') ?? [];
      return type === 'Bearer' ? token : undefined;
    }
    */
}
