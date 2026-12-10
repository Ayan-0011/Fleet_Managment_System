const jwt = require('jsonwebtoken');
const UserModel = require('../Model/UserModel');


const protect = async (req, res, next) => {
    try {

        // 1) pehle cookie se token lo
        let token = req.cookies?.token;

        // 2) cookie na mile (cross-site block ho gayi) to Authorization header se lo
        if (!token && req.headers.authorization?.startsWith("Bearer ")) {
            token = req.headers.authorization.split(" ")[1];
        }

        if (!token) {
            return res.status(401).json({
                message: "Please Login fisrt"
            });
        }

        // jwt verify
        const decode = jwt.verify(token, process.env.JWT_SECRET);

        //db se user lana 
        const user = await UserModel.findById(decode.id).select("-password");

        if (!user) {
            return res.status(401).json({
                message: "User Not found"
            });
        }

        //req me user attach karna 
        req.user = user;

        //next middleware or controller chalana without next() yaha pr ruk jaayega
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid Token"
        });
    }
}


module.exports = protect;