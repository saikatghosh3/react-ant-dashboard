import {
  Card,
  Row,
  Col,
  Progress,
  Statistic,
  List,
  Avatar,
  Button,
  Segmented,
  Typography,
} from "antd";

import {
  UserOutlined,
  ShoppingCartOutlined,
  DollarOutlined,
  PlusOutlined,
  FileTextOutlined,
} from "@ant-design/icons";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { useEffect, useState } from "react";

const { Title, Text } = Typography;

export default function Dashboard() {
  const [filter, setFilter] = useState("Today");
  const [data, setData] = useState([]);
  const [activities, setActivities] = useState([]);
  const [totalUsers, setTotalUsers] = useState(0);

  // 🔄 Chart Data
  useEffect(() => {
    const generateData = () => {
      const newData = Array.from({ length: 7 }).map((_, i) => ({
        name: `Day ${i + 1}`,
        users: Math.floor(Math.random() * 200),
        orders: Math.floor(Math.random() * 100),
      }));
      setData(newData);
    };

    generateData();
    const interval = setInterval(generateData, 4000);

    return () => clearInterval(interval);
  }, []);

  // 🔥 LOAD DATA FUNCTION (centralized)
  const loadAllData = () => {
    try {
      const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
      const storedActivities =
        JSON.parse(localStorage.getItem("activities")) || [];

      setTotalUsers(storedUsers.length);
      setActivities(storedActivities.slice(0, 6));
    } catch {
      setTotalUsers(0);
      setActivities([]);
    }
  };

  // ✅ INITIAL LOAD
  useEffect(() => {
    loadAllData();
  }, []);

  // 🔥 LISTEN LOCALSTORAGE CHANGES (REAL FIX)
  useEffect(() => {
    const handleStorage = () => {
      loadAllData();
    };

    window.addEventListener("storage", handleStorage);

    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  // 🔥 ALSO UPDATE ON FOCUS (important)
  useEffect(() => {
    const handleFocus = () => loadAllData();

    window.addEventListener("focus", handleFocus);
    return () => window.removeEventListener("focus", handleFocus);
  }, []);

  // 🔥 Helper
  const addActivity = (text) => {
    const prev = JSON.parse(localStorage.getItem("activities")) || [];
    const updated = [text, ...prev];

    localStorage.setItem("activities", JSON.stringify(updated));

    loadAllData(); // 🔥 instant UI update
  };

  return (
    <div style={{ padding: 20 }}>
      {/* HEADER */}
      <div style={{ marginBottom: 20 }}>
        <Title level={3}>Dashboard Overview</Title>
        <Text type="secondary">
          Monitor your application performance in real-time
        </Text>
      </div>

      {/* FILTER */}
      <Segmented
        options={["Today", "Week", "Month"]}
        value={filter}
        onChange={setFilter}
        style={{ marginBottom: 20 }}
      />

      {/* STATS */}
      <Row gutter={16}>
        <Col span={8}>
          <Card bordered={false}>
            <Statistic
              title="Total Users"
              value={totalUsers}
              prefix={<UserOutlined />}
            />
            <Progress percent={totalUsers ? 80 : 20} />
          </Card>
        </Col>

        <Col span={8}>
          <Card bordered={false}>
            <Statistic
              title="Orders"
              value={Math.floor(Math.random() * 200)}
              prefix={<ShoppingCartOutlined />}
            />
            <Progress percent={60} />
          </Card>
        </Col>

        <Col span={8}>
          <Card bordered={false}>
            <Statistic
              title="Revenue"
              value={Math.floor(Math.random() * 10000)}
              prefix={<DollarOutlined />}
            />
            <Progress percent={70} />
          </Card>
        </Col>
      </Row>

      {/* CHART + ACTIONS */}
      <Row gutter={16} style={{ marginTop: 20 }}>
        <Col span={16}>
          <Card title={`Analytics (${filter})`} bordered={false}>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={data}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="users" strokeWidth={2} />
                <Line type="monotone" dataKey="orders" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Col>

        <Col span={8}>
          <Card title="Quick Actions" bordered={false}>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              block
              style={{ marginBottom: 10 }}
              onClick={() => (window.location.href = "/users")}
            >
              Add / Manage Users
            </Button>

            <Button
              icon={<FileTextOutlined />}
              block
              style={{ marginBottom: 10 }}
              onClick={() => addActivity("Viewed reports")}
            >
              View Reports
            </Button>

            <Button
              danger
              block
              onClick={() => addActivity("Report generated")}
            >
              Generate Report
            </Button>
          </Card>
        </Col>
      </Row>

      {/* ACTIVITY */}
      <Row style={{ marginTop: 20 }}>
        <Col span={24}>
          <Card title="Recent Activity" bordered={false}>
            <List
              itemLayout="horizontal"
              dataSource={activities}
              locale={{ emptyText: "No recent activity" }}
              renderItem={(item, index) => (
                <List.Item key={index}>
                  <List.Item.Meta
                    avatar={<Avatar icon={<UserOutlined />} />}
                    title={item}
                    description="Live update"
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
}