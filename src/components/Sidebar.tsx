import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FaBars,
  FaTree,
  FaTasks,
  FaGamepad,
  FaChartLine,
  FaSignOutAlt
} from "react-icons/fa";

function Sidebar() {
  const [open, setOpen] = useState(true);

  const user = {
    name: "Sri",
    role: "Forest Explorer",
    avatar: "https://i.pravatar.cc/150?img=12"
  };

  return (
    <div
      style={{
        width: open ? "270px" : "80px",
        height: "100vh",
        background: "linear-gradient(180deg, #1e3c2f, #234b3a)",
        transition: "width 0.3s ease",
        overflow: "hidden",
        color: "white",
        padding: "20px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between"
      }}
    >
      {/* TOP */}
      <div>
        {/* Toggle */}
        <div
          onClick={() => setOpen(!open)}
          style={{
            cursor: "pointer",
            marginBottom: "20px",
            fontSize: "20px"
          }}
        >
          <FaBars />
        </div>

        {/* CHARACTER PROFILE */}
        <div
          style={{
            textAlign: open ? "left" : "center",
            marginBottom: "30px"
          }}
        >
          <img
            src={user.avatar}
            alt="profile"
            style={{
              width: "70px",
              height: "70px",
              borderRadius: "50%",
              objectFit: "cover",
              border: "3px solid #8BC34A",
              boxShadow: "0 0 15px rgba(139,195,74,0.8)"
            }}
          />

          {open && (
            <>
              <div style={{ marginTop: "10px", fontWeight: "bold" }}>
                {user.name}
              </div>
              <div style={{ fontSize: "12px", opacity: 0.7 }}>
                {user.role}
              </div>
            </>
          )}
        </div>

        {/* NAVIGATION */}
        <NavItem to="/" icon={<FaTree />} label="My Forest" open={open} />
        <NavItem to="/tasks" icon={<FaTasks />} label="Tasks" open={open} />
        <NavItem to="/play" icon={<FaGamepad />} label="Play" open={open} />
        <NavItem to="/dashboard" icon={<FaChartLine />} label="Dashboard" open={open} />
      </div>

      {/* BOTTOM LOGOUT */}
      <div>
        <NavItem
          to="/"
          icon={<FaSignOutAlt />}
          label="Logout"
          open={open}
        />
      </div>
    </div>
  );
}

type NavItemProps = {
  to: string;
  icon: React.ReactNode;
  label: string;
  open: boolean;
};

function NavItem({ to, icon, label, open }: NavItemProps) {
  return (
    <NavLink
      to={to}
      style={({ isActive }) => ({
        display: "flex",
        alignItems: "center",
        gap: "15px",
        padding: "12px",
        borderRadius: "10px",
        textDecoration: "none",
        color: isActive ? "#A5FF90" : "white",
        background: isActive
          ? "rgba(255,255,255,0.2)"
          : "transparent",
        marginBottom: "10px",
        transition: "0.2s ease"
      })}
    >
      {icon}
      {open && <span>{label}</span>}
    </NavLink>
  );
}

export default Sidebar;
