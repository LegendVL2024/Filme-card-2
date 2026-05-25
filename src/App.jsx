import './App.css';
import Card from './Components.jsx/Card';

function App() {
  return (
    <div>
      <Card
        titulo="Reino Escondido/ Epic"
        capa="https://br.web.img3.acsta.net/medias/nmedia/18/95/51/17/20439931.jpg"
        genero="Ação, Animação, Fantasia épica, Aventura, Ficção Científica"
        ano="2013"
        nota="6,6/10"

    />

    <Card
        titulo="Avatar"
        capa="https://upload.wikimedia.org/wikipedia/pt/b/b0/Avatar-Teaser-Poster.jpg"
        genero="Ação, Animação, Fantasia, Aventura, Família"
        ano="2009"
        nota="7,9/10"

    />

     <Card
        titulo="Como Treinar seu Dragão"
        capa="https://preview.redd.it/which-is-your-favorite-how-to-train-your-dragon-1-movie-v0-uox1e1ov6q2f1.jpg?width=440&format=pjpg&auto=webp&s=59a25a948e751c5878ebd554d5d7e4c3d05613ca"
        genero="Ação, Animação, Aventura, Família"
        ano="2010"
        nota="8,1/10"

    />
    </div>
  );
}

export default App;
