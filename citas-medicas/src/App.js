import React, { useState, useEffect } from "react";
import { db } from "./firebaseConfig";
import { collection, addDoc, getDocs } from "firebase/firestore";

function App() {
  const [paciente, setPaciente] = useState("");
  const [hora, setHora] = useState("");
  const [citas, setCitas] = useState([]);

  const citasCollection = collection(db, "citas");

  // POST -> Guardar cita
  const registrarCita = async (e) => {
    e.preventDefault();
    if (!paciente || !hora) return alert("Completa todos los campos");

    await addDoc(citasCollection, { paciente, hora });
    setPaciente("");
    setHora("");
    obtenerCitas(); // refrescar
  };

  // GET -> Obtener citas
  const obtenerCitas = async () => {
    const data = await getDocs(citasCollection);
    setCitas(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
  };

  useEffect(() => {
    obtenerCitas();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-4">🩺 Citas Médicas</h1>

      <form
        onSubmit={registrarCita}
        className="bg-white shadow-md rounded p-4 w-80 mb-6"
      >
        <input
          type="text"
          placeholder="Nombre del paciente"
          value={paciente}
          onChange={(e) => setPaciente(e.target.value)}
          className="border p-2 w-full mb-3 rounded"
        />
        <input
          type="time"
          value={hora}
          onChange={(e) => setHora(e.target.value)}
          className="border p-2 w-full mb-3 rounded"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white p-2 rounded w-full hover:bg-blue-700"
        >
          Registrar Cita
        </button>
      </form>

      <h2 className="text-xl font-semibold mb-3">📋 Lista de Citas</h2>
      <div className="grid gap-4 w-full max-w-md">
        {citas.map((cita) => (
          <div
            key={cita.id}
            className="bg-white shadow-md rounded p-3 border-l-4 border-blue-600"
          >
            <p className="font-bold">👤 {cita.paciente}</p>
            <p>⏰ {cita.hora}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
