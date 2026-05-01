import InfoCard from "./InfoCard";
import type { IpData } from "../types/ipData";

interface InfoPanelProps {
  ipData: IpData | null;
  isLoading: boolean;
  error: string | null; 
}

function InfoPanel({ ipData, isLoading, error }: InfoPanelProps) {
  if (error) {
    return (
      <div className="info-panel">
        <div className="info-panel__error">
          <p className="info-panel__error-title">Something went wrong</p>
          <p className="info-panel__error-message">{error}</p>
        </div>
      </div>
    );
  }

  if (isLoading || !ipData) {
    return (
      <div className="info-panel">
        <div className="info-panel__loading">Loading...</div>
      </div>
    );
  }

  const locationString = `${ipData.location.city}, ${ipData.location.region} ${ipData.location.postalCode}`;
  const timezoneString = `UTC ${ipData.location.timezone}`;

  return (
    <div className="info-panel">
      <InfoCard label="IP Address" value={ipData.ip} />
      <InfoCard label="Location" value={locationString} />
      <InfoCard label="Timezone" value={timezoneString} />
      <InfoCard label="ISP" value={ipData.isp} />
    </div>
  );
}

export default InfoPanel;
