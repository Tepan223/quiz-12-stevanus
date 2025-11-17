"use client";

import { Table, Button } from "antd";
import { useRouter } from "next/navigation";

export default function ProductListPage() {
  const router = useRouter();

  const products = [
    { id: 1, name: "Laptop Gaming", price: 15000000 },
    { id: 2, name: "Keyboard Mechanical", price: 850000 },
    { id: 3, name: "Headset Wireless", price: 1250000 },
  ];

  const columns = [
    {
      title: "Product Name",
      dataIndex: "name",
    },
    {
      title: "Price",
      dataIndex: "price",
      render: (value) => `Rp ${value.toLocaleString()}`,
    },
    {
      title: "Action",
      render: (_, record) => (
        <Button
          type="primary"
          onClick={() => router.push(`/products/${record.id}`)}
        >
          View Detail
        </Button>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      <h1>Product List</h1>

      <Table
        columns={columns}
        dataSource={products}
        rowKey="id"
        pagination={false}
      />
    </div>
  );
}
