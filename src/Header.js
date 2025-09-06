import './Header.css'
export function Header() {
  const f1=()=>
  {
    alert("hi")
  }
  return (
    <div className='header'>
        <h1>Header</h1>
        <img className='img1' src="bird.jpg" alt="Image cannot be loaded"/>
        <button onClick={f1}>Click Me</button>  
    </div>
  );
}