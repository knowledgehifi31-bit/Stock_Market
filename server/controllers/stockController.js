import {
  searchStock,
  getQuote,
  getCompanyOverview,
  getChartData,
} from "../services/polygon.js";


// ===============================
// Search Stocks
// ===============================

export const search = async (req, res) => {

  try {

    const keyword = req.query.keyword;


    if (!keyword) {
      return res.status(400).json({
        error: "keyword query parameter is required",
      });
    }


    const data = await searchStock(keyword);


    res.json(data);


  } catch (error) {

    console.error(
      error.response?.data || error.message
    );


    res.status(500).json({
      error:
        error.response?.data ||
        error.message
    });

  }

};




// ===============================
// Previous Close Price
// ===============================

export const quote = async (req, res) => {

  try {


    const symbol = req.params.symbol;


    const data = await getQuote(symbol);


    res.json(data);



  } catch(error) {


    console.error(
      error.response?.data || error.message
    );


    res.status(500).json({
      error:
        error.response?.data ||
        error.message
    });


  }

};




// ===============================
// Company Details
// ===============================

export const company = async (req,res)=>{


  try {


    const symbol = req.params.symbol;


    const data = await getCompanyOverview(symbol);


    res.json(data);



  } catch(error){


    console.error(
      error.response?.data || error.message
    );


    res.status(500).json({
      error:
        error.response?.data ||
        error.message
    });


  }

};




// ===============================
// Historical Chart Data
// ===============================

export const chart = async(req,res)=>{


  try {


    const symbol = req.params.symbol;


    const data = await getChartData(symbol);



    // data is already an array
    // because polygon.js returns response.data.results

    res.json(data);



  } catch(error){


    console.error(
      error.response?.data || error.message
    );


    res.status(500).json({
      error:
        error.response?.data ||
        error.message
    });


  }

};