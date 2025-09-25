import React from 'react';
import {useState} from 'react';

const Body = ({name, age, favorList =[], children}) => { // Header 컴포넌트
    console.log(children); // ChildComp

    function handleOnClick() {
        alert("알림창");
    }
    function handleOnClick2(e) {
        console.log(e.target.name);
        alert(e.target.name);
    }

    // useState는 React Library에서 불러옴
    // [state값(상태값), state 업데이트 함수(setter)] = useState(state 초기값)
    const [count, setCount] = useState(0);
    function onIncrease() {
        setCount(count+1);
    }

    let countTest = 0;
    function onIncrease2() {
        countTest++;
        console.log("countTest : "+countTest);
    }
    // console에 찍힌 값은 올라가나, countTest의 값을 업데이트해서 보여주지 않으니 계속 0으로 보임.


    const number = 1;
    const number1 = 10;
    const number2 = 20;
    const strA = "Hello ";
    const strB = "World";
    const bool1 = true; // true,false는 출력이 안됨, 굳이 찍겠다면 String으로 형변환을 해줘야함
    const bool2 = false;
    const obj1 = {
    name : "홍길동",
    age : 27
    };
//   console.log(props);

//   const {name, age, favorList} = props; // 구조 분해 할당
//   console.log(name, age, favorList);

    return (
        <React.Fragment>
            <div className="test">
            <h1>우리 회사는 세계 제일의 제약 회사입니다</h1>
            </div>
            <h2>{number}</h2>
            <h3>{number1 + number2}</h3>
            <h3>{strA + strB}</h3>
            <h3>{bool1}</h3>
            <h3>{String(bool2)}</h3>
            <h3>이름 : {obj1.name}</h3>
            <h3>나이 : {obj1.age}</h3>
            <h3>
            {number}는 {number % 2 === 0 ? "짝수" : "홀수"} 입니다.
            </h3>
            <div>전달받은 props : name = {name}, age = {age}</div>
            <div>내가 좋아하는 음식의 갯수는 {favorList.length}개 입니다.</div>
            <div>{children}</div>
            
            <button onClick={handleOnClick}>클릭</button>
            <button name="버튼1" onClick={handleOnClick2}>버튼1</button>
            <button name="버튼2" onClick={handleOnClick2}>버튼2</button>

            <br></br>

            <div>count : {count}</div>
            <button onClick={onIncrease}>+</button>

            <br></br>

            <div>countTest : {countTest}</div>
            <button onClick={onIncrease2}>+</button>

        </React.Fragment>
    );
}

export default Body;