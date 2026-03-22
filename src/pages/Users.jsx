import {
  Table,
  Button,
  Modal,
  Drawer,
  Input,
  notification,
  Spin,
  Form,
} from "antd";
import { useEffect, useState } from "react";
import { getUsers } from "../services/UserService";

export default function Users() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [editingUser, setEditingUser] = useState(null);

  const [form] = Form.useForm();

  // 🔥 Activity Helper
  const addActivity = (text) => {
    const prev = JSON.parse(localStorage.getItem("activities")) || [];
    localStorage.setItem("activities", JSON.stringify([text, ...prev]));
  };

  // ✅ Load users
  useEffect(() => {
    setLoading(true);
    getUsers().then((res) => {
      setData(res.data);
      setLoading(false);

      notification.success({
        message: "Users Loaded",
      });

      // 🔥 store users for dashboard
      localStorage.setItem("users", JSON.stringify(res.data));

      addActivity("Users loaded");
    });
  }, []);

  // ✅ Search
  const filteredData = data.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  // ✅ Add / Update User
  const handleSubmit = () => {
    form.validateFields().then((values) => {
      if (editingUser) {
        // 🔥 UPDATE
        const updated = data.map((item) =>
          item.id === editingUser.id ? { ...item, ...values } : item
        );

        setData(updated);
        localStorage.setItem("users", JSON.stringify(updated)); // ✅ FIX

        notification.success({ message: "User Updated" });

        addActivity(`User ${values.name} updated`);
      } else {
        // 🔥 ADD
        const newUser = {
          id: Date.now(),
          ...values,
        };

        const newData = [newUser, ...data];

        setData(newData);
        localStorage.setItem("users", JSON.stringify(newData)); // ✅ FIX

        notification.success({ message: "User Added" });

        addActivity(`User ${values.name} added`);
      }

      setOpen(false);
      setEditingUser(null);
      form.resetFields();
    });
  };

  // ✅ Delete
  const handleDelete = (id) => {
    const user = data.find((u) => u.id === id);

    const newData = data.filter((item) => item.id !== id);

    setData(newData);
    localStorage.setItem("users", JSON.stringify(newData)); // ✅ FIX

    notification.success({ message: "User Deleted" });

    addActivity(`User ${user?.name || "Unknown"} deleted`);
  };

  // ✅ Edit
  const handleEdit = (record) => {
    setEditingUser(record);
    setOpen(true);
    form.setFieldsValue(record);
  };

  const columns = [
    { title: "Name", dataIndex: "name" },
    { title: "Email", dataIndex: "email" },
    {
      title: "Actions",
      render: (_, record) => (
        <>
          <Button
            type="link"
            onClick={(e) => {
              e.stopPropagation();
              handleEdit(record);
            }}
          >
            Edit
          </Button>

          <Button
            type="link"
            danger
            onClick={(e) => {
              e.stopPropagation();
              handleDelete(record.id);
            }}
          >
            Delete
          </Button>
        </>
      ),
    },
  ];

  return (
    <>
      {/* Search */}
      <Input
        placeholder="Search user"
        style={{ marginBottom: 10, width: 200 }}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Add User */}
      <Button
        type="primary"
        style={{ marginBottom: 10, marginLeft: 10 }}
        onClick={() => {
          setEditingUser(null);
          form.resetFields();
          setOpen(true);
        }}
      >
        Add User
      </Button>

      {/* Table */}
      <Spin spinning={loading}>
        <Table
          columns={columns}
          dataSource={filteredData}
          rowKey="id"
          pagination={{ pageSize: 5 }}
          onRow={() => ({
            onClick: () => {
              setDrawerOpen(true);
            },
          })}
        />
      </Spin>

      {/* Modal */}
      <Modal
        title={editingUser ? "Edit User" : "Add User"}
        open={open}
        onCancel={() => setOpen(false)}
        onOk={handleSubmit}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="Name"
            rules={[{ required: true, message: "Enter name" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[{ required: true, message: "Enter email" }]}
          >
            <Input />
          </Form.Item>
        </Form>
      </Modal>

      {/* Drawer */}
      <Drawer
        title="User Details"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <p>Click edit to modify user</p>
      </Drawer>
    </>
  );
}