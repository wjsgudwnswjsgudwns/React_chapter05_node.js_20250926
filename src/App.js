import './App.css';
import Header from './component/Header'
import Footer from './component/Footer'
// import Body from './component/Body'
// import Body2 from './component/Body2'
// import Join from './component/Join'
// import Body3 from './component/Body3'
import Body4 from './component/Body4'
import "./component/Body.css"

// function ChildComp() { // body component에 전달할 component
//   return <div>child component</div>
// }

function App() {
  // const name = "홍길동";
  // const age = 99;

// const BodyProps = {
//   name : "홍길동",
//   age : 99,
//   favorList : ["파스타", "빵", "떡볶이"]
// };

  return (
    <div className="App">
        <Header />
        {/* <Body name={name} age={age}/> 보낼 정보가 많으면 불편*/}
        {/* <Body {...BodyProps}>
          <ChildComp />
        </Body> */}
        {/* <Body2></Body2> */}
        {/* <Join></Join> */}
          {/* <Body3></Body3> */}
          <Body4></Body4>
        <Footer />
    </div>
  );
}

export default App;

