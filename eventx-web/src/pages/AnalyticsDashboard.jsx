import React, { useEffect, useState } from "react";
import axios from "axios";
import {
   BarChart,
   Bar,
   PieChart,
   Pie,
   Cell,
   LineChart,
   Line,
   XAxis,
   YAxis,
   Tooltip,
   Legend,
   ResponsiveContainer,
} from "recharts";

export default function AnalyticsDashboard() {
   const [data, setData] = useState({ age: [], gender: [], location: [] });

   useEffect(() => {
      const fetchAnalytics = async () => {
         try {
            const res = await axios.get("/api/analytics/summary", {
               headers: {
                  Authorization: `Bearer ${localStorage.getItem("token")}`,
               },
            });
            setData(res.data);
         } catch (error) {
            console.error("Error fetching analytics:", error);
         }
      };

      fetchAnalytics();
   }, []);

   const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

   return (
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         {/* Age Distribution */}
         <div className="bg-white shadow rounded-xl p-4">
            <h2 className="text-lg font-bold mb-4">Age Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
               <BarChart data={data.age}>
                  <XAxis dataKey="range" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="count" fill="#8884d8" />
               </BarChart>
            </ResponsiveContainer>
         </div>

         {/* Gender Distribution */}
         <div className="bg-white shadow rounded-xl p-4">
            <h2 className="text-lg font-bold mb-4">Gender</h2>
            <ResponsiveContainer width="100%" height={300}>
               <PieChart>
                  <Pie
                     data={data.gender}
                     dataKey="count"
                     nameKey="gender"
                     cx="50%"
                     cy="50%"
                     outerRadius={100}
                     fill="#8884d8"
                     label
                  >
                     {data.gender.map((entry, index) => (
                        <Cell
                           key={`cell-${index}`}
                           fill={COLORS[index % COLORS.length]}
                        />
                     ))}
                  </Pie>
                  <Tooltip />
               </PieChart>
            </ResponsiveContainer>
         </div>

         {/* Location Trends */}
         <div className="bg-white shadow rounded-xl p-4">
            <h2 className="text-lg font-bold mb-4">Location Trends</h2>
            <ResponsiveContainer width="100%" height={300}>
               <LineChart data={data.location}>
                  <XAxis dataKey="city" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="count" stroke="#82ca9d" />
               </LineChart>
            </ResponsiveContainer>
         </div>
      </div>
   );
}
