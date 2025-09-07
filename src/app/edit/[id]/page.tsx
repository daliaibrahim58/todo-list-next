import Todo from "@/app/components/Todo";
import fetchTodo from "@/lib/fetchTodo";
import { notFound } from "next/navigation";

export const revalidate = 0;

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function page({ params }: Props) {
  const awaitedParams = await params;
  const id = awaitedParams.id;
  const todo = await fetchTodo(id);

  if (!todo) notFound();

  return <Todo {...todo} />;
}
