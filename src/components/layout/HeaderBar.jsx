// HeaderBar.jsx
import { Layout, Button } from "antd";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const { Header } = Layout;

export default function HeaderBar() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <Header style={{ background: "#fff", textAlign: "right", padding: "0 20px" }}>
      <Button type="primary" danger onClick={handleLogout}>
        Logout
      </Button>
    </Header>
  );
}