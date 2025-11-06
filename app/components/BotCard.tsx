'use client';

import { BotConfig } from '../types';
import { CpuChipIcon, ChartBarIcon, LightBulbIcon } from '@heroicons/react/24/outline';

interface BotCardProps {
  bot: BotConfig;
  onToggle: (id: string) => void;
  onEdit: (id: string) => void;
}

export function BotCard({ bot, onToggle, onEdit }: BotCardProps) {
  const getStrategyIcon = () => {
    switch (bot.strategy) {
      case 'arbitrage':
        return <ChartBarIcon className="h-5 w-5" />;
      case 'sentiment':
        return <LightBulbIcon className="h-5 w-5" />;
      default:
        return <CpuChipIcon className="h-5 w-5" />;
    }
  };

  const getStrategyColor = () => {
    switch (bot.strategy) {
      case 'arbitrage':
        return 'text-blue-500';
      case 'sentiment':
        return 'text-purple-500';
      default:
        return 'text-green-500';
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 shadow-lg border border-gray-700">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={getStrategyColor()}>{getStrategyIcon()}</div>
          <div>
            <h3 className="text-lg font-semibold text-white">{bot.name}</h3>
            <p className="text-sm text-gray-400 capitalize">{bot.strategy} Strategy</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => onToggle(bot.id)}
            className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
              bot.isActive
                ? 'bg-green-500 text-white hover:bg-green-600'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            {bot.isActive ? 'Active' : 'Inactive'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-xs text-gray-400 mb-1">Trading Pair</p>
          <p className="text-sm font-medium text-white">{bot.tradingPair}</p>
        </div>
        <div>
          <p className="text-xs text-gray-400 mb-1">Budget</p>
          <p className="text-sm font-medium text-white">{bot.budgetAllocation} MON</p>
        </div>
        <div>
          <p className="text-xs text-gray-400 mb-1">Stop Loss</p>
          <p className="text-sm font-medium text-red-400">{bot.stopLoss}%</p>
        </div>
        <div>
          <p className="text-xs text-gray-400 mb-1">Profit Target</p>
          <p className="text-sm font-medium text-green-400">{bot.profitTarget}%</p>
        </div>
      </div>

      <button
        onClick={() => onEdit(bot.id)}
        className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors text-sm"
      >
        Configure Bot
      </button>
    </div>
  );
}
