import React from 'react';

const Body = (props) => { // Header 컴포넌트
  const number = 1;
  const number1 = 10;
  const number2 = 20;
  const strA = "Hello ";
  const strB = "World";
  const bool1 = true; // 출력이 안됨, 굳이 찍겠다면 String으로 형변환을 해줘야함
  const bool2 = false;
  const obj1 = {
    name : "홍길동",
    age : 27
  };
  console.log(props);

  const {name, age} = props; // 구조 분해 할당
  console.log(name, age);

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
      <button></button>
    </React.Fragment>
  );
}

export default Body;