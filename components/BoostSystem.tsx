import React, { createContext, useContext, useState, useMemo } from 'react';
import { 
  Zap, RefreshCw, ArrowUpDown, Flame, Shield, Target, Crown, 
  Clock, Coins, ShoppingCart, Star, TrendingUp, Percent, 
  Timer, AlertCircle, CheckCircle, X, Plus, Minus, Eye,
  Trophy, Gift, Sparkles, BarChart3, Users, Calendar,
  ThumbsUp, Bolt, ArrowUp, Activity, Gem
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Avatar, AvatarFallback } from './ui/avatar';

// Types para o sistema de Boost
type BoostType = 'QB' | 'RB' | 'WR' | 'TE' | 'K' | 'DEF' | 'FLEX' | 'TEAM';
type BoostRarity = 'Comum' | 'Raro' | 'Épico' | 'Lendário';
type BoostSource = 'loja' | 'missao' | 'campanha' | 'premium' | 'evento';

type Boost = {
  id: string;
  name: string;
  type: BoostType;
  rarity: BoostRarity;
  multiplier: number; // 1.15, 1.25, 1.35, 1.5
  duration: number; // em horas
  cooldown: number; // em horas
  cost: number; // Yard Coins
  description: string;
  icon: React.ComponentType<any>;
  source: BoostSource;
  stackable: boolean;
  premiumOnly: boolean;
  owned: number; // quantidade possuída
  maxStack: number; // máximo que pode ser stackado
};

type ActiveBoost = {
  boostId: string;
  appliedTo: string; // player name ou 'TEAM'
  timeRemaining: number; // em minutos
  multiplier: number;
  stacks: number;
};

type ExtraTrade = {
  id: string;
  name: string;
  description: string;
  cost: number; // Yard Coins
  trades: number; // quantidade de trocas que dá
  rarity: BoostRarity;
  icon: React.ComponentType<any>;
  owned: number;
  weeklyLimit: number;
  usedThisWeek: number;
};

// Data dos Boosts disponíveis
const AVAILABLE_BOOSTS: Boost[] = [
  // Boosts Comuns
  {
    id: 'qb-focus-comum',
    name: 'QB Focus',
    type: 'QB',
    rarity: 'Comum',
    multiplier: 1.15,
    duration: 24,
    cooldown: 72,
    cost: 150,
    description: 'QB ganha +15% pontos por 24h',
    icon: Target,
    source: 'loja',
    stackable: false,
    premiumOnly: false,
    owned: 3,
    maxStack: 1
  },
  {
    id: 'rb-power-comum',
    name: 'RB Power',
    type: 'RB',
    rarity: 'Comum',
    multiplier: 1.15,
    duration: 24,
    cooldown: 72,
    cost: 150,
    description: 'RBs ganham +15% pontos por 24h',
    icon: Flame,
    source: 'loja',
    stackable: true,
    premiumOnly: false,
    owned: 2,
    maxStack: 2
  },
  {
    id: 'wr-explosion-comum',
    name: 'WR Explosion',
    type: 'WR',
    rarity: 'Comum',
    multiplier: 1.15,
    duration: 24,
    cooldown: 72,
    cost: 150,
    description: 'WRs ganham +15% pontos por 24h',
    icon: Bolt,
    source: 'loja',
    stackable: true,
    premiumOnly: false,
    owned: 4,
    maxStack: 2
  },

  // Boosts Raros
  {
    id: 'qb-focus-raro',
    name: 'QB Elite Focus',
    type: 'QB',
    rarity: 'Raro',
    multiplier: 1.25,
    duration: 36,
    cooldown: 96,
    cost: 300,
    description: 'QB ganha +25% pontos por 36h',
    icon: Crown,
    source: 'loja',
    stackable: false,
    premiumOnly: false,
    owned: 1,
    maxStack: 1
  },
  {
    id: 'te-safety-raro',
    name: 'TE Safety Net',
    type: 'TE',
    rarity: 'Raro',
    multiplier: 1.25,
    duration: 36,
    cooldown: 96,
    cost: 300,
    description: 'TEs ganham +25% pontos por 36h',
    icon: Shield,
    source: 'loja',
    stackable: false,
    premiumOnly: false,
    owned: 2,
    maxStack: 1
  },
  {
    id: 'defense-wall-raro',
    name: 'Defense Wall',
    type: 'DEF',
    rarity: 'Raro',
    multiplier: 1.25,
    duration: 36,
    cooldown: 96,
    cost: 300,
    description: 'Defense ganha +25% pontos por 36h',
    icon: Shield,
    source: 'loja',
    stackable: false,
    premiumOnly: false,
    owned: 1,
    maxStack: 1
  },

  // Boosts Épicos
  {
    id: 'team-chemistry-epico',
    name: 'Team Chemistry',
    type: 'TEAM',
    rarity: 'Épico',
    multiplier: 1.35,
    duration: 48,
    cooldown: 168,
    cost: 500,
    description: 'Todo o time ganha +35% pontos por 48h',
    icon: Users,
    source: 'loja',
    stackable: false,
    premiumOnly: true,
    owned: 0,
    maxStack: 1
  },
  {
    id: 'flex-master-epico',
    name: 'FLEX Master',
    type: 'FLEX',
    rarity: 'Épico',
    multiplier: 1.35,
    duration: 48,
    cooldown: 120,
    cost: 450,
    description: 'FLEX ganha +35% pontos por 48h',
    icon: Sparkles,
    source: 'loja',
    stackable: false,
    premiumOnly: false,
    owned: 1,
    maxStack: 1
  },

  // Boosts Lendários
  {
    id: 'mvp-mode-lendario',
    name: 'MVP Mode',
    type: 'TEAM',
    rarity: 'Lendário',
    multiplier: 1.5,
    duration: 72,
    cooldown: 336,
    cost: 1000,
    description: 'Todo o time ganha +50% pontos por 72h',
    icon: Trophy,
    source: 'premium',
    stackable: false,
    premiumOnly: true,
    owned: 0,
    maxStack: 1
  },
  {
    id: 'kicker-precision-lendario',
    name: 'Kicker Precision',
    type: 'K',
    rarity: 'Lendário',
    multiplier: 1.5,
    duration: 72,
    cooldown: 240,
    cost: 800,
    description: 'Kicker ganha +50% pontos por 72h',
    icon: Target,
    source: 'evento',
    stackable: false,
    premiumOnly: false,
    owned: 0,
    maxStack: 1
  }
];

