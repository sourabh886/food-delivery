import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect("mongodb+srv://sourabhr035:9045872581@cluster0.me07x.mongodb.net/FoodDelivery", {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("DB Connected");
    } catch (error) {
        console.error("MongoDB Connection Error:", error);
    }
};
