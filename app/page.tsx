'use client';
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";
import { useRouter } from "next/navigation";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [numImages, setNumImages] = useState("1");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleGenerate = async () => {
    setLoading(true);
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, numImages }),
    });
    const data = await res.json();
    setLoading(false);
    // Pass images as query param (base64 can be large, so use sessionStorage)
    if (data.images) {
      sessionStorage.setItem("generatedImages", JSON.stringify(data.images));
      router.push("/generated-imgs");
    }
  };

  return (
    <div className="flex flex-col bg-white min-h-screen">
      {/* Header Section */}
      <div
        style={{
          backgroundImage: `url('/bg-img.jpg')`,
          backgroundPosition: "center",
          backgroundSize: 'cover',
          opacity: 0.9,
        }}
        className="relative w-full bg-black h-120"
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
          <h1 className="text-white font-bold text-4xl mb-4">
            AI Image Generator
          </h1>
          <p className="text-white/90 text-xl max-w-3xl">
            Convert your ideas into high quality
          </p>
          {/* Search bar */}
          <div className="w-full max-w-3xl mt-8 px-4">
            <div className="flex shadow-lg rounded-full bg-white border overflow-hidden sm:px-0">
              <Input
                className="flex-1 w-full border-none h-14 px-4 bg-white text-base"
                type="text"
                placeholder="Enter your idea here..."
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
              />
              <div className="flex border-l bg-white items-center">
                <Select value={numImages} onValueChange={setNumImages}>
                  <SelectTrigger className="h-14 w-28 border-0">
                    <span>Images</span>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 Image</SelectItem>
                    <SelectItem value="2">2 Images</SelectItem>
                    <SelectItem value="4">4 Images</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button
                className="h-14 px-4 rounded-none text-white font-semibold whitespace-nowrap"
                onClick={handleGenerate}
                disabled={loading || !prompt}
              >
                <span className="flex items-center w-24">
                  {loading ? "Generating..." : "Generate"}
                </span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}