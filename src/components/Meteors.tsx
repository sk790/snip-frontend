export const Meteors = ({ number = 40 }) => {
  const meteors = new Array(number).fill(true);
  return (
    <div className="meteor-container">
      {meteors.map((_, idx) => (
        <span
          key={idx}
          className="meteor"
          style={{
            top: -50 + "px",
            left: Math.floor(Math.random() * 200 - 100) + "vw",
            animationDelay: Math.random() * 5 + "s",
            animationDuration: Math.random() * 5 + 3 + "s",
          }}
        />
      ))}
    </div>
  );
};
