import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
    const token = req.headers.authorization;
    if (!token)
        // console.log("token========", req.headers.authorization, "ajsbdabsjdbaj", token);
        return res.status(401).json({ message: "Access token required" });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (e) {
        return res.status(401).json({ message: "Invalid token" });
    }
};
