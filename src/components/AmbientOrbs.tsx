interface AmbientOrbsProps {
  count?: number;
}

export const AmbientOrbs = ({ count = 3 }: AmbientOrbsProps) => {
  return (
    <div className="ambient-orbs">
      {[...Array(count)].map((_, i) => (
        <div key={i} className={`orb orb-${i + 1}`}></div>
      ))}
    </div>
  );
};
