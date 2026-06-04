import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, deleteUser } from "@/redux/slices/userSlice";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { Table, type Column } from "@/components/ui/Table";
import { Badge } from "@/components/ui/Badge";
import { Pagination } from "@/components/ui/Pagination";
import { Modal } from "@/components/ui/Modal";
import { formatDate } from "@/lib/utils";
import type { User } from "@/types";
import type { AppDispatch, RootState } from "@/redux/store";
import { Search, Plus, Trash2, Edit } from "lucide-react";

export function UserList() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { users, total, page, totalPages, loading } = useSelector((state: RootState) => state.users);
  const [search, setSearch] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<User | null>(null);

  useEffect(() => {
    dispatch(fetchUsers({ page, search }));
  }, [dispatch, page, search]);

  function handleDelete() {
    if (deleteTarget) {
      dispatch(deleteUser(deleteTarget._id));
      setDeleteTarget(null);
    }
  }

  const columns: Column<User>[] = [
    { key: "name", header: "Name", render: (u) => <span className="font-medium">{u.name}</span> },
    { key: "email", header: "Email" },
    { key: "role", header: "Role", render: (u) => <Badge>{u.role?.name || "—"}</Badge> },
    {
      key: "isActive",
      header: "Status",
      render: (u) => (
        <Badge variant={u.isActive ? "success" : "danger"}>{u.isActive ? "Active" : "Inactive"}</Badge>
      ),
    },
    { key: "createdAt", header: "Joined", render: (u) => formatDate(u.createdAt) },
    {
      key: "actions",
      header: "",
      render: (u) => (
        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
          <button onClick={() => navigate(`/users/${u._id}/edit`)} className="rounded p-1 text-gray-400 hover:text-primary-600">
            <Edit size={16} />
          </button>
          <button onClick={() => setDeleteTarget(u)} className="rounded p-1 text-gray-400 hover:text-red-600">
            <Trash2 size={16} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Users</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">{total} total users</p>
        </div>
        <Button onClick={() => navigate("/users/new")}>
          <Plus size={18} />
          Add User
        </Button>
      </div>

      <Card>
        <div className="mb-4">
          <div className="relative max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              placeholder="Search users..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-gray-300 py-2 pl-10 pr-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
            />
          </div>
        </div>
        <Table columns={columns} data={users} keyExtractor={(u) => u._id} loading={loading} emptyMessage="No users found" />
        <Pagination page={page} totalPages={totalPages} onPageChange={(p) => dispatch(fetchUsers({ page: p, search }))} />
      </Card>

      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete User" size="sm">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Are you sure you want to delete <strong>{deleteTarget?.name}</strong>? This action cannot be undone.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setDeleteTarget(null)}>Cancel</Button>
          <Button variant="danger" onClick={handleDelete}>Delete</Button>
        </div>
      </Modal>
    </div>
  );
}
