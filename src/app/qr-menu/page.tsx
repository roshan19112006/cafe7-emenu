import { redirect } from 'next/navigation';

export default function QrMenuRedirect({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const table = searchParams?.table;
  if (table) {
    redirect(`/?table=${encodeURIComponent(String(table))}`);
  }
  redirect('/');
}
