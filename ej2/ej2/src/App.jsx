// App.jsx
import TarjetaPerfil from './TarjetaPerfil';

function App() {
  return (
    <div style={{ display: "flex", gap: "20px" }}>
      <TarjetaPerfil
        nombre="Ana Pérez"
        edad={28}
        urlImagen="https://randomuser.me/api/portraits/women/44.jpg"
      />
      <TarjetaPerfil
        nombre="Carlos Gómez"
        edad={35}
        urlImagen="https://randomuser.me/api/portraits/men/32.jpg"
      />
    </div>
  );
}

export default App;
