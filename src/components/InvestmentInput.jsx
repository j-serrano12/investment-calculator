import { useState } from "react";

export default function InvestmentInput({ label }){

    const [investment, setInvestment] = useState(0);
   //  const [isEdited, setIsEdited] = useState(false);

    const handleChange = (event) => setInvestment(event.target.value);

    // console.log(investment);

    return (
        <p style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
            <label htmlFor={label}>{label}</label>
            <input type="number" id={label} value={investment} onChange={handleChange}/>
        </p>
    )
}