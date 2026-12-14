import fs from "node:fs";
import path from "node:path";
// import mysql, { RowDataPacket } from "mysql2/promise";

// const db = mysql.createPool({
//   host: "localhost",
//   port: 3307,
//   user: "root",
//   password: "guo1991",
//   database: "user",
//   allowPublicKeyRetrieval: true,
// });

export default async function ServerCom() {
  // const [rows] = await db.query<RowDataPacket[]>("SELECT * FROM user");
  console.log(process.cwd());
  // 读取本地 JSON 文件
  const jsonFilePath = path.join(process.cwd(), "src", "lib", "data.json");
  const jsonData = fs.readFileSync(jsonFilePath, "utf-8");

  const data = JSON.parse(jsonData);
  console.log("JSON 数据:", data);
  return (
    <div className="flex flex-col flex-1 items-center justify-start pt-8 bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-3xl font-bold">欢迎来到服务端组件</h1>
      <p className="mt-4 text-lg text-gray-700 dark:text-gray-300">
        这是一个服务端组件示例，展示了从数据库和本地 JSON 文件中获取数据。
      </p>
      <div className="mt-8 w-full max-w-5xl space-y-4 px-4">
        <h2 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-gray-100">
          数据库用户列表
        </h2>
        {/* <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {rows.map((row) => (
            <div
              key={row.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-700 dark:bg-slate-900"
            >
              <div className="mb-4 flex items-center justify-between">
                <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                  {row.name}
                </p>
              </div>

              <div className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                <p>
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    年龄：
                  </span>
                  {row.age}
                </p>
                <p>
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    性别：
                  </span>
                  {row.gender}
                </p>
                <p>
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    邮箱：
                  </span>
                  {row.email}
                </p>
                <p>
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    个人签名：
                  </span>
                  {row.signature}
                </p>
                <p>
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    兴趣爱好：
                  </span>
                  {row.hobbies}
                </p>
              </div>
            </div>
          ))}
        </div> */}
      </div>
      <div className="mt-6 w-full space-y-4">
        <h2 className="text-xl font-semibold">本地 JSON 数据：</h2>
        <div className="rounded-lg border border-gray-300 p-4 shadow-sm dark:border-gray-700">
          <p className="text-lg font-medium text-gray-800 dark:text-gray-200">
            名称: {data.name}
          </p>
          {/* 展示年龄和城市 */}
          <p className="text-gray-600 dark:text-gray-400">年龄: {data.age}</p>
          <p className="text-gray-600 dark:text-gray-400">城市: {data.city}</p>
        </div>
      </div>
    </div>
  );
}
