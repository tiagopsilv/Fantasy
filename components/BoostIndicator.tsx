import React from 'react';
import { Zap, Clock, Star, TrendingUp } from 'lucide-react';
import { Badge } from './ui/badge';

type BoostIndicatorProps = {
  boost?: string;
  timeLeft?: string;
  multiplier?: number;
  stacks?: number;
  className?: string;
};

export function BoostIndicator({ boost, timeLeft, multiplier, stacks, className = '' }: BoostIndicatorProps) {
  if (!boost) return null;

  const getBoostColor = (boost: string) => {
    if (boost.includes('QB')) return 'bg-blue-600 border-blue-500';
    if (boost.includes('RB')) return 'bg-red-600 border-red-500';
    if (boost.includes('WR')) return 'bg-green-600 border-green-500';
    if (boost.includes('TE')) return 'bg-purple-600 border-purple-500';
    if (boost.includes('K')) return 'bg-yellow-600 border-yellow-500';
    if (boost.includes('DEF')) return 'bg-gray-600 border-gray-500';
    return 'bg-orange-600 border-orange-500';
  };

  const getBoostIcon = (boost: string) => {
    if (boost.includes('Focus')) return <Star className="w-3 h-3" />;
    if (boost.includes('Power')) return <TrendingUp className="w-3 h-3" />;
    if (boost.includes('Explosion')) return <Zap className="w-3 h-3" />;
    return <Zap className="w-3 h-3" />;
  };

  return (
    <div className={`relative ${className}`}>
      <Badge className={`${getBoostColor(boost)} text-white text-xs animate-pulse border`}>
        {getBoostIcon(boost)}
        <span className="ml-1">{boost}</span>
        {stacks && stacks > 1 && (
          <span className="ml-1 bg-white/20 px-1 rounded">x{stacks}</span>
        )}
      </Badge>
      
      {timeLeft && (
        <div className="flex items-center gap-1 mt-1 text-xs text-slate-400">
          <Clock className="w-3 h-3" />
          <span>{timeLeft}</span>
        </div>
      )}
      
      {multiplier && (
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-500 rounded-full flex items-center justify-center">
          <span className="text-xs font-bold text-black">+</span>
        </div>
      )}
    </div>
  );
}

export function TeamBoostSummary({ totalBoosts, totalBonus }: { totalBoosts: number; totalBonus: string }) {
  if (totalBoosts === 0) return null;

  return (
    <div className="bg-gradient-to-r from-yellow-900/40 to-orange-900/40 p-3 rounded-lg border border-yellow-500/30 mb-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-yellow-600 rounded-full flex items-center justify-center animate-pulse">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="text-sm font-medium text-yellow-300">Boosts Ativos</div>
            <div className="text-xs text-yellow-400">{totalBoosts} efeitos aplicados</div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-lg font-bold text-yellow-300">{totalBonus}</div>
          <div className="text-xs text-yellow-400">Pontos extras</div>
        </div>
      </div>
    </div>
  );
}