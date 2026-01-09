import { calculateEmi } from "../../utils/calculateEmi";
import { generateYearlyEmiData } from "../../utils/generateYearlyEmiData";
import { Button } from "../components/buttons/Button";
import EmiResult from "../components/EmiResult";
import AmountControl from "../components/inputs/AmountControl";

import { useState, useEffect } from "react";
import YearlyEmiBarChart from "../components/YearlyEmiBarChart";
import {type YearlyEmiData } from "../../utils/generateYearlyEmiData";
export const EmiCalculator = () => {
  const [amount, setAmount] = useState(100000);
  const [interest, setInterest] = useState(8.5);
  const [tenure, setTenure] = useState(12);
  const [emi, setEmi] = useState<number|null>(null);
  const [total, setTotal] = useState<number|any>(null);
  const [yearlyData, setYearlyData] = useState<YearlyEmiData[]>([]);

useEffect(()=>{
   const result = calculateEmi(amount, interest, tenure);
    setEmi(result);
    const totalPayable = result*tenure;
    setTotal(totalPayable);
    const yearlyData = generateYearlyEmiData( amount, interest, tenure, result); 
    setYearlyData(yearlyData);

},[])

  const handleCalculate = () => {
    const result = calculateEmi(amount, interest, tenure);
    setEmi(result);
    const totalPayable = result*tenure;
    setTotal(totalPayable);
    const yearlyData = generateYearlyEmiData( amount, interest, tenure, result); 
    setYearlyData(yearlyData);

  }


  return (

    <div className="@container">
      <div className="grid grid-cols-1 @3xl:grid-cols-2 gap-7">
        <div className="grid gap-7">
        <AmountControl
          label="Loan Amount"
          value={amount}
          min={50000}
          max={10000000}
          step={10000}
          onChange={setAmount}
        />

        <AmountControl
          label="Interest Rate (%)"
          value={interest}
          min={5}
          max={30}
          step={0.25}
          unit= "%"
          onChange={setInterest}
        />

        <AmountControl
          label="Tenure (Months)"
          value={tenure}
          min={12}
          max={300}
          step={1}
          unit= "Months"
          onChange={setTenure}
        />
   
        <Button onClick={handleCalculate}>Calculate EMI</Button>
      </div>

     
       {emi !== null && <EmiResult emi={emi} totalpayable= {total} principle={amount}/>}

      </div>

      <div className="mt-20 text-center">
         {yearlyData.length > 0 && (
  <>
    <h2 className="text-4xl font-extrabold tracking-tight">Year-wise EMI Breakdown</h2>
    <YearlyEmiBarChart data={yearlyData} />
  </>
)}
      </div>
    </div>
  );
};
