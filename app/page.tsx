"use client";

import HealthCheck from "@/components/HealthCheck";
import ChatInterface from "@/components/ChatInterface";
import MyGraphViewer from "@/components/GraphViewer";
import { mockGraphData } from "@/lib/mockData";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 dark:bg-[#0a0a0a] text-zinc-900 dark:text-zinc-100 font-sans">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
            P
          </div>
          <h1 className="text-xl font-bold tracking-tight">
            Pashto Semantic Graph
          </h1>
        </div>
        <div className="text-sm text-gray-500">v0.1.0 • EMLDS Project</div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-10 flex flex-col lg:flex-row gap-8 overflow-hidden h-[calc(100vh-73px)]">
        {/* Left Panel: Graph Visualization (Takes up 2/3 space) */}
        <section className="flex-1 lg:flex-[2] flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Semantic Explorer</h2>
            <HealthCheck />
          </div>

          <div className="flex-1 min-h-[400px]">
            <MyGraphViewer data={mockGraphData} />
          </div>
        </section>

        {/* Right Panel: Chat Interface (Takes up 1/3 space) */}
        <section className="flex-1 lg:flex-1 flex flex-col gap-4">
          <h2 className="text-xl font-semibold">AI Assistant</h2>
          <div className="flex-1">
            <ChatInterface />
          </div>
        </section>
      </main>
    </div>
  );
}
