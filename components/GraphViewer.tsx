"use client";

import dynamic from "next/dynamic";

const ForceGraph2D = dynamic(() => import("react-force-graph-2d"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full text-gray-500">
      Loading Graph...
    </div>
  ),
});

const MyGraphViewer = ({ data }: { data: any }) => {
  return (
    <div className="w-full h-full border rounded-xl overflow-hidden bg-gray-50 dark:bg-gray-900 shadow-inner relative">
      <div className="absolute top-4 left-4 z-10 bg-white/80 dark:bg-black/80 backdrop-blur px-3 py-1 rounded-full text-xs font-mono text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-800">
        Knowledge Graph
      </div>
      <ForceGraph2D
        graphData={data}
        nodeLabel="name"
        nodeAutoColorBy="group"
        linkDirectionalParticles={2}
        linkDirectionalParticleSpeed={(d) => 0.005} // Slow particles
        backgroundColor="rgba(0,0,0,0)" // Transparent to let container bg show
        width={800} // Ideally this should be responsive hooks
        height={600}
      />
    </div>
  );
};

export default MyGraphViewer;
