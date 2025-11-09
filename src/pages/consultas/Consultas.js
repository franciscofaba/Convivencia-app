import Chat from "../../components/Chat/Chat";
const Consultas = ({ children }) => {
  const styles = {
    flex: 1,
    height: '100%',
    overflowY: 'auto',
  };

  return (
    <main style={styles}>
      <div className=" flex h-screen flex-col p-2">
        <Chat></Chat>
      </div>
    </main>
  );

};

export default Consultas;