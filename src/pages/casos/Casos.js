import CaseManager from "../../components/CaseManager/CaseManager";

const Casos = ({ children }) => {
   const styles = {
    flex: 1,
    height: '100%',
    overflowY: 'auto',
  };

  return (
    <main style={styles}>
      <div className=" flex h-screen flex-col p-2">
        <CaseManager></CaseManager>
      </div>
    </main>
  );
};

export default Casos;