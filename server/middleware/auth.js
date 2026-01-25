// RBAC RoleBasedAccessControl to prevent users from sending requests to "Admin-only" routes

exports.isAdmin = (req, res, next) => {
    // check user session
    if (!req.session || !req.session.userId) {
        return res.status(401).send('Authentication required');
    }
    // check user Admin privellages 
    if (req.session.role !== 'admin') {
        return res.status(403).send('Access denied: Admins only');
    }
    next();
}