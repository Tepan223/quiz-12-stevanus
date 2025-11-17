"use client";

import { Button, Card } from "antd";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <div
      style={{
        padding: 40,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "70vh",
      }}
    >
      <Card
        title="Welcome to Product App"
        style={{ width: 400, textAlign: "center" }}
      >
        <p>Click the button below to view the product list.</p>

        <Button
          type="primary"
          size="large"
          onClick={() => router.push("/products")}
        >
          Go to Product List
        </Button>
      </Card>
    </div>
  );
}
