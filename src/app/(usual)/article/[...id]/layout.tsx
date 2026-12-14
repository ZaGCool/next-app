import type { Metadata, ResolvingMetadata } from "next";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { id } = await params;
  const resolvedParent = await parent;
  console.log("id", id);
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  if (!res.ok) {
    return { title: "文章未找到" };
  }
  const data = await res.json();

  const previousImages = resolvedParent.openGraph?.images || [];

  return {
    title: data.title,
    description: data.body.slice(0, 150),
    keywords: [data.title],
    openGraph: {
      images: ["/some-zag-page-image.jpg", ...previousImages],
    },
  };
}

export default function ArticleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div>{children}</div>;
}
