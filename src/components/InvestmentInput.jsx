import { useState } from "react";

export default function InvestmentInput({ label,value, onInvestmentChange }){

    // const [investment, setInvestment] = useState(0);
    const handleChange = (event) => {
        const newValue = +event.target.value;
        onInvestmentChange(newValue, label);
    }

    // console.log(investment);

    return (
        <p style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
            <label htmlFor={label}>{label}</label>
            <input type="number" id={label} value={value} onChange={handleChange}/>
        </p>
    )
}