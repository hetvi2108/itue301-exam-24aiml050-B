/**
 * Role-based Authorization Middleware
 * Checks if the authenticated user has one of the allowed roles
 * Returns 403 if user role is not permitted
 *
 * Usage: authorize('doctor', 'admin')
 */
const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    // Check if user is attached (authGuard should run before this)
    if (!req.user || !req.user.role) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required.'
      });
    }

    // Check if user role is in allowed roles
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Access forbidden. You do not have permission to access this resource.'
      });
    }

    next();
  };
};

export default authorize;
