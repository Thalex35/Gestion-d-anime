import AnimeCard from "./Components/animeCard";
import Form from "./Components/Form";
import { animesData } from "./animesData";
import "./App.css";

export default function App() {
  return (
    <div>
      <AnimeCard animes={animesData} />
      <Form />
    </div>
  );
}
