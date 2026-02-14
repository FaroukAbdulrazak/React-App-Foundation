import { useAuthStore } from "@/app/store/auth.store";

const DashboardPage = () => {
  const { token } = useAuthStore();
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <p>Your token: {token}</p>
    </div>
  );
};

export default DashboardPage;
