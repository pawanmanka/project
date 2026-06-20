import axios from "axios";

export const getProfile = async (
  req,
  res
) => {

  try {

    const token =
      req.headers.authorization;

    const response =
      await axios.post(
        `${process.env.AUTH_SERVICE_URL}/api/auth/verify`,
        {},
        {
          headers: {
            Authorization: token
          }
        }
      );

    const user =
      response.data.user;

    res.json({
      success: true,
      user
    });

  } catch (err) {

    res.status(401).json({
      success: false,
      message: "Unauthorized"
    });
  }
};