// Data das Trocas Extras disponíveis
const EXTRA_TRADES: ExtraTrade[] = [
  {
    id: 'single-trade',
    name: 'Troca Extra',
    description: 'Uma troca adicional para esta semana',
    cost: 100,
    trades: 1,
    rarity: 'Comum',
    icon: RefreshCw,
    owned: 5,
    weeklyLimit: 10,
    usedThisWeek: 2
  },
  {
    id: 'triple-trade',
    name: 'Pacote Triplo',
    description: 'Três trocas adicionais para esta semana',
    cost: 250,
    trades: 3,
    rarity: 'Raro',
    icon: ArrowUpDown,
    owned: 2,
    weeklyLimit: 5,
    usedThisWeek: 0
  },
  {
    id: 'unlimited-day',
    name: 'Trocas Ilimitadas',
    description: 'Trocas ilimitadas por 24 horas',
    cost: 500,
    trades: 999,
    rarity: 'Épico',
    icon: Sparkles,
    owned: 0,
    weeklyLimit: 2,
    usedThisWeek: 0
  },
  {
    id: 'premium-trades',
    name: 'Trocas Premium',
    description: 'Trocas ilimitadas para assinantes Premium',
    cost: 0,
    trades: 999,
    rarity: 'Lendário',
    icon: Crown,
    owned: 999,
    weeklyLimit: 999,
    usedThisWeek: 0
  }
];

// Boosts ativos simulados
const MOCK_ACTIVE_BOOSTS: ActiveBoost[] = [
  {
    boostId: 'qb-focus-comum',
    appliedTo: 'Patrick Mahomes',
    timeRemaining: 847,
    multiplier: 1.15,
    stacks: 1
  },
  {
    boostId: 'wr-explosion-comum',
    appliedTo: 'Justin Jefferson',
    timeRemaining: 1250,
    multiplier: 1.15,
    stacks: 1
  },
  {
    boostId: 'rb-power-comum',
    appliedTo: 'Christian McCaffrey',
    timeRemaining: 423,
    multiplier: 1.30, // stacked
    stacks: 2
  }
];

// Histórico de uso simulado
const BOOST_HISTORY = [
  {
    week: 4,
    boost: 'QB Elite Focus',
    player: 'Patrick Mahomes',
    pointsBefore: 24.8,
    pointsAfter: 31.0,
    gain: '+6.2 pts',
    result: 'Vitória'
  },
  {
    week: 3,
    boost: 'WR Explosion',
    player: 'Justin Jefferson',
    pointsBefore: 18.4,
    pointsAfter: 21.2,
    gain: '+2.8 pts',
    result: 'Vitória'
  },
  {
    week: 3,
    boost: 'Defense Wall',
    player: 'Cowboys Defense',
    pointsBefore: 8.0,
    pointsAfter: 12.0,
    gain: '+4.0 pts',
    result: 'Vitória'
  }
];

