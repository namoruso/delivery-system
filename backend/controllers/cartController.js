import userModel from "../models/userModel.js"

const addtoCart = async (req,res) => {
    try {
        if (!req.body.itemId) {
            return res.status(400).json({success:false,message:"ID del artículo es requerido"})
        }

        let userData = await userModel.findById(req.body.userId);
        if (!userData) {
            return res.status(404).json({success:false,message:"Usuario no encontrado"})
        }

        let cartData = await userData.cartData;
        if (!cartData[req.body.itemId]) {
            cartData[req.body.itemId] = 1
        }
        else{
            cartData[req.body.itemId] += 1
        }
        await userModel.findByIdAndUpdate(req.body.userId,{cartData});
        res.json({success:true, message:"Añadido al carrito"})
    } catch (error) {
        console.error("Error al agregar al carrito:", error);
        res.status(500).json({success:false,message:"Error del servidor"})
    }
}

const removeFromCart = async (req,res) => {
    try {
        if (!req.body.itemId) {
            return res.status(400).json({success:false,message:"ID del artículo es requerido"})
        }

        let userData = await userModel.findById(req.body.userId);
        if (!userData) {
            return res.status(404).json({success:false,message:"Usuario no encontrado"})
        }

        let cartData = await userData.cartData;
        if (cartData[req.body.itemId]>0) {
            cartData[req.body.itemId] -= 1;
        }
        await userModel.findByIdAndUpdate(req.body.userId,{cartData});
        res.json({success:true,message:"Eliminado del carrito"})
    } catch (error) {
        console.error("Error al eliminar del carrito:", error);
        res.status(500).json({success:false,message:"Error del servidor"})
    }
}

const getCart = async (req,res) => {
    try {
        let userData = await userModel.findById(req.body.userId);
        if (!userData) {
            return res.status(404).json({success:false,message:"Usuario no encontrado"})
        }
        let cartData = await userData.cartData;
        res.json({success:true,cartData})
    } catch (error) {
        console.error("Error al obtener carrito:", error);
        res.status(500).json({success:false,message:"Error del servidor"})
    }
}

export {addtoCart,removeFromCart,getCart}