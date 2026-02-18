import React, { useEffect, useState } from "react";
import { FiAlertCircle, FiCheckCircle } from "react-icons/fi";

/* ---------------- TYPES ---------------- */

type InventoryItem = {
  id: number;
  name: string;
  sku: string;
  quantity: number;
  minimumStock: number;
};

/* ---------------- COMPONENT ---------------- */

const Inventory: React.FC = () => {
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // ❌ Backend removed – using static data
    setTimeout(() => {
      setInventory([
        {
          id: 1,
          name: "Premium Wellness Kit",
          sku: "PWK-2024-001",
          quantity: 150,
          minimumStock: 50,
        },
        {
          id: 2,
          name: "Bio-Organic Essentials",
          sku: "BIO-2024-001",
          quantity: 35,
          minimumStock: 50,
        },
        {
          id: 3,
          name: "Herbal Extract Series",
          sku: "HES-2024-001",
          quantity: 200,
          minimumStock: 75,
        },
      ]);
      setLoading(false);
    }, 600);
  }, []);

  const lowStockCount = inventory.filter(
    (item) => item.quantity <= item.minimumStock
  ).length;

  const lowStockPercentage =
    inventory.length > 0
      ? Math.round((lowStockCount / inventory.length) * 100)
      : 0;

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-blue-500" />
      </div>
    );
  }

  return (
    <div className="flex-1 bg-gradient-to-b from-slate-50 to-slate-100 p-10">
      {/* ---------------- METRICS ---------------- */}
      <div className="flex gap-6 mb-10 overflow-x-auto">
        {/* Total Items */}
        <div className="min-w-[200px] rounded-2xl bg-gradient-to-br from-emerald-300 to-green-400 p-4 shadow-md">
          <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-white/30 mb-2">
            <FiCheckCircle className="text-xl" />
          </div>
          <p className="text-xs font-medium text-black/70">Total Items</p>
          <p className="text-2xl font-bold">{inventory.length}</p>
        </div>

        {/* Low Stock */}
        <div className="min-w-[200px] rounded-2xl bg-gradient-to-br from-pink-300 to-rose-400 p-4 shadow-md">
          <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-white/30 mb-2">
            <FiAlertCircle className="text-xl" />
          </div>
          <p className="text-xs font-medium text-black/70">
            Low Stock Items
          </p>
          <p className="text-2xl font-bold">{lowStockCount}</p>
          <p className="text-xs font-semibold text-red-700">
            {lowStockPercentage}% of inventory
          </p>
        </div>

        {/* In Stock */}
        <div className="min-w-[200px] rounded-2xl bg-gradient-to-br from-yellow-300 to-amber-400 p-4 shadow-md">
          <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-white/30 mb-2">
            <FiCheckCircle className="text-xl" />
          </div>
          <p className="text-xs font-medium text-black/70">In Stock</p>
          <p className="text-2xl font-bold">
            {inventory.length - lowStockCount}
          </p>
          <p className="text-xs font-semibold text-green-700">
            {100 - lowStockPercentage}% of inventory
          </p>
        </div>
      </div>

      {/* ---------------- TABLE ---------------- */}
      <div className="bg-white p-8 rounded-2xl shadow-sm">
        <h2 className="text-xl font-bold mb-6">Inventory Details</h2>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-100 border-b-2">
              <tr>
                {[
                  "Product Name",
                  "SKU",
                  "Current Stock",
                  "Minimum Stock",
                  "Status",
                  "Action Required",
                ].map((h) => (
                  <th
                    key={h}
                    className="p-4 text-left text-xs uppercase tracking-wider text-slate-500"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {inventory.map((item) => {
                const isLowStock =
                  item.quantity <= item.minimumStock;

                return (
                  <tr
                    key={item.id}
                    className="border-b last:border-none"
                  >
                    <td className="p-4 font-semibold">
                      {item.name}
                    </td>
                    <td className="p-4">{item.sku}</td>
                    <td className="p-4">
                      {item.quantity} units
                    </td>
                    <td className="p-4">
                      {item.minimumStock} units
                    </td>
                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold
                          ${
                            isLowStock
                              ? "bg-amber-100 text-amber-600"
                              : "bg-green-100 text-green-600"
                          }`}
                      >
                        {isLowStock ? "Low Stock" : "In Stock"}
                      </span>
                    </td>
                    <td className="p-4 font-semibold">
                      {isLowStock ? (
                        <span className="text-red-600">
                          ⚠️ Reorder needed
                        </span>
                      ) : (
                        <span className="text-green-600">
                          ✓ No action needed
                        </span>
                      )}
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

export default Inventory;
