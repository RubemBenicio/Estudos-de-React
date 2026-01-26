import { Children } from 'react';
import { carroUm } from './data';
import './cardsStyle.css'
function Card({titulo, descricao, imageUrl}){
    return(
        <div className="cards" href='https://armazupvipleiloesprd.blob.core.windows.net/uploads/df38a11d-397c-4372-a76a-c33cfd727cda.jpg'>
            <ImageCard src={imageUrl}/>
            <h1>{titulo}</h1>
            <p>{descricao}</p>
            <ComprarCarro
                comprar ={() => alert('Carro Comprado')}
            />
        </div>
        
    )
}
function ComprarCarro({comprar}){
    return(
        <div> 
            <Button onClick={comprar}>
                Comprar
            </Button>
        </div> 
    )
    
}
function Button({onClick, children}){
    return(
        <button onClick={onClick}>
            {children}
        </button>
    );
}
function ImageCard({src, alt}){
    return(
        <img src = {src} alt={alt} className='ima'/>
    )
}
export default Card;