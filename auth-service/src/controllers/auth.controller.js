import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import redis from '../config/redis.js';
import { publishEvent } from "../kafka/producer.js";


export const register = async (req, res) => {
  try {
    console.log("Register function call");
    const { name, email, password, phone } = req.body;
    console.log("email:", email);
    
    const userExists = await User.findOne({
      where: {
        email: email.toLowerCase().trim(),
      },
    });

    console.log("User exists:", userExists);

    if (userExists) {
      return res.status(400).json({
        message: "User already exists"
      });
    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const user = await User.create({
      email,
      password: hashedPassword,
      phone: phone || null
    });
    await publishEvent("user-events", {
        event: "USER_REGISTERED",
        userId: user.id,
        name: name
    });
    delete user.dataValues.password;
    delete user.dataValues.id;

    res.status(201).json(user);

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: error.message
    });
  }
};

export const login = async (req, res) => {
  try {

    const { email, password } = req.body;

    const user = await User.findOne({
      where: {
        email: email.toLowerCase().trim(),
      },
    });
    console.log("User found:", user);
    if (!user) {
      return res.status(401).json({
        message: "Invalid Credentials"
      });
    }

    const isMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid Credentials"
      });
    }
    let payload = {
      email: user.email,
      phone: user.phone,  
      role_id: user.role_id,
      email_is_verified: user.email_is_verified,
      status: user.status
    };

    const accessToken =
      jwt.sign(
        payload,
        process.env.JWT_SECRET,
        { expiresIn: "5h" }
      );

    const refreshToken =
      jwt.sign(
        payload,
        process.env.JWT_REFRESH_SECRET,
        { expiresIn: "7d" }
      );

    await redis.set(`user:login:${user.email}`, JSON.stringify(payload));
   
    res.json({
      accessToken,
      refreshToken
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


export const verifyToken = ( req, res) => {
  try {
    const token =
      req.headers.authorization
        ?.split(" ")[1];

    const decoded = jwt.verify( token, process.env.JWT_SECRET);

    res.json({
      valid: true,
      user: decoded
    });

  } catch {

    res.status(401).json({
      valid: false
    });
  }
};