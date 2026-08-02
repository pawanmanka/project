import axios from "axios";
import redis from '../config/redis.js';
export const getProfile = async (
  req,
  res
) => {
console.log(req.user);
  try {
    let redisUser = await redis.get(`user:login:${req.user.email}`);
    redisUser = JSON.parse(redisUser);

    res.json({
      success: true,
      user:redisUser
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};