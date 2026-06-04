import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { createUser, updateUser, fetchUsers } from "@/redux/slices/userSlice";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import type { AppDispatch, RootState } from "@/redux/store";

export function UserForm() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;
  const { users, loading } = useSelector((state: RootState) => state.users);
  const existingUser = users.find((u) => u._id === id);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isEdit && existingUser) {
      setName(existingUser.name);
      setEmail(existingUser.email);
    }
  }, [isEdit, existingUser]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    try {
      if (isEdit) {
        await dispatch(updateUser({ id: id!, body: { name, email } })).unwrap();
      } else {
        await dispatch(createUser({ name, email, password })).unwrap();
      }
      navigate("/users");
    } catch (err) {
      setError(err as string);
    }
  }

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          {isEdit ? "Edit User" : "Add User"}
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {isEdit ? "Update user details" : "Create a new user account"}
        </p>
      </div>

      <Card>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          {!isEdit && (
            <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
          )}
          {error && <p className="text-sm text-red-500">{error}</p>}
          <div className="flex justify-end gap-3">
            <Button type="button" variant="secondary" onClick={() => navigate("/users")}>
              Cancel
            </Button>
            <Button type="submit" loading={loading}>
              {isEdit ? "Save Changes" : "Create User"}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
