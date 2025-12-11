import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import validator from "validator"

const loginUser = async (req,res) => {
    const {email,password} = req.body;
    try {
        if (!email || !password) {
            return res.status(400).json({success:false,message:"Email y contraseña son requeridos"})
        }

        const user = await userModel.findOne({email});

        if (!user) {
            return res.status(401).json({success:false,message:"Credenciales no válidas"})
        }

        const isMatch = await bcrypt.compare(password,user.password)

        if (!isMatch) {
            return res.status(401).json({success:false,message:"Credenciales no válidas"})
        }

        const token = createToken(user._id);
        res.json({success:true,token})

    } catch (error) {
        console.error("Error en login:", error);
        res.status(500).json({success:false,message:"Error del servidor"})
    }
}

const createToken = (id) => {
    return jwt.sign({id},process.env.JWT_SECRET, {expiresIn: '7d'})
}

const registerUser = async(req,res)=>{
    const {name,password,email} = req.body;
    try {
        if (!name || !email || !password) {
            return res.status(400).json({success:false,message:"Todos los campos son requeridos"})
        }

        const exists = await userModel.findOne({email});
        if (exists) {
            return res.status(409).json({success:false,message:"El usuario ya existe"})
        }

        if (!validator.isEmail(email)) {
            return res.status(400).json({success:false,message:"Introduzca una dirección de correo electrónico válida"})
        }

        if (password.length<8) {
            return res.status(400).json({success:false,message:"La contraseña debe tener al menos 8 caracteres"})
        }

        if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
            return res.status(400).json({success:false,message:"La contraseña debe contener mayúsculas, minúsculas y números"})
        }

        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password,salt);

        const newUser = new userModel({
            name:name,
            email:email,
            password:hashedPassword
        })

        const user = await newUser.save()
        const token = createToken(user._id)
        res.status(201).json({success:true,token})

    } catch (error) {
        console.error("Error en registro:", error);
        res.status(500).json({success:false,message:"Error del servidor"})
    }
}

export {loginUser, registerUser}