import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <header>Header</header>
      <main>
        <Routes>
          <Route path="/" element={<div>Home</div>} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
