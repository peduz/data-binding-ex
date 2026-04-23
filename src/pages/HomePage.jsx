import { Link } from "react-router-dom"

export default function HomePage() {

    return (
        <div className="home-page">
            <h2>Benvenuto nella wiki di Rick & Morty!</h2>
            <p>Qui puoi trovare informazioni sui personaggi della serie.</p>

            <Link to="/characters" className="btn btn-primary"> Vai alla lista dei personaggi
            </Link>
        </div>
    )
}