// Context para gerenciar estado dos boosts
type BoostContextType = {
  activeBoosts: ActiveBoost[];
  availableBoosts: Boost[];
  extraTrades: ExtraTrade[];
  userStats: {
    yardCoins: number;
    tradesUsedThisWeek: number;
    tradesAvailable: number;
    premiumMember: boolean;
  };
  applyBoost: (boostId: string, playerName: string) => void;
  buyTrade: (tradeId: string) => void;
  purchaseBoost: (boostId: string) => void;
};

const BoostContext = createContext<BoostContextType | null>(null);

export const useBoost = () => {
  const context = useContext(BoostContext);
  if (!context) {
    throw new Error('useBoost deve ser usado dentro de BoostProvider');
  }
  return context;
};

export function BoostProvider({ children }: { children: React.ReactNode }) {
  const [activeBoosts, setActiveBoosts] = useState<ActiveBoost[]>(MOCK_ACTIVE_BOOSTS);
  const [availableBoosts, setAvailableBoosts] = useState<Boost[]>(AVAILABLE_BOOSTS);
  const [extraTrades, setExtraTrades] = useState<ExtraTrade[]>(EXTRA_TRADES);
  
  const userStats = {
    yardCoins: 1247,
    tradesUsedThisWeek: 4,
    tradesAvailable: 8,
    premiumMember: false
  };

  const applyBoost = (boostId: string, playerName: string) => {
    const boost = availableBoosts.find(b => b.id === boostId);
    if (!boost || boost.owned <= 0) return;

    // Aplicar boost
    const newActiveBoost: ActiveBoost = {
      boostId,
      appliedTo: playerName,
      timeRemaining: boost.duration * 60,
      multiplier: boost.multiplier,
      stacks: 1
    };

    setActiveBoosts(prev => [...prev, newActiveBoost]);
    
    // Decrementar quantidade possuída
    setAvailableBoosts(prev => 
      prev.map(b => 
        b.id === boostId ? { ...b, owned: b.owned - 1 } : b
      )
    );
  };

  const buyTrade = (tradeId: string) => {
    const trade = extraTrades.find(t => t.id === tradeId);
    if (!trade || userStats.yardCoins < trade.cost) return;

    // Lógica de compra (em produção integraria com backend)
    console.log(`Comprando ${trade.name} por ${trade.cost} Yard Coins`);
  };

  const purchaseBoost = (boostId: string) => {
    const boost = availableBoosts.find(b => b.id === boostId);
    if (!boost || userStats.yardCoins < boost.cost) return;

    // Lógica de compra (em produção integraria com backend)
    setAvailableBoosts(prev =>
      prev.map(b =>
        b.id === boostId ? { ...b, owned: b.owned + 1 } : b
      )
    );
  };

  const value = useMemo(() => ({
    activeBoosts,
    availableBoosts,
    extraTrades,
    userStats,
    applyBoost,
    buyTrade,
    purchaseBoost
  }), [activeBoosts, availableBoosts, extraTrades, userStats]);

  return (
    <BoostContext.Provider value={value}>
      {children}
    </BoostContext.Provider>
  );
}

