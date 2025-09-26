import { useState } from "react";

function Join() {

    // const [name, setName] = useState("");
    // const [gender, setGender] = useState("");
    // const [birth, setBirth] = useState("");
    // const [bio, setBio] = useState("");

    const [state, setState] = useState({
        name : "",
        gender : "",
        birth : "",
        bio : ""
    });

    // function onChangeName (e) {
    //     setName(e.target.value);
    // }
    // function onChangeGender (e) {
    //     setGender(e.target.value);
    // }
    // function onChangeBirth (e) {
    //     setBirth(e.target.value);
    // }
    // function onChangeBio (e) {
    //     setBio(e.target.value);
    // }

    function handleOnChange(e) {
        setState({
            ...state,
            [e.target.name] : e.target.value,
        });
    }
    
    return (
        <div>
            <hr />

            <div>
                <input placeholder="이름" value={state.name} name="name" onChange={handleOnChange}/>
            </div>
            <br />
            <div>
                <select value={state.gender} name="gender" onChange={handleOnChange}>
                    <option key={""}></option>
                    <option key={"남성"}>남성</option>
                    <option key={"여성"}>여성</option>
                </select>
            </div>
            <br />
            <div>
                <input type="date" name="birth" value={state.birth} onChange={handleOnChange}/>
            </div>
            <br />
            <div>
                <textarea value={state.bio} name="bio" onChange={handleOnChange}/>
            </div>

            <hr />
        </div>
    );

}

export default Join;