import FileManager from "../../components/FileManager/FileManager.js";

const Biblioteca = ({ children }) => {
     const styles = {
    flex: 1,
    height: '100%',
    overflowY: 'auto',
  };

  return (
    <main style={styles}>
      <div className=" flex h-screen flex-col p-2">
        <FileManager></FileManager>
      </div>
    </main>
  );
};

export default Biblioteca;