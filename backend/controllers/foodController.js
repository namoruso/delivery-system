import express from 'express'
import foodModel from "../models/foodModel.js";
import fs from 'fs'

const addFood = async (req,res) => {
    try {
        if (!req.body.name || !req.body.description || !req.body.price || !req.body.category) {
            return res.status(400).json({success:false,message:"Todos los campos son requeridos"})
        }

        if (!req.file) {
            return res.status(400).json({success:false,message:"La imagen es requerida"})
        }

        const price = parseFloat(req.body.price);
        if (isNaN(price) || price <= 0) {
            return res.status(400).json({success:false,message:"El precio debe ser un número positivo"})
        }

        let image_filename = `${req.file.filename}`;

        const food = new foodModel({
            name:req.body.name,
            description:req.body.description,
            price:price,
            category:req.body.category,
            image:image_filename
        })
        
        await food.save();
        res.status(201).json({success:true,message:"Alimento agregado exitosamente"})
    } catch (error) {
        console.error("Error al agregar alimento:", error);
        res.status(500).json({success:false,message:"Error del servidor"})
    }
}

const listFood = async (req,res) => {
    try {
        const foods = await foodModel.find({});
        res.json({success:true,data:foods})
    } catch (error) {
        console.error("Error al listar alimentos:", error);
        res.status(500).json({success:false,message:"Error del servidor"})
    }
}

const removeFood = async (req,res) => {
    try {
        if (!req.body.id) {
            return res.status(400).json({success:false,message:"ID es requerido"})
        }

        const food = await foodModel.findById(req.body.id);
        
        if (!food) {
            return res.status(404).json({success:false,message:"Alimento no encontrado"})
        }

        fs.unlink(`uploads/${food.image}`,(err)=>{
            if (err) console.error("Error al eliminar imagen:", err);
        })

        await foodModel.findByIdAndDelete(req.body.id);
        res.json({success:true,message:"Alimento eliminado exitosamente"})
    } catch (error) {
        console.error("Error al eliminar alimento:", error);
        res.status(500).json({success:false,message:"Error del servidor"})
    }
}

export {addFood,listFood,removeFood}