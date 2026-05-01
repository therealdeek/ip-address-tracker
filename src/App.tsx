import { useEffect } from "react";
import { useIpLookup } from "./hooks/useIpLookup";
import Header from "./components/Header";
import InfoPanel from "./components/InfoPanel";
import Map from "./components/Map";
import "./App.css";

function App() {
  const { ipData, isLoading, error, fetchIpData } = useIpLookup();

  useEffect(() => {
    fetchIpData();
  }, [fetchIpData]);

  return (
    <div className="app">
      <Header onSearch={fetchIpData} isLoading={isLoading} />
      <InfoPanel ipData={ipData} isLoading={isLoading} error={error}/>

      {error && (
        <p style={{ color: "red", textAlign: "center", padding: "1rem" }}>
          Error: {error}
        </p>
      )}

      {ipData && <Map lat={ipData.location.lat} lng={ipData.location.lng} />}
    </div>
  );
}

export default App;
