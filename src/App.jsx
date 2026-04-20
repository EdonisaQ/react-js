import { Route, Routes } from "react-router-dom"
import MainLayout from "./pages/MainLayout";
import Home from "./pages/Home"
import About from "./pages/About"
import Contact from "./pages/Contact"
import DashboardLayout from "./pages/dashboard/DashboardLayout"
import Settings from "./pages/dashboard/Settings"
import Profile from "./pages/dashboard/Profile"
import NotFound from "./pages/NotFound";

function App ()
{

    return (
        <Routes>
            <Route path="/" element={ <MainLayout /> }>
                <Route index element={ <Home /> } />
                <Route path="about" element={ <About /> } />
                <Route path="contact" element={ <Contact /> } />
                <Route path="dashboard" element={ <DashboardLayout /> }>
                    <Route path="settings" element={ <Settings /> } />
                    <Route path="profile" element={ <Profile /> } />
                </Route>
                <Route path="*" element={ <NotFound /> } />
            </Route>
        </Routes>

    )
}
export default App;