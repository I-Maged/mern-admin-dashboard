import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchContent, deleteContent } from "@/redux/slices/contentSlice";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Table, type Column } from "@/components/ui/Table";
import { Badge } from "@/components/ui/Badge";
import { Pagination } from "@/components/ui/Pagination";
import { Modal } from "@/components/ui/Modal";
import { formatDate } from "@/lib/utils";
import type { Content } from "@/types";
import type { AppDispatch, RootState } from "@/redux/store";
import { Plus, Trash2, Edit, Search } from "lucide-react";

export function ContentList() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { items, total, page, totalPages, loading } = useSelector((state: RootState) => state.content);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<Content | null>(null);

  useEffect(() => {
    dispatch(fetchContent({ page, search, status: statusFilter || undefined }));
  }, [dispatch, page, search, statusFilter]);

  function handleDelete() {
    if (deleteTarget) {
      dispatch(deleteContent(deleteTarget._id));
      setDeleteTarget(null);
    }
  }

  const columns: Column<Content>[] = [
    { key: "title", header: "Title", render: (c) => <span className="font-medium">{c.title}</span> },
    { key: "author", header: "Author", render: (c) => c.author?.name || "—" },
    {
      key: "status",
      header: "Status",
      render: (c) => (
        <Badge variant={c.status === "published" ? "success" : "warning"}>{c.status}</Badge>
      ),
    },
    { key: "tags", header: "Tags", render: (c) => c.tags?.join(", ") || "—" },
    { key: "createdAt", header: "Created", render: (c) => formatDate(c.createdAt) },
    {
      key: "actions",
      header: "",
      render: (c) => (
        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
          <button onClick={() => navigate(`/content/${c._id}/edit`)} className="rounded p-1 text-gray-400 hover:text-primary-600">
            <Edit size={16} />
          </button>
          <button onClick={() => setDeleteTarget(c)} className="rounded p-1 text-gray-400 hover:text-red-600">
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
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Content</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">{total} items</p>
        </div>
        <Button onClick={() => navigate("/content/new")}>
          <Plus size={18} />
          Add Content
        </Button>
      </div>

      <Card>
        <div className="mb-4 flex flex-wrap gap-3">
          <div className="relative max-w-sm flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              placeholder="Search content..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-gray-300 py-2 pl-10 pr-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
          >
            <option value="">All status</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>
        <Table columns={columns} data={items} keyExtractor={(c) => c._id} loading={loading} emptyMessage="No content found" />
        <Pagination page={page} totalPages={totalPages} onPageChange={(p) => dispatch(fetchContent({ page: p, search, status: statusFilter || undefined }))} />
      </Card>

      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Content" size="sm">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Are you sure you want to delete <strong>{deleteTarget?.title}</strong>?
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setDeleteTarget(null)}>Cancel</Button>
          <Button variant="danger" onClick={handleDelete}>Delete</Button>
        </div>
      </Modal>
    </div>
  );
}
