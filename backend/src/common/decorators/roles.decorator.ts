import { SetMetadata } from '@nestjs/common';
import { Role } from '@prisma/client';
import { ROLES_KEY } from '../guards/auth.guard';

/**
 * Roles decorator for role-based access control
 * 
 * Currently non-functional as auth is disabled.
 * When auth is re-enabled, use like:
 * 
 * @Roles(Role.ADMIN)
 * @UseGuards(JwtAuthGuard, RolesGuard)
 */
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
