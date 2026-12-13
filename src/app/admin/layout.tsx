export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="w-full flex-1 bg-parchment-50">{children}</div>;
}
