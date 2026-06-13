// function App(props) {
//   console.log(props);
  
//   return (
//     <h1 style={
//       {
//         backgroundColor: props.color
//       }
//     }>{props.a} + {props.b} = {props.a+props.b}</h1>
//   )
// }
// export default App;

import Card from "./Card";

function App() {
  return (
    <div className="container mt-4">
      <div className="row">
        <Card />
        <Card />
        <Card />
      </div>
    </div>
  );
}

export default App;
