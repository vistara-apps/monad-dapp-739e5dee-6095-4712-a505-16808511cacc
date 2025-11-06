'use client';

import { useState } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';

interface CreateBotModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (bot: any) => void;
}

export function CreateBotModal({ isOpen, onClose, onCreate }: CreateBotModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    strategy: 'arbitrage',
    tradingPair: 'MON/USDC',
    budgetAllocation: 100,
    stopLoss: 5,
    profitTarget: 10,
    sentimentThreshold: 0.6,
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreate({
      ...formData,
      id: Date.now().toString(),
      isActive: false,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <h2 className="text-2xl font-bold text-white">Create New Bot</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Bot Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="My Trading Bot"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Strategy
            </label>
            <select
              value={formData.strategy}
              onChange={(e) => setFormData({ ...formData, strategy: e.target.value })}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="arbitrage">Arbitrage</option>
              <option value="sentiment">Sentiment Analysis</option>
              <option value="hybrid">Hybrid</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Trading Pair
            </label>
            <input
              type="text"
              value={formData.tradingPair}
              onChange={(e) => setFormData({ ...formData, tradingPair: e.target.value })}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="MON/USDC"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Budget Allocation (MON)
              </label>
              <input
                type="number"
                value={formData.budgetAllocation}
                onChange={(e) =>
                  setFormData({ ...formData, budgetAllocation: parseFloat(e.target.value) })
                }
                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                min="0"
                step="0.01"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Stop Loss (%)
              </label>
              <input
                type="number"
                value={formData.stopLoss}
                onChange={(e) =>
                  setFormData({ ...formData, stopLoss: parseFloat(e.target.value) })
                }
                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                min="0"
                max="100"
                step="0.1"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Profit Target (%)
              </label>
              <input
                type="number"
                value={formData.profitTarget}
                onChange={(e) =>
                  setFormData({ ...formData, profitTarget: parseFloat(e.target.value) })
                }
                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                min="0"
                max="1000"
                step="0.1"
                required
              />
            </div>

            {(formData.strategy === 'sentiment' || formData.strategy === 'hybrid') && (
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Sentiment Threshold
                </label>
                <input
                  type="number"
                  value={formData.sentimentThreshold}
                  onChange={(e) =>
                    setFormData({ ...formData, sentimentThreshold: parseFloat(e.target.value) })
                  }
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  min="0"
                  max="1"
                  step="0.01"
                />
              </div>
            )}
          </div>

          <div className="flex space-x-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-700 text-white px-6 py-3 rounded-lg hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-purple-500 text-white px-6 py-3 rounded-lg hover:bg-purple-600 transition-colors shadow-md"
            >
              Create Bot
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
