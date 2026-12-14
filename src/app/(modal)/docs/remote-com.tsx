import { MDXRemote } from "next-mdx-remote-client/rsc";

export default async function Home() {
  "use cache";
  const res = await fetch("https://zagcool.com/demo.mdx");
  const source = await res.text();
  return <MDXRemote source={source} />;
}
