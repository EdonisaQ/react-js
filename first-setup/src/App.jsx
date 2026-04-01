import State from "./components/State";
import React from "react";
import UseEffect from "./components/UseEffect";
import UseStateComponent from "./components/useStateComponent";
import ClickEvent from "./components/ClickEvent";
import OnChangeEvent from "./components/OnChangeEvent";
import TwoStateComponents from "./components/TwoStateComponents";
import DarkMode from "./components/DarkMode";
import RenderList from "./components/Lists/RenderList";
import RenderListObjects from "./components/Lists/RenderListObjects";
import Courses from "./components/Lists/Courses";
import Movies from "./components/Lists/Movies";
function App ()
{
    const courses = [
        {
            id: 1,
            title: "React",
            instructor: "leotrimi",
            price: 200
        }, {
            id: 2,
            title: "Javascript",
            instructor: "leoni",
            price: 200
        }, {
            id: 1,
            title: "Html & Css",
            instructor: "edonisa",
            price: 300
        }, {
            movieName: "Mr.robot",
            movieDesc: "lorem",
            isAvalibale: true,
             : 100
        }
    ]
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
            <hr />
            <hr />
            <RenderList />
            <RenderListObjects />
            {
                courses.map( course => (
                    <Courses
                        title={ course.title }
                        instructor={ course.instructor }
                        price={ course.price }
                        key={ course.id }
                    />
                ) )
            }{
                Movies.map( movies => (
                    <Movies
                        movieName={ movies.movieName }
                        movieDesc={ movies.movieDesc }
                        isAvalibale={ movies.isAvalibale }
                        movieRate={ movies.movieRate }
                    />
                ) )
            }
        </>
    )
}
export default App;