// Componente principal do sistema de Boost
export function BoostSection() {
  const [activeTab, setActiveTab] = useState<'ativos' | 'loja' | 'trocas' | 'historico'>('ativos');
  const { activeBoosts, availableBoosts, extraTrades, userStats } = useBoost();

  return (
    <Card className="bg-gradient-to-r from-yellow-900/60 to-orange-900/60 border-yellow-400 text-white">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Zap className="w-6 h-6 text-yellow-400" />
            <div>
              <CardTitle>Boost de Pontuação & Trocas Extras</CardTitle>
              <p className="text-yellow-200 text-sm">Potencialize seu time e ganhe vantagem estratégica</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="flex items-center gap-1">
                <Coins className="w-4 h-4 text-yellow-400" />
                <span className="text-yellow-300 font-medium">{userStats.yardCoins}</span>
              </div>
              <div className="text-xs text-yellow-200">Yard Coins</div>
            </div>
            <Badge className="bg-yellow-600 text-white animate-pulse">
              {activeBoosts.length} ATIVOS
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {/* Navigation Tabs */}
        <div className="flex gap-2 mb-6">
          <Button
            size="sm"
            className={activeTab === 'ativos' ? 'bg-yellow-600 hover:bg-yellow-700' : 'bg-transparent border border-yellow-600 text-yellow-300 hover:bg-yellow-900/20'}
            onClick={() => setActiveTab('ativos')}
          >
            <Activity className="w-4 h-4 mr-1" />
            Boosts Ativos
            {activeBoosts.length > 0 && (
              <Badge className="bg-green-600 text-xs ml-2">{activeBoosts.length}</Badge>
            )}
          </Button>
          <Button
            size="sm"
            className={activeTab === 'loja' ? 'bg-orange-600 hover:bg-orange-700' : 'bg-transparent border border-orange-600 text-orange-300 hover:bg-orange-900/20'}
            onClick={() => setActiveTab('loja')}
          >
            <ShoppingCart className="w-4 h-4 mr-1" />
            Loja de Boosts
          </Button>
          <Button
            size="sm"
            className={activeTab === 'trocas' ? 'bg-purple-600 hover:bg-purple-700' : 'bg-transparent border border-purple-600 text-purple-300 hover:bg-purple-900/20'}
            onClick={() => setActiveTab('trocas')}
          >
            <RefreshCw className="w-4 h-4 mr-1" />
            Trocas Extras
            <Badge className="bg-blue-600 text-xs ml-2">{userStats.tradesAvailable}</Badge>
          </Button>
          <Button
            size="sm"
            className={activeTab === 'historico' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-transparent border border-blue-600 text-blue-300 hover:bg-blue-900/20'}
            onClick={() => setActiveTab('historico')}
          >
            <BarChart3 className="w-4 h-4 mr-1" />
            Histórico
          </Button>
        </div>

        {/* Tab Content */}
        {activeTab === 'ativos' && <ActiveBoostsTab />}
        {activeTab === 'loja' && <BoostStoreTab />}
        {activeTab === 'trocas' && <ExtraTradesTab />}
        {activeTab === 'historico' && <BoostHistoryTab />}
      </CardContent>
    </Card>
  );
}

// Tab dos Boosts Ativos
function ActiveBoostsTab() {
  const { activeBoosts, userStats } = useBoost();

  const formatTimeRemaining = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const getBoostDetails = (boostId: string) => {
    return AVAILABLE_BOOSTS.find(b => b.id === boostId);
  };

  if (activeBoosts.length === 0) {
    return (
      <div className="text-center py-12">
        <Zap className="w-16 h-16 mx-auto mb-4 text-yellow-400/50" />
        <h3 className="text-lg font-medium text-yellow-200 mb-2">Nenhum boost ativo</h3>
        <p className="text-yellow-300/70 mb-6">
          Aplique boosts aos seus jogadores para maximizar os pontos
        </p>
        <Button className="bg-yellow-600 hover:bg-yellow-700">
          <ShoppingCart className="w-4 h-4 mr-2" />
          Comprar Boosts
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-yellow-900/40 p-4 rounded-lg border border-yellow-500/30 text-center">
          <div className="text-2xl font-bold text-yellow-400">{activeBoosts.length}</div>
          <div className="text-xs text-yellow-200">Boosts Ativos</div>
        </div>
        <div className="bg-green-900/40 p-4 rounded-lg border border-green-500/30 text-center">
          <div className="text-2xl font-bold text-green-400">
            +{((activeBoosts.reduce((acc, b) => acc + (b.multiplier - 1), 0) * 100)).toFixed(0)}%
          </div>
          <div className="text-xs text-green-200">Bonus Total</div>
        </div>
        <div className="bg-blue-900/40 p-4 rounded-lg border border-blue-500/30 text-center">
          <div className="text-2xl font-bold text-blue-400">{userStats.tradesAvailable}</div>
          <div className="text-xs text-blue-200">Trocas Restantes</div>
        </div>
      </div>

      {/* Lista de Boosts Ativos */}
      <div className="space-y-3">
        <h4 className="font-medium text-yellow-200 flex items-center gap-2">
          <Activity className="w-4 h-4" />
          Seus Boosts Ativos
        </h4>
        
        {activeBoosts.map((boost, index) => {
          const details = getBoostDetails(boost.boostId);
          if (!details) return null;

          const IconComponent = details.icon;
          const timeProgress = (boost.timeRemaining / (details.duration * 60)) * 100;

          return (
            <div key={index} className="p-4 bg-yellow-900/30 border border-yellow-500/50 rounded-lg">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    details.rarity === 'Lendário' ? 'bg-orange-600' :
                    details.rarity === 'Épico' ? 'bg-purple-600' :
                    details.rarity === 'Raro' ? 'bg-blue-600' : 'bg-green-600'
                  }`}>
                    <IconComponent className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-yellow-200">{details.name}</span>
                      {boost.stacks > 1 && (
                        <Badge className="bg-purple-600 text-xs">x{boost.stacks}</Badge>
                      )}
                    </div>
                    <div className="text-sm text-yellow-300">Aplicado em: {boost.appliedTo}</div>
                    <div className="text-xs text-yellow-400">+{((boost.multiplier - 1) * 100).toFixed(0)}% pontos</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-green-400">
                    <Clock className="w-3 h-3" />
                    <span className="text-sm font-medium">{formatTimeRemaining(boost.timeRemaining)}</span>
                  </div>
                  <Badge className={`text-xs ${
                    details.rarity === 'Lendário' ? 'bg-orange-600' :
                    details.rarity === 'Épico' ? 'bg-purple-600' :
                    details.rarity === 'Raro' ? 'bg-blue-600' : 'bg-green-600'
                  }`}>
                    {details.rarity}
                  </Badge>
                </div>
              </div>

              {/* Barra de tempo restante */}
              <div className="mb-3">
                <div className="w-full bg-yellow-800/50 rounded-full h-2">
                  <div 
                    className="h-2 rounded-full bg-gradient-to-r from-green-500 to-yellow-500 transition-all duration-1000"
                    style={{ width: `${timeProgress}%` }}
                  ></div>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-yellow-300">{details.description}</span>
                <div className="flex items-center gap-2">
                  {boost.stacks > 1 && (
                    <span className="text-purple-300">Stacked {boost.stacks}x</span>
                  )}
                  <Button size="sm" variant="outline" className="border-red-500 text-red-400 hover:bg-red-900/20">
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Sugestões de Otimização */}
      <div className="bg-blue-900/40 p-4 rounded-lg border border-blue-500/30 mt-6">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-4 h-4 text-blue-400" />
          <h4 className="font-medium text-blue-200">Sugestões de Otimização</h4>
        </div>
        <div className="space-y-2 text-sm text-blue-300">
          <div className="flex items-center gap-2">
            <ArrowUp className="w-3 h-3 text-green-400" />
            <span>Patrick Mahomes jogando vs Raiders (matchup favorável) - considere stack com Kelce</span>
          </div>
          <div className="flex items-center gap-2">
            <Target className="w-3 h-3 text-yellow-400" />
            <span>Justin Jefferson com 32% target share - WR Explosion pode ser muito efetivo</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-3 h-3 text-purple-400" />
            <span>Cowboys Defense vs time com muitos turnovers - Defense Wall recomendado</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Tab da Loja de Boosts
function BoostStoreTab() {
  const { availableBoosts, userStats, purchaseBoost } = useBoost();
  const [filter, setFilter] = useState<'todos' | BoostType | BoostRarity>('todos');

  const filteredBoosts = useMemo(() => {
    return availableBoosts.filter(boost => {
      if (filter === 'todos') return true;
      return boost.type === filter || boost.rarity === filter;
    });
  }, [availableBoosts, filter]);

  const groupedBoosts = useMemo(() => {
    const groups: Record<BoostRarity, Boost[]> = {
      'Comum': [],
      'Raro': [],
      'Épico': [],
      'Lendário': []
    };
    
    filteredBoosts.forEach(boost => {
      groups[boost.rarity].push(boost);
    });
    
    return groups;
  }, [filteredBoosts]);

  return (
    <div className="space-y-6">
      {/* Header com filtros */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start">
        <div>
          <h3 className="text-lg font-medium text-yellow-200 mb-2">Loja de Boosts</h3>
          <p className="text-sm text-yellow-300">Compre boosts para potencializar seus jogadores</p>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-yellow-900/40 px-3 py-2 rounded-lg border border-yellow-500/30">
            <Coins className="w-4 h-4 text-yellow-400" />
            <span className="text-yellow-300 font-medium">{userStats.yardCoins} Yard Coins</span>
          </div>
          {!userStats.premiumMember && (
            <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
              <Crown className="w-3 h-3 mr-1" />
              Premium
            </Button>
          )}
        </div>
      </div>

      {/* Filtros */}
      <div className="flex gap-2 flex-wrap">
        <Button
          size="sm"
          className={filter === 'todos' ? 'bg-yellow-600' : 'bg-transparent border border-yellow-600 text-yellow-300'}
          onClick={() => setFilter('todos')}
        >
          Todos
        </Button>
        {(['QB', 'RB', 'WR', 'TE', 'K', 'DEF', 'TEAM'] as BoostType[]).map(type => (
          <Button
            key={type}
            size="sm"
            className={filter === type ? 'bg-blue-600' : 'bg-transparent border border-blue-600 text-blue-300'}
            onClick={() => setFilter(type)}
          >
            {type}
          </Button>
        ))}
        {(['Comum', 'Raro', 'Épico', 'Lendário'] as BoostRarity[]).map(rarity => (
          <Button
            key={rarity}
            size="sm"
            className={filter === rarity ? 'bg-purple-600' : 'bg-transparent border border-purple-600 text-purple-300'}
            onClick={() => setFilter(rarity)}
          >
            {rarity}
          </Button>
        ))}
      </div>

      {/* Grid de Boosts por Raridade */}
      {Object.entries(groupedBoosts).map(([rarity, boosts]) => {
        if (boosts.length === 0) return null;
        
        return (
          <div key={rarity}>
            <h4 className="font-medium text-white mb-3 flex items-center gap-2">
              <Gem className={`w-4 h-4 ${
                rarity === 'Lendário' ? 'text-orange-400' :
                rarity === 'Épico' ? 'text-purple-400' :
                rarity === 'Raro' ? 'text-blue-400' : 'text-green-400'
              }`} />
              Boosts {rarity}
            </h4>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {boosts.map((boost) => (
                <BoostCard key={boost.id} boost={boost} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// Card individual do Boost
function BoostCard({ boost }: { boost: Boost }) {
  const { userStats, purchaseBoost } = useBoost();
  const IconComponent = boost.icon;
  
  const canAfford = userStats.yardCoins >= boost.cost;
  const canUse = !boost.premiumOnly || userStats.premiumMember;

  return (
    <div className={`p-4 rounded-lg border ${
      boost.rarity === 'Lendário' ? 'bg-orange-900/40 border-orange-500/50' :
      boost.rarity === 'Épico' ? 'bg-purple-900/40 border-purple-500/50' :
      boost.rarity === 'Raro' ? 'bg-blue-900/40 border-blue-500/50' :
      'bg-green-900/40 border-green-500/50'
    }`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
            boost.rarity === 'Lendário' ? 'bg-orange-600' :
            boost.rarity === 'Épico' ? 'bg-purple-600' :
            boost.rarity === 'Raro' ? 'bg-blue-600' : 'bg-green-600'
          }`}>
            <IconComponent className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="font-medium text-white text-sm">{boost.name}</div>
            <Badge className={`text-xs ${
              boost.rarity === 'Lendário' ? 'bg-orange-600' :
              boost.rarity === 'Épico' ? 'bg-purple-600' :
              boost.rarity === 'Raro' ? 'bg-blue-600' : 'bg-green-600'
            }`}>
              {boost.type}
            </Badge>
          </div>
        </div>
        {boost.premiumOnly && (
          <Crown className="w-4 h-4 text-yellow-400" />
        )}
      </div>

      {/* Stats */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400">Multiplicador:</span>
          <span className="text-yellow-300 font-medium">+{((boost.multiplier - 1) * 100).toFixed(0)}%</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400">Duração:</span>
          <span className="text-green-300">{boost.duration}h</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400">Cooldown:</span>
          <span className="text-blue-300">{boost.cooldown}h</span>
        </div>
        {boost.stackable && (
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">Max Stack:</span>
            <span className="text-purple-300">{boost.maxStack}x</span>
          </div>
        )}
      </div>

      {/* Description */}
      <p className="text-xs text-slate-300 mb-4">{boost.description}</p>

      {/* Owned count */}
      {boost.owned > 0 && (
        <div className="flex items-center gap-1 mb-3">
          <CheckCircle className="w-3 h-3 text-green-400" />
          <span className="text-xs text-green-300">Você possui: {boost.owned}</span>
        </div>
      )}

      {/* Price and Buy Button */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          <Coins className="w-4 h-4 text-yellow-400" />
          <span className={`text-sm font-medium ${canAfford ? 'text-yellow-300' : 'text-red-400'}`}>
            {boost.cost}
          </span>
        </div>
        
        {!canUse ? (
          <Button size="sm" disabled className="bg-gray-600 text-xs">
            <Crown className="w-3 h-3 mr-1" />
            Premium
          </Button>
        ) : !canAfford ? (
          <Button size="sm" disabled className="bg-gray-600 text-xs">
            Sem Coins
          </Button>
        ) : (
          <Button 
            size="sm" 
            className="bg-yellow-600 hover:bg-yellow-700 text-xs"
            onClick={() => purchaseBoost(boost.id)}
          >
            <ShoppingCart className="w-3 h-3 mr-1" />
            Comprar
          </Button>
        )}
      </div>
    </div>
  );
}

// Tab das Trocas Extras
function ExtraTradesTab() {
  const { extraTrades, userStats, buyTrade } = useBoost();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-medium text-purple-200 mb-2">Trocas Extras</h3>
          <p className="text-sm text-purple-300">Compre trocas adicionais para otimizar seu time</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-purple-400">{userStats.tradesAvailable}</div>
          <div className="text-xs text-purple-200">Trocas Disponíveis</div>
        </div>
      </div>

      {/* Status atual */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-purple-900/40 p-3 rounded-lg border border-purple-500/30 text-center">
          <div className="text-lg font-bold text-purple-400">{userStats.tradesUsedThisWeek}</div>
          <div className="text-xs text-purple-200">Usadas esta semana</div>
        </div>
        <div className="bg-blue-900/40 p-3 rounded-lg border border-blue-500/30 text-center">
          <div className="text-lg font-bold text-blue-400">{userStats.tradesAvailable}</div>
          <div className="text-xs text-blue-200">Restantes</div>
        </div>
        <div className="bg-green-900/40 p-3 rounded-lg border border-green-500/30 text-center">
          <div className="text-lg font-bold text-green-400">∞</div>
          <div className="text-xs text-green-200">Limite semanal</div>
        </div>
        <div className="bg-yellow-900/40 p-3 rounded-lg border border-yellow-500/30 text-center">
          <div className="text-lg font-bold text-yellow-400">{userStats.yardCoins}</div>
          <div className="text-xs text-yellow-200">Yard Coins</div>
        </div>
      </div>

      {/* Grid de Trocas */}
      <div className="grid md:grid-cols-2 gap-4">
        {extraTrades.map((trade) => (
          <TradeCard key={trade.id} trade={trade} />
        ))}
      </div>

      {/* Info sobre trocas */}
      <div className="bg-slate-900/40 p-4 rounded-lg border border-slate-600/50">
        <div className="flex items-center gap-2 mb-3">
          <AlertCircle className="w-4 h-4 text-blue-400" />
          <h4 className="font-medium text-slate-200">Como funcionam as trocas</h4>
        </div>
        <div className="space-y-2 text-sm text-slate-300">
          <div>• Trocas resetam toda segunda-feira às 6h</div>
          <div>• Trocas extras compradas são válidas apenas para a semana atual</div>
          <div>• Membros Premium têm trocas ilimitadas</div>
          <div>• Trocas de emergência custam 2x após o deadline</div>
        </div>
      </div>
    </div>
  );
}

// Card individual das trocas
function TradeCard({ trade }: { trade: ExtraTrade }) {
  const { userStats, buyTrade } = useBoost();
  const IconComponent = trade.icon;
  
  const canAfford = userStats.yardCoins >= trade.cost;
  const withinLimit = trade.usedThisWeek < trade.weeklyLimit;

  return (
    <div className={`p-4 rounded-lg border ${
      trade.rarity === 'Lendário' ? 'bg-yellow-900/40 border-yellow-500/50' :
      trade.rarity === 'Épico' ? 'bg-purple-900/40 border-purple-500/50' :
      trade.rarity === 'Raro' ? 'bg-blue-900/40 border-blue-500/50' :
      'bg-green-900/40 border-green-500/50'
    }`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
            trade.rarity === 'Lendário' ? 'bg-yellow-600' :
            trade.rarity === 'Épico' ? 'bg-purple-600' :
            trade.rarity === 'Raro' ? 'bg-blue-600' : 'bg-green-600'
          }`}>
            <IconComponent className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="font-medium text-white">{trade.name}</div>
            <Badge className={`text-xs ${
              trade.rarity === 'Lendário' ? 'bg-yellow-600' :
              trade.rarity === 'Épico' ? 'bg-purple-600' :
              trade.rarity === 'Raro' ? 'bg-blue-600' : 'bg-green-600'
            }`}>
              {trade.rarity}
            </Badge>
          </div>
        </div>
        {trade.owned > 0 && (
          <Badge className="bg-green-600 text-xs">{trade.owned} possuídas</Badge>
        )}
      </div>

      {/* Description */}
      <p className="text-sm text-slate-300 mb-4">{trade.description}</p>

      {/* Stats */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-400">Trocas:</span>
          <span className="text-purple-300 font-medium">
            {trade.trades === 999 ? '∞' : `+${trade.trades}`}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-400">Limite semanal:</span>
          <span className="text-blue-300">{trade.weeklyLimit === 999 ? '∞' : trade.weeklyLimit}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-400">Usado esta semana:</span>
          <span className="text-orange-300">{trade.usedThisWeek}</span>
        </div>
      </div>

      {/* Price and action */}
      <div className="flex items-center justify-between">
        {trade.cost === 0 ? (
          <span className="text-sm text-green-400 font-medium">GRÁTIS</span>
        ) : (
          <div className="flex items-center gap-1">
            <Coins className="w-4 h-4 text-yellow-400" />
            <span className={`text-sm font-medium ${canAfford ? 'text-yellow-300' : 'text-red-400'}`}>
              {trade.cost}
            </span>
          </div>
        )}
        
        {!withinLimit ? (
          <Button size="sm" disabled className="bg-gray-600 text-xs">
            Limite atingido
          </Button>
        ) : trade.cost === 0 ? (
          <Button size="sm" className="bg-green-600 hover:bg-green-700 text-xs">
            <Gift className="w-3 h-3 mr-1" />
            Premium
          </Button>
        ) : !canAfford ? (
          <Button size="sm" disabled className="bg-gray-600 text-xs">
            Sem Coins
          </Button>
        ) : (
          <Button 
            size="sm" 
            className="bg-purple-600 hover:bg-purple-700 text-xs"
            onClick={() => buyTrade(trade.id)}
          >
            <ShoppingCart className="w-3 h-3 mr-1" />
            Comprar
          </Button>
        )}
      </div>
    </div>
  );
}

// Tab do Histórico
function BoostHistoryTab() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h3 className="text-lg font-medium text-blue-200 mb-2">Histórico de Boosts</h3>
        <p className="text-sm text-blue-300">Performance dos seus boosts nas últimas semanas</p>
      </div>

      {/* Estatísticas gerais */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-green-900/40 p-3 rounded-lg border border-green-500/30 text-center">
          <div className="text-lg font-bold text-green-400">+89.3</div>
          <div className="text-xs text-green-200">Pontos extras totais</div>
        </div>
        <div className="bg-blue-900/40 p-3 rounded-lg border border-blue-500/30 text-center">
          <div className="text-lg font-bold text-blue-400">93%</div>
          <div className="text-xs text-blue-200">Taxa de sucesso</div>
        </div>
        <div className="bg-purple-900/40 p-3 rounded-lg border border-purple-500/30 text-center">
          <div className="text-lg font-bold text-purple-400">15</div>
          <div className="text-xs text-purple-200">Boosts usados</div>
        </div>
        <div className="bg-yellow-900/40 p-3 rounded-lg border border-yellow-500/30 text-center">
          <div className="text-lg font-bold text-yellow-400">R$ 127</div>
          <div className="text-xs text-yellow-200">Valor economizado</div>
        </div>
      </div>

      {/* Lista do histórico */}
      <div className="space-y-3">
        <h4 className="font-medium text-blue-200">Últimos boosts utilizados</h4>
        
        {BOOST_HISTORY.map((entry, index) => (
          <div key={index} className="p-4 bg-blue-900/30 border border-blue-500/50 rounded-lg">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Badge className="bg-blue-600 text-xs">Semana {entry.week}</Badge>
                  <span className="font-medium text-blue-200">{entry.boost}</span>
                  <Badge className={`text-xs ${
                    entry.result === 'Vitória' ? 'bg-green-600' : 'bg-red-600'
                  }`}>
                    {entry.result}
                  </Badge>
                </div>
                <div className="text-sm text-blue-300 mb-1">Aplicado em: {entry.player}</div>
                <div className="flex items-center gap-4 text-xs text-slate-400">
                  <span>Antes: {entry.pointsBefore} pts</span>
                  <span>Depois: {entry.pointsAfter} pts</span>
                  <span className="text-green-400 font-medium">{entry.gain}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1">
                  <TrendingUp className="w-4 h-4 text-green-400" />
                  <span className="text-sm text-green-400 font-medium">{entry.gain}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Insights e recomendações */}
      <div className="bg-indigo-900/40 p-4 rounded-lg border border-indigo-500/30">
        <div className="flex items-center gap-2 mb-3">
          <BarChart3 className="w-4 h-4 text-indigo-400" />
          <h4 className="font-medium text-indigo-200">Insights de Performance</h4>
        </div>
        <div className="space-y-2 text-sm text-indigo-300">
          <div className="flex items-center gap-2">
            <ThumbsUp className="w-3 h-3 text-green-400" />
            <span>Seus boosts em QBs têm 95% de taxa de sucesso</span>
          </div>
          <div className="flex items-center gap-2">
            <Target className="w-3 h-3 text-yellow-400" />
            <span>Melhor timing: aplicar boosts às sextas-feiras</span>
          </div>
          <div className="flex items-center gap-2">
            <Star className="w-3 h-3 text-purple-400" />
            <span>Boosts Épicos geraram +34% mais pontos que esperado</span>
          </div>
        </div>
      </div>
    </div>
  );
}