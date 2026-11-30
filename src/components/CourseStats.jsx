import './course-stats.css';

function Stats({ courses }) {
  const total = courses.length;
  const free = courses.filter((item) => !item.price).length;
  const special = courses.filter((item) => item.isSpecial).length;

  const statsData = [
    { label: "Total Courses", value: total, icon: "📚", color: "#4f46e5", bg: "#eef2ff" },
    { label: "Free Courses", value: free, icon: "🎁", color: "#10b981", bg: "#ecfdf5" },
    { label: "Special Courses", value: special, icon: "⭐", color: "#f59e0b", bg: "#fffbeb" },
  ];

  return (
    <div className="courseStats">
      <h2 className="statsTitle">📊 Course Statistics</h2>
      <div className="statsGrid">
        {statsData.map((stat, index) => (
          <div className="statCard" key={index} style={{ borderColor: stat.color }}>
            <div className="statIcon" style={{ background: stat.bg, color: stat.color }}>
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