"use client";
import { useRouter, useParams } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const params = useParams();

  const username = params.username;

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1 style={{ color: "#007bff" }}>
        Welcome back, {decodeURIComponent(username as string)}!
      </h1>
      <p>Authentication successful.</p>
    </div>
  );
}