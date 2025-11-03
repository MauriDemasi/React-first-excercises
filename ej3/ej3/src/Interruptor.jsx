import { useState } from "react";

function Interruptor() {
  const [estaEncendido, setEstaEncendido] = useState(false);

  return (
    <div className="flex justify-center items-center min-h-screen w-screen  text-white">
      <div className="flex flex-col items-center gap-6">
        <div
          className={`w-65 h-65 rounded-full transition-all duration-300 ${
            estaEncendido
              ? "bg-yellow-400 shadow-[0_0_40px_#facc15]"
              : "bg-gray-600"
          }`}
        ></div>

        <button
          onClick={() => setEstaEncendido(!estaEncendido)}
          className="bg-gray-800 px-4 py-2 rounded-full"
        >
          {estaEncendido ? "Apagar" : "Encender"}
          {estaEncendido ? (
            <span className="ml-2 text-yellow-400">💤</span>
          ) : (
            <span className="ml-2 text-gray-400">💡</span>
          )}
        </button>
      </div>
    </div>
  );
}

export default Interruptor;
