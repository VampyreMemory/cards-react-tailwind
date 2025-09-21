import { useState } from "react";
import CardList from "./components/CardList";

function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-8 flex flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Cards Interativos</h1>
      <CardList />
    </div>
  );
}

export default App;
