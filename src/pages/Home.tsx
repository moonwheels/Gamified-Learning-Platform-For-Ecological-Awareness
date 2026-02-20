
import Sidebar from "../components/Sidebar";

function Home() {
  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        width: "100%",
      }}
    >
      {/* 🌿 Sidebar */}
      <Sidebar />

      {/* 🌲 Forest Area */}
      <div style={{ flex: 1 }}>
        <iframe
          src="https://my.spline.design/forestlakesoundscopycopy-Nh8Z3CLd8vMBRdXYJcrlQxiJ/"
          style={{
            width: "100%",
            height: "100%",
            border: "none",
          }}
          title="Forest Scene"
        />
      </div>
    </div>
  );
}

export default Home;
