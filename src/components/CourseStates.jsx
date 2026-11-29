import './course-stats.css';
// Stats.jsx
function Stats({ courses }) {
  let total = courses.length;
  let free = courses.filter((item) => !item.price).length;
  let special = courses.filter((item) => item.isSpecial).length;

  const statsData = [
    {
      label: "Total Courses",
      value: total,
      icon: "📚",
      color: "#4A90D9",
      bg: "#EBF3FF",
    },
    {
      label: "Free Courses",
      value: free,
      icon: "🎁",
      color: "#27AE60",
      bg: "#E8F8F0",
    },
    {
      label: "Special Courses",
      value: special,
      icon: "⭐",
      color: "#E74C3C",
      bg: "#FDEDEC",
    },
  ];

  return (
    <div className="courseStats">
      <h2 className="statsTitle">📊 Course Statistics</h2>
      <div className="statsGrid">
        {statsData.map((stat, index) => (
          <div
            className="statCard"
            key={index}
            style={{ borderColor: stat.color }}
          >
            <div className="statIcon" style={{ background: stat.bg }}>
              {stat.icon}
            </div>
            <div className="statInfo">
              <span className="statLabel">{stat.label}</span>
              <span className="statValue" style={{ color: stat.color }}>
                {stat.value}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Stats;