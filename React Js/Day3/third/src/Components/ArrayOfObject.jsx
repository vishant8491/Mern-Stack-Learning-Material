export default function ArrayOfObjects() {
    let data = [
        {id : 1001, name : "Vishant", dsg : "Mern", salary : 200000, city : "Muzaffarnagar", State: "UP"},
        {id : 1002, name : "Vansh", dsg : "Mern", salary : 240000, city : "Muzaffarnagar", State: "UP"},
        {id : 1003, name : "Ravi", dsg : "Java", salary : 20000, city : "Muzaffarnagar", State: "UP"},
        {id : 1004, name : "Vivek", dsg : "Mern", salary : 100000, city : "Muzaffarnagar", State: "UP"},
        {id : 1005, name : "Vishu", dsg : "Mern", salary : 200000, city : "Muzaffarnagar", State: "UP"}
    ]
    return(
        <>
            <h1>Array Of Objects Examples</h1>
            <table border={2} cellPadding={10} cellSpacing={0}>
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Designation</th>
                    <th>Salary</th>
                    <th>City</th>
                    <th>State</th>
                </tr>
            </thead>
            <tbody>
                {
                    data.map((item, index) => {
                        // return <tr key = {item.id}>
                    return <tr key={index}>
                            <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>{item.dsg}</td>
                            <td>{item.salary}</td>
                            <td>{item.city}</td>
                            <td>{item.State}</td>
                        </tr>
                    })
                }
            </tbody>
            </table>
        </>
    )
}

