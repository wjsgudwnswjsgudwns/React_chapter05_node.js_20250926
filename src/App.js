import './App.css';
import Header from './component/Header'
import Footer from './component/Footer'
import Body from './component/Body'
import "./component/Body.css"

function App() {
  // const name = "홍길동";
  // const age = 99;

const BodyProps = {
  name : "홍길동",
  age : 99
};

  return (
    <div className="App">
        <Header />
        {/* <Body name={name} age={age}/> 보낼 정보가 많으면 불편*/}
        <Body {...BodyProps}/>
        <Footer />
    </div>
  );
}

export default App;
