
export default function TableBody( { investments } ) {

    return(
        <tbody>
            {investments.map((investment) => (
                <tr key={investment.year}>
                    <td>{investment.year}</td>
                    <td>{investment.valueEndOfYear}</td>
                    <td>{investment.interest}</td>
                    <td>{investment.annualInvestment}</td>
                    <td>{investment.totalInterest}</td>
                </tr>
            ))}
        </tbody>
    )
}