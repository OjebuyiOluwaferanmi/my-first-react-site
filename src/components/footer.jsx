import twitter from '../Images/twitter.png'
import facebook from '../Images/facebook.png'
import instagram from '../Images/instagram.png'
import linkedin from '../Images/linkedin.png'
import github from '../Images/github.png'

export default function Footer() {
   return(
     <div className="footer">
       <img src={twitter} alt="Twitter" />
       <img src={facebook} alt="Facebook" />
       <img src={instagram} alt="Instagram" />
       <img src={linkedin} alt="LinkedIn" />
       <img src={github} alt="GitHub" />
     </div>
    )
}