import axios from "axios";
import redis from '../config/redis.js';
import UserProfile from "../models/UserProfile.js";
export const getProfile = async (
  req,
  res
) => {
console.log(req.user);
  try {
    let redisUser = await redis.get(`user:login:${req.user.email}`);
    redisUser = JSON.parse(redisUser);
    const userExists = await UserProfile.findOne({
          where: {
            user_id: req.user.id
          },
          attributes: ["name", "profile_picture"],
          raw: true,
        });
    delete redisUser.id;
    res.json({
      success: true,
      data:{...userExists, ...redisUser}
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};