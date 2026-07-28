import {useParams} from "react-router-dom";
import {useEffect,useState} from "react";

import {getCompany} from "../services/api";

import type {Company} from "../types/company";


const CompanyDetails=()=>{


const {symbol}=useParams();


const [company,setCompany]=useState<Company | null>(null);



useEffect(()=>{


const loadCompany=async()=>{


if(!symbol) return;


const data=await getCompany(symbol);


console.log(data);


setCompany(data.results);


};


loadCompany();


},[symbol]);




if(!company){

return <h2>Loading...</h2>;

}




return(

<div className="p-6">


<h1 className="text-4xl font-bold">

{company.name}

</h1>


<p className="mt-4">

Ticker: {company.ticker}

</p>


<p>

Exchange: {company.primary_exchange}

</p>


<p>

Market: {company.market}

</p>


</div>

);


};


export default CompanyDetails;