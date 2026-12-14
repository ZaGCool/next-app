"use client";
export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-3xl font-bold text-red-500">发生错误</h1>
      <p className="mt-2 text-gray-700 dark:text-gray-300">{error.message}</p>
      <button
        onClick={reset}
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        重试
      </button>
    </div>
  );
}
