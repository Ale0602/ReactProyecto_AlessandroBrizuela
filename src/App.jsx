import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import { Footer } from "./components/Footer/Footer";
import { Header } from "./components/Header/Header";
import { ItemDetailContainer } from "./components/ItemDetailContainer/ItemDetailContainer";
import { ItemListContainer } from "./components/ItemListContainer/ItemListContainer";
import { CarritoProvider } from "./context/CarritoContext/CarritoProvider"

function App() {
  return (
    <>
      <BrowserRouter>
        <CarritoProvider>
          <div>
            <Header />
            <Routes>
              <Route
                path="/"
                element={<ItemListContainer titulo={"- NEW COLLECTIONS -"}/>}
              />
              <Route path="/detail/:id" element={<ItemDetailContainer />} />
            </Routes>
            <Footer />
          </div>
        </CarritoProvider>
      </BrowserRouter>
    </>
  )
}

export default App
