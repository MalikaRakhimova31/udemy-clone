export default function Container({ children }: { children: React.ReactNode }) {
  return (
    <div className="px-8 max-w-[1440px] mx-auto bg-transparent">{children}</div>
  );
}
