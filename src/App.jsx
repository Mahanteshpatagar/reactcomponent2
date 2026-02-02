
function App() {
  const rows = [
    { color: "gray", icon: "❤️" },
    { color: "blue", icon: "⭐" },
    { color: "red", icon: "👤" },
    { color: "green", icon: "💚" },
    { color: "yellow", icon: "🔔" },
  ];

  return (
    <div className="container">
      {rows.map((row, index) => (
        <div className="row" key={index}>

          <div className={`chip smooth ${row.color}`}>
            Smooth <span className="close">×</span>
          </div>

          <div className={`chip user ${row.color}`}>
            <img src={`https://i.pravatar.cc/40?img=${index + 1}`} alt="" />
            Mr. Userpic
          </div>

          <div className={`chip icon ${row.color}`}>
            {row.icon} Icon Chip
          </div>

        </div>
      ))}
    </div>
  );
}

export default App;
