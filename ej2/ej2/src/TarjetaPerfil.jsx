// TarjetaPerfil.jsx
function TarjetaPerfil({ nombre, edad, urlImagen }) {
  return (
    <div style={styles.card}>
      <img src={urlImagen} alt={`Foto de ${nombre}`} style={styles.imagen} />
      <h2>{nombre}</h2>
      <p>Edad: {edad} años</p>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "16px",
    width: "500px",
    maxWidth: "100%",
    height: "350px",
    textAlign: "center",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    margin: "10px",
  },
  imagen: {
    width: "100px",
    height: "100px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "8px",
  },
};

export default TarjetaPerfil;
