"use client";

import ErrorMessage from "@/components/ui/ErrorMessage";

export default function RootError({ error }: { error: Error }) {
  console.error(error);
  return <ErrorMessage message={"Terjadi masalah pada halaman utama."} />;
}
