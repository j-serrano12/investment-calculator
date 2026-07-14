

export default function TableHeader({ headers }) {
    if (!headers) return null;

    return (
        <thead>
        <tr>
            {headers.map((header, index) => (
                <th key={index}>
                    {header}
                </th>
            ))}
        </tr>
        </thead>
    );
}