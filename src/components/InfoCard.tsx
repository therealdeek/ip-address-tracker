interface InfoCardProps {
  label: string;
  value: string;
}

function InfoCard({ label, value }: InfoCardProps) {
  return (
    <div className="info-card">
      <p className="info-card__label">{label}</p>
      <p className="info-card__value">{value}</p>
    </div>
  );
}

export default InfoCard;
