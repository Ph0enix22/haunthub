import { motion } from 'framer-motion';
import { Shield, AlertTriangle, CheckCircle, Activity, Wifi, Server, Monitor } from 'lucide-react';

interface NetworkNode {
  id: string;
  ip: string;
  type: 'source' | 'destination' | 'gateway' | 'server';
  threat: boolean;
  x: number;
  y: number;
}

interface NetworkVisualizationProps {
  sourceIP: string;
  destinationIP: string;
  protocol: string;
  isAnomaly: boolean;
  severity: string;
}

export default function NetworkVisualization({
  sourceIP,
  destinationIP,
  protocol,
  isAnomaly,
  severity
}: NetworkVisualizationProps) {
  const nodes: NetworkNode[] = [
    { id: 'source', ip: sourceIP, type: 'source', threat: isAnomaly, x: 10, y: 50 },
    { id: 'gateway', ip: '192.168.1.1', type: 'gateway', threat: false, x: 35, y: 50 },
    { id: 'internet', ip: 'Internet', type: 'server', threat: false, x: 60, y: 50 },
    { id: 'dest', ip: destinationIP, type: 'destination', threat: isAnomaly, x: 85, y: 50 },
  ];

  const getNodeIcon = (type: string) => {
    switch (type) {
      case 'source': return <Monitor className="w-6 h-6" />;
      case 'gateway': return <Wifi className="w-6 h-6" />;
      case 'server': return <Server className="w-6 h-6" />;
      case 'destination': return <Activity className="w-6 h-6" />;
    }
  };

  const getSeverityColor = () => {
    if (!isAnomaly) return 'text-haunted-green';
    switch (severity) {
      case 'high': return 'text-red-500';
      case 'medium': return 'text-haunted-orange';
      default: return 'text-yellow-500';
    }
  };

  return (
    <div className="bg-gray-900 rounded-lg p-6 border-2 border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-haunted-purple" />
          Network Traffic Flow
        </h3>
        <div className={`flex items-center gap-2 ${getSeverityColor()}`}>
          {isAnomaly ? (
            <>
              <AlertTriangle className="w-5 h-5" />
              <span className="font-bold">{severity.toUpperCase()} THREAT</span>
            </>
          ) : (
            <>
              <CheckCircle className="w-5 h-5" />
              <span className="font-bold">NORMAL</span>
            </>
          )}
        </div>
      </div>

      {/* Network Diagram */}
      <div className="relative h-64 bg-gray-950 rounded-lg border border-gray-800 overflow-hidden">
        {/* Grid Background */}
        <div className="absolute inset-0 opacity-20">
          {[...Array(10)].map((_, i) => (
            <div key={`h-${i}`} className="absolute w-full border-t border-gray-700" style={{ top: `${i * 10}%` }} />
          ))}
          {[...Array(10)].map((_, i) => (
            <div key={`v-${i}`} className="absolute h-full border-l border-gray-700" style={{ left: `${i * 10}%` }} />
          ))}
        </div>

        {/* Connection Lines */}
        <svg className="absolute inset-0 w-full h-full">
          {nodes.slice(0, -1).map((node, i) => {
            const nextNode = nodes[i + 1];
            return (
              <motion.line
                key={`line-${i}`}
                x1={`${node.x}%`}
                y1={`${node.y}%`}
                x2={`${nextNode.x}%`}
                y2={`${nextNode.y}%`}
                stroke={isAnomaly ? '#ef4444' : '#10B981'}
                strokeWidth="2"
                strokeDasharray="5,5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: i * 0.3 }}
              />
            );
          })}
        </svg>

        {/* Animated Packets */}
        {nodes.slice(0, -1).map((node, i) => {
          const nextNode = nodes[i + 1];
          return (
            <motion.div
              key={`packet-${i}`}
              className={`absolute w-3 h-3 rounded-full ${isAnomaly ? 'bg-red-500' : 'bg-haunted-green'}`}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              animate={{
                left: [`${node.x}%`, `${nextNode.x}%`],
                top: [`${node.y}%`, `${nextNode.y}%`],
              }}
              transition={{
                duration: 1,
                delay: i * 0.3,
                repeat: Infinity,
                repeatDelay: 1,
              }}
            />
          );
        })}

        {/* Nodes */}
        {nodes.map((node, i) => (
          <motion.div
            key={node.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: i * 0.2 }}
            className="absolute transform -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
          >
            <div className={`relative ${node.threat ? 'animate-pulse' : ''}`}>
              {/* Node Circle */}
              <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                node.threat 
                  ? 'bg-red-900 border-2 border-red-500' 
                  : 'bg-gray-800 border-2 border-haunted-green'
              }`}>
                <div className={node.threat ? 'text-red-400' : 'text-haunted-green'}>
                  {getNodeIcon(node.type)}
                </div>
              </div>

              {/* Threat Indicator */}
              {node.threat && (
                <motion.div
                  animate={{ scale: [1, 1.5, 1], opacity: [1, 0, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 rounded-full border-2 border-red-500"
                />
              )}

              {/* Label */}
              <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                <div className="text-xs font-bold text-white bg-gray-800 px-2 py-1 rounded border border-gray-700">
                  {node.ip}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Protocol Info */}
      <div className="mt-4 grid grid-cols-3 gap-4">
        <div className="bg-gray-800 p-3 rounded-lg">
          <div className="text-xs text-gray-400 mb-1">Protocol</div>
          <div className="text-sm font-bold text-white">{protocol}</div>
        </div>
        <div className="bg-gray-800 p-3 rounded-lg">
          <div className="text-xs text-gray-400 mb-1">Source</div>
          <div className="text-sm font-bold text-white truncate">{sourceIP}</div>
        </div>
        <div className="bg-gray-800 p-3 rounded-lg">
          <div className="text-xs text-gray-400 mb-1">Destination</div>
          <div className="text-sm font-bold text-white truncate">{destinationIP}</div>
        </div>
      </div>
    </div>
  );
}
