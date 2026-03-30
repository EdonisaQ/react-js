import State from "./components/State";
import React from "react";
import UseEffect from "./components/UseEffect";
import UseStateComponent from "./components/useStateComponent";
import ClickEvent from "./components/ClickEvent";
import OnChangeEvent from "./components/OnChangeEvent";
import TwoStateComponents from "./components/TwoStateComponents";
import DarkMode from "./components/DarkMode";
function App ()
{
    return (
        <>
            <State />
            <UseEffect />
            <UseStateComponent />
            <hr />
            <ClickEvent />
            <OnChangeEvent />
            <TwoStateComponents />
            <DarkMode />
        </>
    )
}
export default App;