import { redirect } from "next/navigation";

export default async function CategoriesPage({ searchParams }) {
  const params = await searchParams;
  const cat = params?.cat || "";
  redirect(cat ? `/?cat=${cat}` : "/");
}
