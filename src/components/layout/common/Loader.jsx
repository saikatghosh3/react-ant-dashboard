import { Spin } from "antd";

export default function Loader() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh", // full screen
      }}
    >
      <Spin size="large" tip="Loading..." />
    </div>
  );
}