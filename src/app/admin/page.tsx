import { getCategories } from "@/lib/actions";
import AdminDashboard from "@/components/AdminDashboard";

export default async function AdminPage() {
  const categories = await getCategories();
  
  return <AdminDashboard initialCategories={categories} />;
}
