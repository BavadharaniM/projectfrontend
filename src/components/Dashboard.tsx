import React, { useEffect, useState } from "react";
import {
  FiTrendingUp,
  FiShoppingCart,
  FiAlertTriangle,
  FiBox,
} from "react-icons/fi";
import SalesChart from "./SalesChart";
import { dashboardService } from "../services/apiService";

type DashboardProps = {
  setActiveItem: (item: string) => void;
};

type Metrics = {
  totalRevenue: number;
  totalOrders: number;
  lowStockAlerts: number;
  totalProducts: number;
};

type Order = {
  id: number;
  orderNumber: string;
  customerName: string;
  date: string;
  amount: string;
  status: "Pending" | "Shipped" | "Delivered" | "Cancelled";
};

type InventoryItem = {
  id: number;
  name: string;
  sku: string;
  status: "In Stock" | "Low Stock" | "Out of Stock";
  quantity: number;
};

const statusBadge: Record<Order["status"], { bg: string; color: string }> = {
  Pending:   { bg: "#FEF9C3", color: "#B45309" },
  Shipped:   { bg: "#DBEAFE", color: "#1D4ED8" },
  Delivered: { bg: "#DCFCE7", color: "#15803D" },
  Cancelled: { bg: "#FEE2E2", color: "#B91C1C" },
};

const inventoryBarColor: Record<InventoryItem["status"], string> = {
  "In Stock":     "#22C55E",
  "Low Stock":    "#F97316",
  "Out of Stock": "#EF4444",
};

