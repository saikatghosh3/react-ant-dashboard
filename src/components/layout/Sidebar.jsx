import {  Layout, Menu } from "antd";
import { DashboardOutlined, UserOutlined, CalendarOutlined  } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const { Sider } = Layout;

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <Sider>
      <Menu
        theme="dark"
        mode="inline"
        onClick={({ key }) => navigate(key)}
        items={[
          { key: "/", icon: <DashboardOutlined />, label: "Dashboard" },
          { key: "/users", icon: <UserOutlined />, label: "Users" },
          { key: "/calendar", icon: <CalendarOutlined/>,  label: "Calendar" },
        ]}
      />
    </Sider>
  );
}