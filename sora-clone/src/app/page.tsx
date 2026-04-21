"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("video");

  const handleGenerate = () => {
    if (!prompt) return;
    setIsGenerating(true);
    setGeneratedVideo(null);
    setGeneratedImage(null);

    // Simulate generation delay
    setTimeout(() => {
      setIsGenerating(false);
      if (activeTab === "video") {
        setGeneratedVideo("https://www.w3schools.com/html/mov_bbb.mp4"); // Placeholder video
      } else {
        setGeneratedImage("https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?q=80&w=2070&auto=format&fit=crop"); // Placeholder image
      }
    }, 3000);
  };

  return (
    <main className="min-h-screen bg-black text-white p-8 font-sans selection:bg-white selection:text-black">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Header */}
        <header className="text-center space-y-4 pt-12">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold tracking-tighter"
          >
            Sora<span className="text-gray-500">Clone</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Create realistic and imaginative scenes from text instructions.
          </motion.p>
        </header>

        {/* Main Interface */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Controls */}
          <Card className="lg:col-span-1 bg-zinc-900 border-zinc-800 text-white">
            <CardHeader>
              <CardTitle>Generation Settings</CardTitle>
              <CardDescription className="text-zinc-400">Configure your output</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300">Mode</label>
                <div className="flex space-x-2 bg-zinc-950 p-1 rounded-lg">
                  <button 
                    onClick={() => setActiveTab("video")}
                    className={`flex-1 py-2 text-sm rounded-md transition-colors ${activeTab === "video" ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-white"}`}
                  >
                    Video
                  </button>
                  <button 
                    onClick={() => setActiveTab("image")}
                    className={`flex-1 py-2 text-sm rounded-md transition-colors ${activeTab === "image" ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-white"}`}
                  >
                    Image
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300">Prompt</label>
                <Textarea 
                  placeholder="Describe the scene you want to generate..." 
                  className="bg-zinc-950 border-zinc-800 text-white min-h-[150px] resize-none focus-visible:ring-zinc-700"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                />
              </div>

              {activeTab === "video" && (
                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-300">Duration (seconds)</label>
                  <Input type="number" defaultValue={5} min={1} max={60} className="bg-zinc-950 border-zinc-800 text-white focus-visible:ring-zinc-700" />
                </div>
              )}
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300">Aspect Ratio</label>
                <select className="w-full h-10 rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-700">
                  <option value="16:9">16:9 (Widescreen)</option>
                  <option value="9:16">9:16 (Vertical)</option>
                  <option value="1:1">1:1 (Square)</option>
                </select>
              </div>
            </CardContent>
            <CardFooter>
              <Button 
                className="w-full bg-white text-black hover:bg-zinc-200 font-semibold"
                onClick={handleGenerate}
                disabled={!prompt || isGenerating}
              >
                {isGenerating ? (
                  <span className="flex items-center space-x-2">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generating...
                  </span>
                ) : (
                  `Generate ${activeTab === "video" ? "Video" : "Image"}`
                )}
              </Button>
            </CardFooter>
          </Card>

          {/* Output Area */}
          <div className="lg:col-span-2 bg-zinc-900/50 border border-zinc-800 rounded-xl overflow-hidden flex items-center justify-center min-h-[400px] lg:min-h-[600px] relative">
            {isGenerating ? (
              <div className="flex flex-col items-center space-y-4">
                <div className="w-16 h-16 border-4 border-zinc-800 border-t-white rounded-full animate-spin"></div>
                <p className="text-zinc-400 animate-pulse">Creating your masterpiece...</p>
              </div>
            ) : generatedVideo ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full h-full"
              >
                <video 
                  src={generatedVideo} 
                  controls 
                  autoPlay 
                  loop 
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ) : generatedImage ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full h-full"
              >
                <img 
                  src={generatedImage} 
                  alt="Generated" 
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ) : (
              <div className="text-center space-y-4 p-8">
                <div className="w-20 h-20 mx-auto bg-zinc-800 rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-500"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
                </div>
                <p className="text-zinc-500 max-w-md mx-auto">
                  Enter a prompt and click generate to see your creation here. The more detailed your prompt, the better the result.
                </p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Gallery Section */}
        <section className="pt-12 space-y-8">
          <h2 className="text-3xl font-bold tracking-tight">Recent Generations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="group relative rounded-xl overflow-hidden bg-zinc-900 aspect-video border border-zinc-800">
                <img 
                  src={`https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?q=80&w=800&auto=format&fit=crop&sig=${i}`} 
                  alt={`Gallery item ${i}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <p className="text-sm text-white line-clamp-2">A cinematic shot of a futuristic city at night with flying cars and neon lights.</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
