import Clock from "./components/Clock";

function App() {
  return (
    <div className="flex flex-col items-center justify-center text-center p-4">
      <h1 className="text-4xl font-bold mb-6 text-cyan-300">
        Dnyx Digital Clock
      </h1>
      <Clock />
    </div>
  );
}

export default App;