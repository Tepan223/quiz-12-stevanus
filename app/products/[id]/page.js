"use client";

import React, { use } from "react";
import { Card, Button } from "antd";
import { useRouter } from "next/navigation";

export default function ProductDetailPage(props) {
  const router = useRouter();

  const { id } = use(props.params);

  const products = [
    { id: 1, name: "Laptop Gaming", price: 15000000, desc: "Laptop gaming performa tinggi." },
    { id: 2, name: "Keyboard Mechanical", price: 850000, desc: "Keyboard blue switch clicky." },
    { id: 3, name: "Headset Wireless", price: 1250000, desc: "Headset bass mantap tanpa kabel." },
  ];

  const product = products.find((p) => String(p.id) === id);

  if (!product) return <p style={{ padding: 24 }}>Product not found...</p>;

  return (
    <div style={{ padding: 24 }}>
      <Button onClick={() => router.back()} style={{ marginBottom: 16 }}>
        Back
      </Button>

      <Card title={`Product #${id}`} style={{ width: 400 }}>
        <p><strong>Name:</strong> {product.name}</p>
        <p><strong>Price:</strong> Rp {product.price.toLocaleString()}</p>
        <p><strong>Description:</strong> {product.desc}</p>
      </Card>
    </div>
  );
}
