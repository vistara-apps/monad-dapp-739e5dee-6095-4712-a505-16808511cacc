'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { Header } from './components/Header';
import { PerformanceCard } from './components/PerformanceCard';
import { BotCard } from './components/BotCard';
import { TradeHistoryTable } from './components/TradeHistoryTable';
import { CreateBotModal } from './components/CreateBotModal';
import { BotConfig, TradeHistory } from './types';
import {
  CpuChipIcon,
  ChartBarIcon,
  CurrencyDollarIcon,
  CheckCircleIcon,
  PlusIcon,
} from '@heroicons/react/24/outline';

export default function Page() {
  const { isConnected } = useAccount();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bots, setBots] = useState<BotConfig[]>([
    {
      id: '1',
      name: 'Arbitrage Hunter',
      strategy: 'arbitrage',
      isActive: true,
      tradingPair: 'MON/USDC',
      budgetAllocation: 500,
      stopLoss: 5,
      profitTarget: 15,
    },
    {
      id: '2',
      name: 'Sentiment Trader',
      strategy: 'sentiment',
      isActive: false,
      tradingPair: 'MON/ETH',
      budgetAllocation: 250,
      stopLoss: 3,
      profitTarget: 10,
      sentimentThreshold: 0.7,
    },
  ]);

  const [trades] = useState<TradeHistory[]>([
    {
      id: '1',
      timestamp: Date.now() - 3600000,
      pair: 'MON/USDC',
      action: 'buy',
      amount: 100,
      price: 1.25,
      pnl: 12.5,
      sentimentScore: 0.75,
      txHash: '0x123...',
    },
    {
      id: '2',
      timestamp: Date.now() - 7200000,
      pair: 'MON/ETH',
      action: 'sell',
      amount: 50,
      price: 0.0005,
      pnl: -2.3,
      sentimentScore: 0.45,
      txHash: '0x456...',
    },
    {
      id: '3',
      timestamp: Date.now() - 10800000,
      pair: 'MON/USDC',
      action: 'buy',
      amount: 200,
      price: 1.22,
      pnl: 18.7,
      txHash: '0x789...',
    },
  ]);

  const handleToggleBot = (id: string) => {
    setBots(bots.map((bot) => (bot.id === id ? { ...bot, isActive: !bot.isActive } : bot)));
  };

  const handleEditBot = (id: string) => {
    console.log('Edit bot:', id);
  };

  const handleCreateBot = (newBot: BotConfig) => {
    setBots([...bots, newBot]);
  };

  const activeBots = bots.filter((bot) => bot.isActive).length;
  const totalPnL = trades.reduce((sum, trade) => sum + trade.pnl, 0);
  const successRate = (trades.filter((t) => t.pnl > 0).length / trades.length) * 100;

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-gray-950">
        <Header />
        <div className="flex items-center justify-center min-h-[calc(100vh-80px)]">
          <div className="text-center">
            <CpuChipIcon className="h-16 w-16 text-purple-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Connect Your Wallet</h2>
            <p className="text-gray-400">
              Connect your wallet to start using AI-powered trading bots
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Performance Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <PerformanceCard
            title="Total P&L"
            value={`$${totalPnL.toFixed(2)}`}
            change={12.5}
            icon={<CurrencyDollarIcon className="h-6 w-6" />}
          />
          <PerformanceCard
            title="Active Bots"
            value={activeBots}
            icon={<CpuChipIcon className="h-6 w-6" />}
          />
          <PerformanceCard
            title="Total Trades"
            value={trades.length}
            icon={<ChartBarIcon className="h-6 w-6" />}
          />
          <PerformanceCard
            title="Success Rate"
            value={`${successRate.toFixed(1)}%`}
            change={5.2}
            icon={<CheckCircleIcon className="h-6 w-6" />}
          />
        </div>

        {/* Bots Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Trading Bots</h2>
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center space-x-2 bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors shadow-md"
            >
              <PlusIcon className="h-5 w-5" />
              <span>Create Bot</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bots.map((bot) => (
              <BotCard
                key={bot.id}
                bot={bot}
                onToggle={handleToggleBot}
                onEdit={handleEditBot}
              />
            ))}
          </div>
        </div>

        {/* Trade History */}
        <TradeHistoryTable trades={trades} />
      </main>

      <CreateBotModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreateBot}
      />
    </div>
  );
}
