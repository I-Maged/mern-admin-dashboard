import { useSelector } from "react-redux";
import type { RootState } from "@/redux/store";

export function useAuth() {
  return useSelector((state: RootState) => state.auth);
}

export function usePermission(permission: string) {
  const { user } = useAuth();
  return user?.role?.permissions?.includes(permission) ?? false;
}
