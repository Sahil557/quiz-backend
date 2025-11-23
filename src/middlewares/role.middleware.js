export const allowRoles = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role))
            return res.status(422).json({ sucess: false, message: "Question can only add by admin" });

        next();
    };
};
