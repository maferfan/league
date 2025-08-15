import "./App.css";
import { Header } from "./components/body/header";
import { Main } from "./components/body/main";

function App() {
    return (
    <div className="bg-[linear-gradient(160deg,hsl(220_30%_12%),hsl(45_95%_65%))] p-5 rounded-4xl">
      <Header/>
      <Main/>
    </div>
  );
}

export default App;
