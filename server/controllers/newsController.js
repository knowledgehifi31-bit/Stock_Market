import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const API_KEY = process.env.POLYGON_API_KEY;

export const getMarketNews = async (req, res) => {
  try {
    const response = await axios.get(
      "https://api.polygon.io/v2/reference/news",
      {
        params: {
          limit: 20,
          apiKey: API_KEY,
        },
      }
    );

    res.json(response.data);
  } catch (error) {
    console.error(error.response?.data || error.message);

    res.status(500).json({
      error: "Unable to fetch news",
    });
  }
};