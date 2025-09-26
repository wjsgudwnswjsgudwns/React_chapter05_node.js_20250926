import { useState } from "react";

function Viewer({number}) { // Body3 컴포넌트의 하위 컴포넌트 -> props 전달 -> state 변수 전달
    return (
        <div>
            {number % 2 === 0 ? "짝수" : "홀수"}
        </div>
    );
}

function Viewer2() { 
    console.log("뷰어2 컴포넌트 업데이트")
    return (
        <div>
            <hr></hr>
            Viewer2 컴포넌트입니다
            <hr></hr>
        </div>
    );
}

function Body3() {
    const [number, setNumber] = useState(0); // number를 state 변수로 선언

    function plus () {
        setNumber(number+1);
    }
    function minus () {
        setNumber(number-1);
    }

    return (
        <div>
            <h1>{number}</h1>
            <Viewer number={number} />
            <Viewer2></Viewer2>
            <div>
                <button onClick={plus}>+</button>
                <button onClick={minus}>-</button>
            </div>
        </div>
    );
}
export default Body3;
