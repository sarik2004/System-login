import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();


  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
    }
  }, []);

  const [search, setSearch] = useState("");

  const [users, setUsers] = useState([
    { id: 1, name: "John Doe", email: "john@gmail.com", role: "Admin", status: "Active" },
    { id: 2, name: "Sarah", email: "sarah@gmail.com", role: "User", status: "Pending" },
    { id: 3, name: "Mike", email: "mike@gmail.com", role: "User", status: "Blocked" },
  ]);


  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.status === "Active").length;
  const blockedUsers = users.filter(u => u.status === "Blocked").length;

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase())
  );


  const deleteUser = (id) => {
    setUsers(users.filter(user => user.id !== id));
  };


  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex">

      {/* SIDEBAR */}
      <aside className="w-72 bg-white/5 border-r border-white/10 p-6 flex flex-col gap-6">
        <h1 className="text-2xl font-bold text-cyan-400">Admin Panel</h1>

        <nav className="flex flex-col gap-3 text-sm">
          <a className="hover:text-cyan-300">📊 Dashboard</a>
          <a className="hover:text-cyan-300">👤 Users</a>
          <a className="hover:text-cyan-300">📦 Orders</a>
          <a className="hover:text-cyan-300">⚙️ Settings</a>
        </nav>

        <button
          onClick={logout}
          className="mt-auto bg-red-500 hover:bg-red-400 text-black font-bold py-2 rounded-lg"
        >
          Logout
        </button>
      </aside>

      {/* MAIN */}
      <div className="flex-1 flex flex-col">

        {/* TOPBAR */}
        <div className="flex justify-between items-center p-5 border-b border-white/10 bg-white/5">
          <h2 className="text-xl font-semibold">Dashboard</h2>

          <input
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-3 py-2 rounded-lg bg-white/10 border border-white/10 text-sm outline-none focus:ring-2 focus:ring-cyan-400"
          />
        </div>

        {/* CONTENT */}
        <div className="p-6 space-y-6">

          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="p-5 rounded-2xl bg-white/10 border border-white/10">
              <h3>Total Users</h3>
              <p className="text-3xl text-cyan-300 font-bold">{totalUsers}</p>
            </div>

            <div className="p-5 rounded-2xl bg-white/10 border border-white/10">
              <h3>Active Users</h3>
              <p className="text-3xl text-green-400 font-bold">{activeUsers}</p>
            </div>

            <div className="p-5 rounded-2xl bg-white/10 border border-white/10">
              <h3>Blocked Users</h3>
              <p className="text-3xl text-red-400 font-bold">{blockedUsers}</p>
            </div>

          </div>

          {/* USERS TABLE */}
          <div className="bg-white/10 border border-white/10 rounded-2xl p-5 overflow-x-auto">

            <h3 className="text-lg font-semibold mb-4">Users List</h3>

            <table className="w-full text-sm">
              <thead className="text-left text-slate-300 border-b border-white/10">
                <tr>
                  <th className="p-2">Name</th>
                  <th className="p-2">Email</th>
                  <th className="p-2">Role</th>
                  <th className="p-2">Status</th>
                  <th className="p-2">Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="border-b border-white/10">

                    <td className="p-2">{user.name}</td>
                    <td className="p-2">{user.email}</td>
                    <td className="p-2">{user.role}</td>

                    <td className="p-2">
                      <span
                        className={`px-2 py-1 rounded text-xs ${
                          user.status === "Active"
                            ? "bg-green-500/20 text-green-400"
                            : user.status === "Blocked"
                            ? "bg-red-500/20 text-red-400"
                            : "bg-yellow-500/20 text-yellow-300"
                        }`}
                      >
                        {user.status}
                      </span>
                    </td>

                    <td className="p-2">
                      <button
                        onClick={() => deleteUser(user.id)}
                        className="px-3 py-1 bg-red-500 hover:bg-red-400 text-black rounded"
                      >
                        Delete
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;