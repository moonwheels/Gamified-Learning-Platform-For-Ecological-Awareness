import guardian from "../assets/guardian.png";
import background from "../assets/background.png";
import board from "../assets/board.png";

function Login() {
  return (
    <div
      style={{
        height: "100vh",
        width: "100%",
        position: "relative",
        backgroundImage: `url(${background})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Guardian */}
      <img
        src={guardian}
        alt="Guardian"
        style={{
          position: "absolute",
          left: "8%",
          bottom: "10%",
          height: "60%",
          zIndex: 1,
        }}
      />

      {/* Wooden Board Container */}
      <div
        style={{
          position: "absolute",
          right: "12%",
          top: "50%",
          transform: "translateY(-50%)",
          width: "420px",
          zIndex: 2,
        }}
      >
        {/* Board Image */}
        <img
          src={board}
          alt="Board"
          style={{
            width: "100%",
            position: "absolute",
            top: 0,
            left: 0,
            zIndex: 0,
          }}
        />

        {/* Login Content ON BOARD */}
        <div
          style={{
            position: "relative",
            padding: "80px 40px 40px 40px",
            textAlign: "center",
            zIndex: 1,
          }}
        >
          <h2 style={{ color: "#3e2723", marginBottom: "20px" }}>
            🌿 Welcome Back
          </h2>

          <input
            type="email"
            placeholder="Email"
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "12px",
              borderRadius: "8px",
              border: "1px solid #795548",
            }}
          />

          <input
            type="password"
            placeholder="Password"
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px",
              borderRadius: "8px",
              border: "1px solid #795548",
            }}
          />

          <button
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#4CAF50",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
