import jwt from 'jsonwebtoken'

const authMiddleware = async (req,res,next) => {
    const {token} = req.headers;
    if (!token) {
        return res.status(401).json({success:false,message:"No autorizado - Token requerido"})
    }
    try {
        const token_decode = jwt.verify(token,process.env.JWT_SECRET);
        req.body.userId = token_decode.id;
        next();
    } catch (error) {
        console.error("Error en autenticación:", error.message);
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({success:false,message:"Token expirado"})
        }
        res.status(401).json({success:false,message:"Token inválido"})
    }
}

export default authMiddleware;