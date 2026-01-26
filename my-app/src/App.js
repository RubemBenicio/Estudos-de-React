import './App.css';
import Card from './components/cards';
import { carroUm } from './components/data';
import Navbar from './components/navbar';

function App() {

  return (
    <div className="App">
      <header className="App-header">
          <Navbar/>
          <div className='text-contents'></div>
          <h1>Bem Vindos ao Gatos Leiloeiros</h1>
      </header>
      <main className="App-main">
        <Card 
          titulo={carroUm.titulo}
          descricao={carroUm.descricao}
          imageUrl={carroUm.imageUrl}
        />
        <Card/>
        <Card/>
        <section className='secOne'>
            
            <TodoList/>

        </section>
          
      </main>
    </div>
  );
}

function TodoList(){
    return(
      <h1>Alou alou marciano</h1>
    );
}
export default App;
