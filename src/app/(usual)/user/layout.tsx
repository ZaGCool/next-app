export default function Layout({
  children,
  sider,
}: {
  children: React.ReactNode;
  sider: React.ReactNode;
}) {
  return (
    <div className="bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-3xl font-bold">用户中心布局</h1>
      <div className="mt-4">
        <div className="flex h-200 ">
          <div className="w-1/4 p-4 bg-emerald-100 rounded shadow dark:bg-gray-800">
            {sider}
          </div>
          <div className="w-3/4 p-4 bg-yellow-100 rounded shadow dark:bg-gray-800">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
