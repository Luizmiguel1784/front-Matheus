import { Link } from "react-router-dom"
import "./style/Page404.css"

export const Page404 = () => {

    return(

        <>
        <div className="Background">
        <h1>404</h1>
        <h2>Not Found</h2>

        <h2>Take me back to <Link>/Home</Link></h2>
        </div>
        
        </>
        
    )
} 