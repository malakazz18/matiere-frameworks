import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Accueil from "./Accueil";
import Destinations from "./Destinations";
import Login from "./Login";

function App() {
    return (
        <BrowserRouter>
            <nav>
                <Link to="/">Accueil</Link>
                <Link to="/destinations">Destinations</Link>
                <Link to="/login">Connexion</Link>
            </nav>

            <Routes>
                <Route path="/" element={<Accueil />} />
                <Route path="/destinations" element={<Destinations />} />
                <Route path="/login" element={<Login />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;