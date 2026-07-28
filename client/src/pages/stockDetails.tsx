import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Loader from "../components/Loader";
import Chart from "../components/Chart";

import { getQuote, getChartData } from "../services/api";

import type { QuoteData } from "../types/quote";
import type { ChartData } from "../types/chart";


const StockDetails = () => {


const { symbol } = useParams();

const navigate = useNavigate();



const [quote,setQuote] = useState<QuoteData | null>(null);

const [chartData,setChartData] = useState<ChartData[]>([]);

const [loading,setLoading] = useState(true);



useEffect(()=>{


const fetchData = async()=>{


if(!symbol){

setLoading(false);

return;

}



try{


// =====================
// Quote
// =====================

const quoteResponse = await getQuote(symbol);



if(
quoteResponse.results &&
quoteResponse.results.length > 0
){

setQuote(
quoteResponse.results[0]
);

}




// =====================
// Chart
// =====================

const chartResponse = await getChartData(symbol);



console.log(
"Chart Response:",
chartResponse
);



if(Array.isArray(chartResponse)){

setChartData(chartResponse);

}
else{

setChartData([]);

}



}
catch(error){

console.error(error);

}

finally{

setLoading(false);

}


};



fetchData();



},[symbol]);





if(loading){

return <Loader/>;

}




if(!quote){

return (

<div className="p-6">

<h1 className="text-3xl font-bold">

Stock Not Found

</h1>

</div>

);

}




return (

<div className="p-6">


<h1 className="text-4xl font-bold mb-8">

{symbol} Stock Details

</h1>




<div className="grid md:grid-cols-2 gap-6">


<div className="bg-white rounded-xl shadow-lg p-6">


<h2 className="text-2xl font-semibold mb-5">

Market Summary

</h2>


<div className="space-y-3">


<p>
<strong>Open :</strong> ${quote.o}
</p>


<p>
<strong>High :</strong> ${quote.h}
</p>


<p>
<strong>Low :</strong> ${quote.l}
</p>


<p>
<strong>Close :</strong> ${quote.c}
</p>


<p>
<strong>Volume :</strong> {quote.v.toLocaleString()}
</p>


</div>


</div>




<div className="bg-white rounded-xl shadow-lg p-6 flex flex-col justify-center">


<button

onClick={()=>navigate(`/company/${symbol}`)}

className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition"

>

View Company Details

</button>


</div>


</div>





<div className="mt-8">

<Chart data={chartData}/>

</div>



</div>


);


};


export default StockDetails;