const Dashboard: React.FC<DashboardProps> = ({ setActiveItem }) => {
  const [metrics, setMetrics] = useState<Metrics>({
    totalRevenue: 425000,
    totalOrders: 18,
    lowStockAlerts: 12,
    totalProducts: 842,
  });

  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchMetrics();
  }, []);

  const fetchMetrics = async () => {
    try {
      const response = await dashboardService.getDashboardMetrics();
      setMetrics({
        totalRevenue: response.data.totalRevenue ?? 425000,
        totalOrders: response.data.totalOrders ?? 18,
        lowStockAlerts: response.data.lowStockAlerts ?? 12,
        totalProducts: response.data.totalProducts ?? 842,
      });
    } catch {
      console.log("Using default metrics");
    } finally {
      setLoading(false);
    }
  };

  const recentOrders: Order[] = [
    {
      id: 1,
      orderNumber: "ORD-8521",
      customerName: "Rajesh Kumar",
      date: "Oct 24, 2023",
      amount: "₹4,500",
      status: "Pending",
    },
    {
      id: 2,
      orderNumber: "ORD-8520",
      customerName: "Santhini Manujayam",
      date: "Oct 23, 2023",
      amount: "₹3,200",
      status: "Shipped",
    },
  ];

  const inventoryItems: InventoryItem[] = [
    {
      id: 1,
      name: "Bio-Organic Essentials",
      sku: "BIO-2024-001",
      status: "In Stock",
      quantity: 150,
    },
    {
      id: 2,
      name: "Premium Wellness Kit",
      sku: "PWK-2024-012",
      status: "Low Stock",
      quantity: 45,
    },
    {
      id: 3,
      name: "Herbal Extract Series",
      sku: "HES-2024-045",
      status: "In Stock",
      quantity: 200,
    },
  ];

  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100%", padding: 40 }}>
        <div style={{ width: 36, height: 36, border: "3px solid #E5E7EB", borderTopColor: "#16A34A", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div style={{
      flex: 1,
      padding: "28px 28px",
      background: "#F3F4F6",
      overflowY: "auto",
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        @keyframes spin { to { transform: rotate(360deg); } }
        .metric-card:hover { box-shadow: 0 4px 16px rgba(0,0,0,0.08) !important; }
        .order-row:hover { background: #F9FAFB !important; }
        .inv-row:hover { background: #F9FAFB !important; }
      `}</style>

      {/* ── Metric Cards ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        <MetricCard
          icon={<FiTrendingUp size={16} />}
          iconBg="#DCFCE7"
          iconColor="#16A34A"
          title="Total Revenue"
          value={`₹${metrics.totalRevenue.toLocaleString()}`}
          change="↑ 12.5%"
          changeColor="#16A34A"
          sub="This Month"
        />
        <MetricCard
          icon={<FiShoppingCart size={16} />}
          iconBg="#FEF9C3"
          iconColor="#D97706"
          title="Pending Orders"
          value={metrics.totalOrders}
          change="This Week"
          changeColor="#6B7280"
          sub="View All"
          subLink
          onSubClick={() => setActiveItem("orders")}
        />
        <MetricCard
          icon={<FiAlertTriangle size={16} />}
          iconBg="#FEE2E2"
          iconColor="#DC2626"
          title="Low Stock Alerts"
          value={metrics.lowStockAlerts}
          change="4 urgent"
          changeColor="#DC2626"
          sub="View All"
          subLink
        />
        <MetricCard
          icon={<FiBox size={16} />}
          iconBg="#DBEAFE"
          iconColor="#2563EB"
          title="Total Customers"
          value={metrics.totalProducts}
          change="↑ 9%"
          changeColor="#16A34A"
          sub="This Month"
        />
      </div>

      {/* ── Chart + Inventory ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>

        {/* Sales Chart Panel */}
        <div style={{
          background: "#fff", borderRadius: 14, border: "1px solid #E5E7EB",
          padding: "22px 24px",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
            <div>
              <h2 style={{ fontSize: 15, fontWeight: 700, color: "#111827", margin: 0 }}>Sales Performance</h2>
              <p style={{ fontSize: 12, color: "#9CA3AF", margin: "3px 0 0" }}>Revenue trends over the last 6 months</p>
            </div>
            <div style={{
              display: "flex", alignItems: "center", gap: 6,
              border: "1px solid #E5E7EB", borderRadius: 8, padding: "5px 10px", cursor: "pointer",
            }}>
              <span style={{ fontSize: 12, color: "#374151", fontWeight: 500 }}>Last 6 Months</span>
              <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="#9CA3AF" strokeWidth={2}><polyline points="6 9 12 15 18 9"/></svg>
            </div>
          </div>
          <SalesChart />
        </div>

        {/* Inventory Snapshot Panel */}
        <div style={{
          background: "#fff", borderRadius: 14, border: "1px solid #E5E7EB",
          padding: "22px 24px",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
            <h2 style={{ fontSize: 15, fontWeight: 700, color: "#111827", margin: 0 }}>Inventory Snapshot</h2>
          </div>

          {inventoryItems.map((item) => {
            const barColor = inventoryBarColor[item.status];
            const maxQty = 200;
            const pct = Math.round((item.quantity / maxQty) * 100);
            return (
              <div key={item.id} className="inv-row" style={{
                marginBottom: 14, padding: "8px 10px", borderRadius: 8, transition: "background 0.12s",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>{item.name}</span>
                  <span style={{ fontSize: 11, fontWeight: 600, color: barColor }}>
                    {item.quantity} {item.status === "Low Stock" ? "bags left" : "units"}
                  </span>
                </div>
                <div style={{ height: 6, background: "#F3F4F6", borderRadius: 99, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${pct}%`, background: barColor, borderRadius: 99, transition: "width 0.4s ease" }} />
                </div>
              </div>
            );
          })}

          <div style={{ borderTop: "1px solid #F3F4F6", paddingTop: 14, marginTop: 8 }}>
            <p style={{ fontSize: 11, color: "#9CA3AF", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 10 }}>Top Selling Item</p>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{
                width: 36, height: 36, background: "#F0FDF4", borderRadius: 8,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <FiBox size={16} color="#16A34A" />
              </div>
              <div>
                <p style={{ fontSize: 13, fontWeight: 600, color: "#111827", margin: 0 }}>Bio-Organic Pellets</p>
                <p style={{ fontSize: 11, color: "#9CA3AF", margin: "2px 0 0" }}>635 units sold this month</p>
              </div>
            </div>
          </div>

          <button
            onClick={() => setActiveItem("products")}
            style={{
              marginTop: 16, width: "100%", padding: "9px", borderRadius: 9,
              border: "1px solid #E5E7EB", background: "#F9FAFB",
              fontSize: 13, fontWeight: 600, color: "#374151", cursor: "pointer",
              transition: "background 0.12s",
            }}
            onMouseEnter={e => (e.currentTarget.style.background = "#F3F4F6")}
            onMouseLeave={e => (e.currentTarget.style.background = "#F9FAFB")}
          >
            Manage Inventory
          </button>
        </div>
      </div>

      {/* ── Recent Orders ── */}
      <div style={{
        background: "#fff", borderRadius: 14, border: "1px solid #E5E7EB",
        padding: "22px 24px",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
          <div>
            <h2 style={{ fontSize: 15, fontWeight: 700, color: "#111827", margin: 0 }}>Recent Orders</h2>
            <p style={{ fontSize: 12, color: "#9CA3AF", margin: "3px 0 0" }}>Incoming requests from local farmers</p>
          </div>
          <button
            onClick={() => setActiveItem("orders")}
            style={{
              fontSize: 12, color: "#16A34A", fontWeight: 600, background: "none",
              border: "none", cursor: "pointer", padding: 0,
            }}
          >
            View All Orders →
          </button>
        </div>

        <div style={{ overflowX: "auto", marginTop: 16 }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #F3F4F6" }}>
                {["Order ID", "Farmer Name", "Date", "Amount", "Status", "Action"].map((h) => (
                  <th key={h} style={{
                    textAlign: "left", padding: "10px 12px",
                    fontSize: 11, fontWeight: 600, color: "#9CA3AF",
                    textTransform: "uppercase", letterSpacing: "0.05em",
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => {
                const badge = statusBadge[order.status];
                return (
                  <tr key={order.id} className="order-row" style={{ borderBottom: "1px solid #F9FAFB", transition: "background 0.12s" }}>
                    <td style={{ padding: "13px 12px", fontSize: 13, fontWeight: 600, color: "#16A34A" }}>{order.orderNumber}</td>
                    <td style={{ padding: "13px 12px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{
                          width: 28, height: 28, borderRadius: "50%", background: "#DCFCE7",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 11, fontWeight: 700, color: "#16A34A", flexShrink: 0,
                        }}>
                          {order.customerName.split(" ").map(n => n[0]).join("").slice(0, 2)}
                        </div>
                        <span style={{ fontSize: 13, color: "#374151", fontWeight: 500 }}>{order.customerName}</span>
                      </div>
                    </td>
                    <td style={{ padding: "13px 12px", fontSize: 12, color: "#6B7280" }}>{order.date}</td>
                    <td style={{ padding: "13px 12px", fontSize: 13, fontWeight: 600, color: "#111827" }}>{order.amount}</td>
                    <td style={{ padding: "13px 12px" }}>
                      <span style={{
                        background: badge.bg, color: badge.color,
                        borderRadius: 20, padding: "3px 10px",
                        fontSize: 11, fontWeight: 600,
                      }}>
                        {order.status}
                      </span>
                    </td>
                    <td style={{ padding: "13px 12px" }}>
                      <button style={{
                        background: "none", border: "none", cursor: "pointer",
                        color: "#9CA3AF", fontSize: 18, lineHeight: 1,
                      }}>⋯</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

/* ---------- Reusable Components ---------- */

type MetricCardProps = {
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
  title: string;
  value: string | number;
  change: string;
  changeColor: string;
  sub?: string;
  subLink?: boolean;
  onSubClick?: () => void;
};

const MetricCard: React.FC<MetricCardProps> = ({
  icon, iconBg, iconColor, title, value, change, changeColor, sub, subLink, onSubClick,
}) => (
  <div className="metric-card" style={{
    background: "#fff",
    border: "1px solid #E5E7EB",
    borderRadius: 14,
    padding: "18px 20px",
    transition: "box-shadow 0.15s",
    position: "relative",
  }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
      <div style={{
        width: 36, height: 36, borderRadius: 9, background: iconBg,
        display: "flex", alignItems: "center", justifyContent: "center", color: iconColor,
      }}>
        {icon}
      </div>
      <div style={{ textAlign: "right" }}>
        <span style={{ fontSize: 11, fontWeight: 600, color: changeColor }}>{change}</span>
        {sub && (
          <div>
            {subLink ? (
              <button onClick={onSubClick} style={{
                fontSize: 11, color: "#16A34A", fontWeight: 600,
                background: "none", border: "none", cursor: "pointer", padding: 0,
              }}>{sub}</button>
            ) : (
              <span style={{ fontSize: 11, color: "#9CA3AF" }}>{sub}</span>
            )}
          </div>
        )}
      </div>
    </div>
    <p style={{ fontSize: 12, color: "#9CA3AF", margin: "0 0 4px", fontWeight: 500 }}>{title}</p>
    <p style={{ fontSize: 26, fontWeight: 700, color: "#111827", margin: 0, lineHeight: 1.1 }}>{value}</p>
  </div>
);