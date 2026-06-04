import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAnalyticsOverview } from "@/redux/slices/analyticsSlice";
import { Card } from "@/components/ui/Card";
import type { AppDispatch, RootState } from "@/redux/store";
import { Users, FileText, Activity, UserCheck } from "lucide-react";

const statCards = [
  { key: "totalUsers", label: "Total Users", icon: Users, color: "text-blue-600 bg-blue-100 dark:bg-blue-900/30" },
  { key: "activeUsers", label: "Active Users", icon: UserCheck, color: "text-green-600 bg-green-100 dark:bg-green-900/30" },
  { key: "totalContent", label: "Total Content", icon: FileText, color: "text-purple-600 bg-purple-100 dark:bg-purple-900/30" },
  { key: "publishedContent", label: "Published", icon: Activity, color: "text-amber-600 bg-amber-100 dark:bg-amber-900/30" },
];

export function DashboardPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { overview, loading } = useSelector((state: RootState) => state.analytics);

  useEffect(() => {
    dispatch(fetchAnalyticsOverview());
  }, [dispatch]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Dashboard</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">Overview of your application</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          const value = overview ? (overview as any)[stat.key] : "—";
          return (
            <Card key={stat.key}>
              <div className="flex items-center gap-4">
                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon size={24} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    {loading ? "..." : value}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Recent Activity" subtitle="Latest actions across the system">
          {loading ? (
            <p className="text-sm text-gray-500">Loading...</p>
          ) : (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Analytics data will be populated as users interact with the system.
            </p>
          )}
        </Card>

        <Card title="Quick Actions">
          <div className="space-y-2">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Use the sidebar to manage users, content, and roles.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
