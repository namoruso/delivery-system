import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        if (!process.env.MONGODB_URI) {
            throw new Error("MONGODB_URI no está definida en las variables de entorno");
        }
        
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("✅ Base de datos conectada exitosamente");
    } catch (error) {
        console.error("❌ Error al conectar a la base de datos:", error.message);
        process.exit(1);
    }
}