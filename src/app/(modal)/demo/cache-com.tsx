import { Suspense } from "react";
import Image from "next/image";

const DynamicImage = async () => {
  const randomImage = await fetch("https://www.loliapi.com/acg/pc?type=json");
  const data = await randomImage.json();
  return (
    <Image
      width={500}
      height={500}
      src={data.url}
      alt="random image"
      loading="eager"
      unoptimized
    />
  );
};

export default async function Home() {
  return (
    <div>
      <h1>Home</h1>
      <Suspense fallback={<div>Loading...</div>}>
        <DynamicImage />
      </Suspense>
    </div>
  );
}
