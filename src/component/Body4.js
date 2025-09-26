import { useState, useRef } from "react";

function Body4() {

    const [text, setText] = useState("");
    const textRef = useRef(); //uesRef 함수가 Ref 객체 생성 -> textRef에 저장

    function alertOnEvent () {
        if(text.length < 5) {
            alert(text + "는 5글자 이하입니다. 5글자 이상 입력해주세요.")
            textRef.current.focus();
        } else {
            alert(text);
            setText(""); // 텍스트 초기화
        }
        
    }
    function inputOnChange(e) {
        setText(e.target.value);
    }

    return (
        <div>
            <input ref={textRef} value={text} onChange={inputOnChange}/>
            <button onClick={alertOnEvent}>작성완료</button>
        </div>
    );
}
export default Body4;
