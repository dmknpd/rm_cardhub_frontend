import { BrowserRouter, Route, Routes } from "react-router-dom";

import Header from "./components/Header";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 w-full mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 text-white flex flex-col">
          <Routes>
            <Route path="/" element={<div>Home</div>} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
