export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col flex-1 items-center  bg-zinc-50 font-sans dark:bg-black">
      {children}
    </div>
  );
}
