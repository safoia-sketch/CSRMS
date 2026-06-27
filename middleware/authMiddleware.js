export const isAuthenticated = (req, res, next) => {
    if (!req.session.user) {
        return res.redirect("/login");
    }

    next();
};

export const allowRoles = (...roles) => {
    return (req, res, next) => {

        console.log("Session User:", req.session.user);
        console.log("Allowed Roles:", roles);

        if (!req.session.user) {
            return res.redirect("/login");
        }

        if (!roles.includes(req.session.user.role)) {
            return res.status(403).send("Access denied");
        }

        next();
    };
};


// export const isAuthenticated = (req, res, next) => {
//     if (req.session.user) {
//         return next();
//     }

//     res.redirect("/login");
// };

// export const allowRoles = (...roles) => {
//     return (req, res, next) => {
//         if (!req.session.user) {
//             return res.redirect("/login");
//         }

//         if (!roles.includes(req.session.user.role)) {
//             return res.status(403).send("Access denied");
//         }

//         next();
//     };
// };