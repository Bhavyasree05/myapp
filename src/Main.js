import './Main.css'
export function Main(props) {
    return (
        <div className="main">
            <h3>{props.name}</h3>
            <h3>{props.age}</h3>
        </div>
    );
}