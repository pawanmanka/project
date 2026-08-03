import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import redis from '../config/redis.js';
import { publishEvent } from "../kafka/producer.js";
import { successResponse, errorResponse } from "../utils/response.js";


export const register = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    const userExists = await User.findOne({
      where: {
        email: email.toLowerCase().trim(),
      },
    });
    if (userExists) {
      return errorResponse(res, {
        statusCode: 400,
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
    successResponse(res, {
      statusCode: 201,
      message: "User registered successfully",
      data: user
    });
  } catch (error) {
    errorResponse(res, {
      statusCode: 500,
      message: "Something went wrong",
      errors: error.message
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
      return errorResponse(res, {
        statusCode: 401,
        message: "Invalid Credentials"
      });
    }
    let payload = {
      id: user.id,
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
   
   
    return successResponse(res, {
      statusCode: 200,
      message: "Login successful",
      data: {
        accessToken,
        refreshToken
      }
    });

  } catch (error) {
    errorResponse(res, {
      statusCode: 500,
      message: "Something went wrong",
      errors: error.message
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