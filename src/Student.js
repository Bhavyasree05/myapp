export function Student(props) {
    return (
        <div>
            <table className="table">
                <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Course</th>
                </tr>
                <tr>
                    <td>{props.id}</td>
                    <td>{props.name}</td>
                    <td>{props.course}</td>
                </tr>
            </table>
        </div>
    );
}