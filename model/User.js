import mongoose from "mongoose";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";

dotenv.config();

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        email: {    
            type: String,
            required: true,
            unique: true,
        },
        password: {
            type: String,
            required: true,
        },
        phone: {
            type: Number,
            required: true,
        },
        role: {
            type: String,
            enum: ["customer", "admin"],
            default: "customer",
        },
        isVerified: {
            type: Boolean,
            default: false,
        },
        tokens: [
            {
                token: {
                    type: String,
                    required: true,
                },
            },
        ],
    },
    {
        timestamps: true,
    },
);

userSchema.pre("save", async function () {
    const user = this;

    if (user.isModified("password")) {
        user.password = await bcrypt.hash(user.password, 8);
    }
});

userSchema.statics.findByCredentials = async function (email, password) {
    try {
        const user = await this.findOne({ email }); 

        if (!user) {
            throw new Error("invalid email or password");
        };

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            throw new Error("invalid email or password");
        };

        return user;
    }
    catch (error) {
        throw new Error(error.message);
    }   
};

userSchema.methods.generateAuthToken = async function () {
    try {   
        const user = this;
        const token = jwt.sign({ _id: user._id.toString() }, process.env.JWT_SECRET, { expiresIn: "1h" });
        user.tokens = user.tokens.concat({ token });
        await user.save();
        return token;
    } catch (error) {
        throw new Error(error.message);
    }
};

const User = mongoose.model("User", userSchema);

export default User;