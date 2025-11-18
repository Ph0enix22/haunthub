import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  color: 'purple' | 'orange' | 'green';
}

const colorClasses = {
  purple: 'text-haunted-purple',
  orange: 'text-haunted-orange',
  green: 'text-haunted-green',
};

export default function StatsCard({ icon: Icon, label, value, color }: StatsCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      className="bg-gray-800 p-4 rounded-lg"
    >
      <div className="flex items-center gap-3">
        <Icon className={`w-8 h-8 ${colorClasses[color]}`} />
        <div>
          <div className="text-2xl font-bold text-white">{value}</div>
          <div className="text-sm text-gray-400">{label}</div>
        </div>
      </div>
    </motion.div>
  );
}
