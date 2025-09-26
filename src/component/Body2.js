import {useState} from 'react';

function Body2() {
    const[count, setCount] = useState(0);

    function onIncrease() {
        setCount(count+1);
    }
    function inputOnChange(e) {
        setText(e.target.value); // 유저가 입력한 값을 출력
    }

    const[text, setText] = useState("");    

    function dateOnChange(e) {
        setDate(e.target.value);
    }

    const[date, setDate] = useState("");

    function fruitOnChange(e) {
        setfruit(e.target.value);
    }

    const[fruit, setfruit] = useState("");


    function textareaOnChange(e) {
        settextarea(e.target.value);
        setOutputText("글입력중");
    }

    const[textarea, settextarea] = useState("");
    const[outputText, setOutputText] = useState("");

    return (
        <div>
            <hr></hr>
            <h2>Body2</h2>
            <div>{count}</div>
            <button onClick={onIncrease}>+</button>
            <br></br>
            <hr></hr>
            <input onChange={inputOnChange} value={text} />
            <div>input에 입력된 값 : {text}</div>
            <br></br>
            <hr></hr>
            <input type="date" value={date} onChange={dateOnChange}></input>
            <div>변경된 날짜 : {date}</div>
            <br></br>
            <hr></hr>
            <select value={fruit} onChange={fruitOnChange}>
                <option key={"apple"}>사과</option>
                <option key={"watermelon"}>수박</option>
                <option key={"grape"}>포도</option>
            </select>
            <div>{fruit}</div>
            <br></br>
            <hr></hr>
            <textarea value={textarea} onChange={textareaOnChange}></textarea>
            <div>{textarea}</div>
            <div>{outputText}</div>
            <div></div>
            <br></br>
            <hr></hr>
        </div>
    );
}
export default Body2;