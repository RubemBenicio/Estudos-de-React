import './navbarStyle.css'
import image from '../assets/meu-gato-é-praticamente-o-gato-do-meme-v0-n9dleoj8dgfc1.jpg'
import imageB from '../assets/logoGato.png'
function Navbar(){
    return(
        <nav className='navbar'>
            <img src={imageB} alt='logo'/>
            <a href='' cl>Inicio</a>
            <a href='' cl>Leilões</a>
            <a href='' cl>Vendas</a>
            <a href='' cl>Contato</a>
        </nav>
    )

}
export default Navbar