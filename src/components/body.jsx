import femaleImage from "../Images/female.png"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope } from '@fortawesome/free-solid-svg-icons'
import Footer from "./footer"

export default function Body() {
    return(
        <main className="card">
                <img src={femaleImage} alt="Logo" />
            <div className="body">
                <p style={{fontWeight:"bold", marginTop:"10px"}}>Ojebuyi Michael</p>
                <p style={{ color:"#F3BF99", fontSize: "12.8px" }}>Fullstack Developer</p>
                <p style={{ fontSize: "12px" }}>ojebuyioluwaferanmi9@gmail.com</p>
                        <button className="button"><FontAwesomeIcon icon={faEnvelope} /> Email</button>
                <div className="text-main">
                    <p style={{fontSize: "16px", fontWeight: "bold", marginTop:"10px"}}>About</p>
                    <p style={{fontSize: "12.5px", fontWeight: "normal", color:"#DCDCDC"}}>I am a fullstack developer with a particular interest in making things simple and automating daily tasks. I try to keep up with security and best practices, and am always looking for new things to learn.</p>
                    <p style={{fontSize: "16px", fontWeight: "bold", marginTop:"10px"}}>About</p>
                    <p style={{fontSize: "12.5px", fontWeight: "normal", color:"#DCDCDC"}}>Food expert. Music scholar. Reader. Internet fanatic. Bacon buff. Entrepreneur. Travel geek. Pop culture ninja. Coffee fanatic.</p>
                </div>
                 <Footer />
            </div>
        </main>
    )
}