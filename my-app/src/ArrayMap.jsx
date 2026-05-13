function Mapping(){

    const fruits = ["apple", "banana", "litchi"]
    return (
        <div>
            <h2>Fruit List</h2>
            <ul>
                {fruits.map((fr, indx) => (
                    <li>{indx} - {fr}</li>
                ))}
            </ul>
        </div>
    )
}

export default Mapping