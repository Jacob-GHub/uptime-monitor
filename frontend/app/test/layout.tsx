export default function TestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="h-full antialiased">{children}</div>;
}
