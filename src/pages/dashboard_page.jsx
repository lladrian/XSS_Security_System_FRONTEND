import { useAuth } from "./../contexts/auth_context";

const Dashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <button
          onClick={logout}
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-2">Welcome, {user.firstName} {user.lastName}</h2>
        <p>Email: {user.email}</p>
        <p>User ID: {user._id}</p>
      </div>
    </div>
  );
};

export default Dashboard;
