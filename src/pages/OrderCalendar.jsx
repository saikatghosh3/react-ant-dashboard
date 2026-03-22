import { Calendar, Badge, Card, List, Typography } from "antd";
import { useState } from "react";
import dayjs from "dayjs";

const { Title } = Typography;


const initialOrders = [
  { date: "2026-03-23", title: "Order #101", status: "success" },
  { date: "2026-03-23", title: "Order #102", status: "processing" },
  { date: "2026-03-24", title: "Order #103", status: "warning" },
  { date: "2026-03-25", title: "Order #104", status: "error" },
];

export default function OrderCalendar() {
  const [selectedDate, setSelectedDate] = useState(dayjs());
  const [orders] = useState(initialOrders);


  const getListData = (value) => {
    const dateStr = value.format("YYYY-MM-DD");
    return orders.filter((item) => item.date === dateStr);
  };

 
  const dateCellRender = (value) => {
    const listData = getListData(value);

    return (
      <ul style={{ listStyle: "none", padding: 0 }}>
        {listData.map((item, index) => (
          <li key={index}>
            <Badge status={item.status} text={item.title} />
          </li>
        ))}
      </ul>
    );
  };

  const selectedOrders = getListData(selectedDate);

  return (
    <div style={{ padding: 20 }}>
      <Title level={3}>Orders Calendar</Title>

      <Card>
        <Calendar
          value={selectedDate}
          onSelect={(date) => setSelectedDate(date)}
          cellRender={(current, info) =>
            info.type === "date" ? dateCellRender(current) : null
          }
        />
      </Card>

      {/* Selected Date Orders */}
      <Card style={{ marginTop: 20 }} title="Orders for selected date">
        <List
          dataSource={selectedOrders}
          locale={{ emptyText: "No orders for this date" }}
          renderItem={(item) => (
            <List.Item>
              <Badge status={item.status} text={item.title} />
            </List.Item>
          )}
        />
      </Card>
    </div>
  );
}