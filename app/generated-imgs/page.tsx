'use client';
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const GeneratedImages = () => {
  const [images, setImages] = useState<string[]>([]);
  const router = useRouter();

  useEffect(() => {
    const imgs = sessionStorage.getItem("generatedImages");
    if (imgs) {
      setImages(JSON.parse(imgs));
    }
  }, []);

  const handleDownload = (img: string, idx: number) => {
    const link = document.createElement("a");
    link.href = img;
    link.download = `generated-image-${idx + 1}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div>
      <div className="flex flex-col items-center mt-8">
        <button
          className="mb-6 px-4 py-2 bg-black text-white rounded cursor-pointer"
          onClick={() => router.push("/")}
        >
          ← Back to Home
        </button>
        <h1 className="text-2xl font-bold mb-4">Images</h1>
        <div className="flex flex-col gap-8 items-center w-full">
          {images.map((img, idx) => (
            <div key={idx} className="flex flex-col items-center w-full">
              <img
                src={img}
                alt={`Generated ${idx + 1}`}
                style={{ width: "80vw", height: "70vh", objectFit: "cover" }}
                className="rounded-lg border"
              />
              <button
                className="mt-2 px-3 py-1 bg-blue-600 text-white rounded cursor-pointer"
                onClick={() => handleDownload(img, idx)}
              >
                Download
              </button>
            </div>
          ))}
        </div>
        {images.length === 0 && (
          <p className="mt-4 text-lg">No images found. Please generate images first.</p>
        )}
      </div>
    </div>
  );
};

export default GeneratedImages;