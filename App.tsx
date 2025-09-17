import { Search, Home, Users, Calendar, Trophy, Target, ShoppingCart, Settings, User, Crown, Coins, Tv, Palette, CreditCard, BarChart3, Zap, RefreshCw, Star, Gem, Play, Gift, Shield, Gamepad2, Headphones, Clock, MapPin, Volume2, Award, TrendingUp, Shirt, Sparkles, Camera, Dice1, ArrowUpDown, Heart, Bolt, Flame, Shuffle, Eye, ThumbsUp, MessageCircle, Share, Bookmark, Filter, UserPlus, Send, Mic, Phone, Video, Swords, Handshake, TrendingDown, AlertCircle, CheckCircle, Bell, Flame as Fire, Users2, MessageSquare, Activity, Megaphone, Wifi, Percent, Ticket, ShoppingBag, Store, PartyPopper, Lightbulb, TrendingUp as Trending } from 'lucide-react'
import { Button } from './components/ui/button'
import { Input } from './components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from './components/ui/avatar'
import { Badge } from './components/ui/badge'
import { ImageWithFallback } from './components/figma/ImageWithFallback'
import { SkinProvider, SkinSection, useSkin } from './components/SkinSystem'
import { BoostProvider, BoostSection } from './components/BoostSystem'

// Componente principal com contexto de Skin
function AppContent() {
  // Hook para acessar a skin ativa
  const { active: userActiveSkin } = useSkin();
  // Sistema simplificado de jogadores com suas skins  
  const playersWithSkins = {
    'Ana_Chiefs': { teamName: 'Kansas City Chiefs', logoSvg: '👑' },
    'Pedro_Bills': { teamName: 'Buffalo Bills', logoSvg: '🦬' },
    'Maria_Fantasy': { teamName: 'Philadelphia Eagles', logoSvg: '🦅' },
    'Carlos_Cowboys': { teamName: 'Dallas Cowboys', logoSvg: '⭐' },
    'Luana_Eagles': { teamName: 'Philadelphia Eagles', logoSvg: '🦅' },
    'João Silva': userActiveSkin,
    'JP_10Jardas': { teamName: 'New England Patriots', logoSvg: '🏆' }
  }

  // Sistema de escalação NFL completo com boosts aplicados
  const nflLineup = {
    QB: { player: 'Patrick Mahomes', team: 'KC', points: 24.8, cardBonus: '+15%', boostActive: '+15% QB Focus', boostTimeLeft: '14h 7m' },
    RB1: { player: 'Christian McCaffrey', team: 'SF', points: 18.4, cardBonus: null, boostActive: '+30% RB Power x2', boostTimeLeft: '7h 3m' },
    RB2: { player: 'Josh Jacobs', team: 'LV', points: 12.6, cardBonus: null },
    WR1: { player: 'Justin Jefferson', team: 'MIN', points: 21.2, cardBonus: '+12%', boostActive: '+15% WR Explosion', boostTimeLeft: '20h 50m' },
    WR2: { player: 'Davante Adams', team: 'LV', points: 16.8, cardBonus: null },
    TE: { player: 'Travis Kelce', team: 'KC', points: 14.3, cardBonus: null },
    FLEX: { player: 'Austin Ekeler', team: 'LAC', points: 13.9, cardBonus: null },
    K: { player: 'Harrison Butker', team: 'KC', points: 9.0, cardBonus: null },
    DEF: { player: 'Cowboys Defense', team: 'DAL', points: 12.0, cardBonus: '+8%' },
    totalPoints: 142.7,
    projectedRank: 8,
    totalBoostBonus: '+12.3 pts'
  }

  // Cards ativos aplicando bônus
  const activeCards = [
    {
      name: 'Patrick Mahomes MVP 2023',
      player: 'Patrick Mahomes',
      team: 'Chiefs',
      rarity: 'Lendário',
      effect: '+15% pontos QB',
      appliedTo: 'QB',
      isActive: true
    },
    {
      name: 'Justin Jefferson Griddy',
      player: 'Justin Jefferson', 
      team: 'Vikings',
      rarity: 'Épico',
      effect: '+12% pontos WR',
      appliedTo: 'WR1',
      isActive: true
    },
    {
      name: 'Cowboys Defense Wall',
      player: 'Dallas Cowboys',
      team: 'Cowboys',
      rarity: 'Raro',
      effect: '+8% pontos DEF',
      appliedTo: 'DEF',
      isActive: true
    }
  ]

  // Calendário da temporada NFL 2024-25
  const nflSeason = {
    currentWeek: 4,
    weeks: [
      { week: 1, date: 'Set 8-11', status: 'completed', yourPoints: 128.4, rank: 15 },
      { week: 2, date: 'Set 15-18', status: 'completed', yourPoints: 134.7, rank: 12 },
      { week: 3, date: 'Set 22-25', status: 'completed', yourPoints: 119.2, rank: 23 },
      { week: 4, date: 'Set 29-Out 2', status: 'active', yourPoints: 67.3, rank: 8, projected: 142.7 },
      { week: 5, date: 'Out 6-9', status: 'upcoming' },
      { week: 6, date: 'Out 13-16', status: 'upcoming' },
    ],
    specialEvents: [
      { name: 'Thursday Night Football', date: 'Todas as quintas', icon: Tv },
      { name: 'Monday Night Football', date: 'Todas as segundas', icon: Play },
      { name: 'Thanksgiving Games 🦃', date: '28 Nov', special: true },
      { name: 'Christmas Games 🎄', date: '25 Dez', special: true },
      { name: 'Wild Card Weekend', date: '13-15 Jan', playoff: true },
      { name: 'Super Bowl LIX', date: '9 Fev 2025', championship: true }
    ]
  }

  // Dados do usuário
  const userData = {
    balance: 847,
    position: 8,
    totalCards: 47,
    victories: 15,
    winRate: 89,
    followers: 2800,
    level: 'Head Coach',
    xp: 8450,
    nextLevel: 10000
  }

  // Missões semanais NFL
  const nflMissions = [
    {
      title: 'Escale um rookie WR que marque TD',
      description: 'Marvin Harrison Jr., Malik Nabers ou Rome Odunze',
      reward: '+500 XP + 50 Yard Coins',
      difficulty: 'Fácil',
      progress: 0,
      total: 1,
      completed: false
    },
    {
      title: 'Monte time com 2 jogadores do mesmo time',
      description: 'Chiefs, 49ers ou Cowboys recomendados',
      reward: '+300 XP + Card Aleatório',
      difficulty: 'Médio',
      progress: 2,
      total: 2,
      completed: true
    },
    {
      title: 'Defesa force 2+ interceptações na semana',
      description: 'Cowboys, Ravens ou 49ers DEF',
      reward: '+700 XP + Boost Premium',
      difficulty: 'Difícil',
      progress: 0,
      total: 2,
      completed: false
    },
    {
      title: 'Thursday Night Special',
      description: 'Escale 3 jogadores que jogam na quinta-feira',
      reward: '+1000 XP + Skin TNF Exclusiva',
      difficulty: 'Evento',
      progress: 1,
      total: 3,
      completed: false,
      special: true
    }
  ]

  // Experiências exclusivas patrocinadas
  const exclusiveExperiences = [
    {
      title: 'Liga Budweiser Sunday Night',
      description: 'Watch party oficial com JP e prêmios exclusivos',
      sponsor: 'Budweiser',
      benefit: 'Entrada gratuita + cerveja',
      reward: 'Ingressos NFL Brasil 2025',
      participants: '847 ouvintes',
      nextEvent: 'Domingo 20h',
      icon: Tv,
      available: true
    },
    {
      title: 'Desafio Nike NFL Performance',
      description: 'Complete missões e ganhe produtos Nike NFL',
      sponsor: 'Nike',
      benefit: '50 Yard Coins por missão',
      reward: 'Kit Nike NFL completo',
      progress: '3/5 missões',
      icon: Target,
      available: true
    },
    {
      title: 'Fantasy Camp Gatorade',
      description: 'Acesso antecipado a stats e dicas dos craques',
      sponsor: 'Gatorade',
      benefit: 'Stats avançadas grátis',
      reward: 'Meet & Greet virtual',
      members: 'Premium only',
      icon: BarChart3,
      available: false
    }
  ]

  // Sistema de Draft Ao Vivo
  const liveDraft = {
    isActive: true,
    name: 'Draft Liga Premium 10 Jardas',
    timeRemaining: '45min',
    currentPick: { round: 3, pick: 7, team: 'João Silva', position: 'RB' },
    nextUp: ['Ana_Chiefs', 'Pedro_Bills', 'Você'],
    recentPicks: [
      { team: 'Maria_Fantasy', player: 'Davante Adams', position: 'WR' },
      { team: 'Carlos_Cowboys', player: 'Saquon Barkley', position: 'RB' },
      { team: 'Luana_Eagles', player: 'Lamar Jackson', position: 'QB' }
    ],
    participants: 12,
    chatMessages: [
      { user: 'Ana_Chiefs', message: 'Alguém vai pegar Kelce?', time: '2min', type: 'chat' },
      { user: 'Pedro_Bills', message: 'Jefferson foi roubado!', time: '4min', type: 'reaction' },
      { user: 'Sistema', message: 'Maria_Fantasy selecionou Davante Adams', time: '5min', type: 'pick' }
    ]
  }

  // Chat da Liga em Tempo Real
  const leagueChat = {
    unreadCount: 7,
    activeNow: 23,
    recentMessages: [
      { user: 'Ana_Chiefs', avatar: 'AC', message: 'Mahomes vai destruir essa semana 🔥', time: '2min', reactions: ['🔥', '💯'] },
      { user: 'Pedro_Bills', avatar: 'PB', message: 'Alguém quer trocar um RB por WR?', time: '8min', type: 'trade' },
      { user: 'JP_10Jardas', avatar: '10J', message: 'Dica: Cowboys DEF é aposta da semana!', time: '15min', type: 'tip', verified: true },
      { user: 'Maria_Fantasy', avatar: 'MF', message: 'Kelce lesionado? Vi no Twitter...', time: '22min', urgent: true }
    ],
    channels: [
      { name: 'Geral', active: true, unread: 3 },
      { name: 'Trades', unread: 2 },
      { name: 'Trash Talk', unread: 1 },
      { name: 'Dicas JP', verified: true, unread: 1 }
    ]
  }

  // Atualizações em Tempo Real
  const liveUpdates = {
    breaking: [
      { player: 'Travis Kelce', team: 'KC', news: 'Questionável para domingo - lesão no tornozelo', impact: 'negative', time: '12min' },
      { player: 'Christian McCaffrey', team: 'SF', news: 'Confirmado para jogar - treinou 100%', impact: 'positive', time: '34min' },
      { player: 'Justin Jefferson', team: 'MIN', news: 'Target principal contra defesa fraca', impact: 'positive', time: '1h' }
    ],
    trending: [
      { player: 'Marvin Harrison Jr.', trend: 'up', reason: 'Rookie fenômeno - 3 TDs previstos' },
      { player: 'Dak Prescott', trend: 'down', reason: 'Matchup difícil vs Eagles DEF' },
      { player: 'Puka Nacua', trend: 'up', reason: 'Cupp lesionado - mais targets' }
    ]
  }

  // Sistema Social e Reputação
  const socialSystem = {
    userReputation: {
      level: 'Fantasy Expert',
      points: 2847,
      badges: ['Draft Master', 'Trade Guru', 'Waiver Wire King'],
      weeklyRank: 8,
      seasonRank: 23,
      achievements: ['Perfect Week x3', 'Playoff Streak x5', 'Trade of the Year']
    },
    friendsActivity: [
      { user: 'Ana_Chiefs', action: 'picked up', player: 'Rashee Rice', time: '15min' },
      { user: 'Pedro_Bills', action: 'dropped', player: 'Ezekiel Elliott', time: '32min' },
      { user: 'Maria_Fantasy', action: 'traded for', player: 'DeAndre Hopkins', time: '1h' }
    ],
    rivalries: [
      { opponent: 'Ana_Chiefs', record: '3-2', lastMatchup: 'W 142-138', nextGame: 'Semana 6' },
      { opponent: 'Pedro_Bills', record: '2-3', lastMatchup: 'L 128-134', nextGame: 'Playoffs' }
    ]
  }

  // Análises Táticas Avançadas
  const tacticalAnalysis = {
    weeklyInsights: [
      {
        title: 'Matchup da Semana: Chiefs vs Raiders',
        analysis: 'Mahomes contra pior defesa da liga. Target principal para stack com Kelce.',
        confidence: 95,
        recommendation: 'MUST START'
      },
      {
        title: 'Sleeper Alert: Rome Odunze',
        analysis: 'Bears enfrentam defesa que permite +40 pontos para WRs',
        confidence: 78,
        recommendation: 'FLEX PLAY'
      }
    ],
    playerAnalytics: {
      snapCount: 'Travis Kelce: 98% snaps (líder do time)',
      targetShare: 'Justin Jefferson: 32% targets (tendência crescente)',
      redZone: 'McCaffrey: 89% carries dentro das 20 jardas'
    }
  }

  // Ligas Patrocinadas
  const sponsoredLeagues = [
    {
      name: 'Liga Budweiser NFL Night',
      sponsor: 'Budweiser',
      description: 'A liga oficial das noites de domingo com cerveja gelada',
      theme: 'budweiser-red',
      gradient: 'from-red-800 to-red-600',
      participants: '2.847 jogadores',
      prize: 'R$ 5.000 + Kit Budweiser',
      entry: 'Gratuita',
      status: 'Aberta',
      benefits: [
        'Watch parties exclusivas',
        'Cerveja grátis nos eventos',
        'Camisetas oficiais Budweiser NFL'
      ],
      nextEvent: 'Sunday Night Football - Domingo 20h',
      icon: Tv,
      brandColor: 'text-red-400',
      borderColor: 'border-red-500',
      bgColor: 'bg-red-900/40',
      available: true
    },
    {
      name: 'Liga Nike Performance NFL',
      sponsor: 'Nike',
      description: 'Para atletas que buscam performance máxima no fantasy',
      theme: 'nike-orange',
      gradient: 'from-orange-600 to-black',
      participants: '1.523 atletas',
      prize: 'Kit Nike NFL + Air Force 1',
      entry: 'R$ 29,90',
      status: 'Premium',
      benefits: [
        'Gear Nike exclusivo',
        'Análises de performance',
        'Treinos virtuais com atletas'
      ],
      nextEvent: 'Draft Nike Camp - Sábado 14h',
      icon: Target,
      brandColor: 'text-orange-400',
      borderColor: 'border-orange-500',
      bgColor: 'bg-orange-900/40',
      available: true
    },
    {
      name: 'Liga Bradesco NFL Brasil',
      sponsor: 'Bradesco',
      description: 'A liga mais segura e premiada do fantasy NFL',
      theme: 'bradesco-red',
      gradient: 'from-red-700 to-red-900',
      participants: '5.234 correntistas',
      prize: 'R$ 10.000 + Conta Premium',
      entry: 'Clientes Bradesco',
      status: 'Exclusiva',
      benefits: [
        'Cashback em compras NFL',
        'Conta premium gratuita',
        'Investimentos esportivos'
      ],
      nextEvent: 'Encontro Bradesco NFL - 15 Nov',
      icon: Shield,
      brandColor: 'text-red-300',
      borderColor: 'border-red-400',
      bgColor: 'bg-red-900/30',
      available: true
    },
    {
      name: 'Liga Gatorade Hidratação',
      sponsor: 'Gatorade',
      description: 'Energia total para dominar o fantasy NFL',
      theme: 'gatorade-blue',
      gradient: 'from-blue-600 to-green-600',
      participants: '987 atletas',
      prize: 'Kit Gatorade + Suplementos',
      entry: 'Gratuita',
      status: 'Ativa',
      benefits: [
        'Produtos Gatorade mensais',
        'Dicas de nutrição esportiva',
        'Planos de hidratação personalizados'
      ],
      nextEvent: 'Desafio Hidratação - Toda semana',
      icon: Zap,
      brandColor: 'text-blue-400',
      borderColor: 'border-blue-500',
      bgColor: 'bg-blue-900/40',
      available: true
    },
    {
      name: 'Liga Doritos Crunch Time',
      sponsor: 'Doritos',
      description: 'Para os momentos decisivos do fantasy NFL',
      theme: 'doritos-orange',
      gradient: 'from-orange-500 to-yellow-600',
      participants: '3.456 gamers',
      prize: 'Doritos por 1 ano + Setup Gamer',
      entry: 'R$ 9,90',
      status: 'Crunch Time',
      benefits: [
        'Snacks Doritos toda semana',
        'Gaming setup exclusivo',
        'Torneios especiais'
      ],
      nextEvent: 'Crunch Time Draft - Sexta 19h',
      icon: Gamepad2,
      brandColor: 'text-orange-300',
      borderColor: 'border-orange-400',
      bgColor: 'bg-orange-800/40',
      available: true
    },
    {
      name: 'Liga Mastercard Sem Limites',
      sponsor: 'Mastercard',
      description: 'Fantasy NFL sem limites, com recompensas exclusivas',
      theme: 'mastercard-gold',
      gradient: 'from-yellow-600 to-orange-600',
      participants: '4.123 portadores',
      prize: 'R$ 15.000 + Milhas Mastercard',
      entry: 'Portadores Gold/Black',
      status: 'VIP',
      benefits: [
        'Cashback em compras NFL',
        'Milhas extras',
        'Experiências VIP nos jogos'
      ],
      nextEvent: 'VIP Experience - 20 Nov',
      icon: CreditCard,
      brandColor: 'text-yellow-400',
      borderColor: 'border-yellow-500',
      bgColor: 'bg-yellow-900/40',
      available: false
    }
  ]

  // Campanhas Interativas
  const interactiveCampaigns = [
    {
      name: 'Performance Nike: Escale e Ganhe',
      sponsor: 'Nike',
      description: 'Escale 3 jogadores que façam +15 pts cada e ganhe desconto Nike NFL',
      type: 'performance',
      gradient: 'from-orange-600 to-black',
      brandColor: 'text-orange-400',
      borderColor: 'border-orange-500',
      bgColor: 'bg-orange-900/40',
      reward: {
        type: 'discount',
        value: '30% OFF',
        product: 'Toda linha Nike NFL',
        estimated: 'R$ 200 economia'
      },
      progress: {
        current: 2,
        target: 3,
        percentage: 67
      },
      difficulty: 'Médio',
      timeLeft: '2 dias',
      cost: 'R$ 500',
      requirements: [
        'Escale 3 jogadores diferentes',
        'Cada um deve fazer +15 pontos',
        'Na mesma semana'
      ],
      status: 'active',
      participants: '1.847 participando',
      icon: Target,
      available: true
    },
    {
      name: 'Adidas Touchdown Challenge',
      sponsor: 'Adidas',
      description: 'QB escalado faça 3+ TDs e ganhe voucher Adidas Originals',
      type: 'challenge',
      gradient: 'from-black to-white',
      brandColor: 'text-white',
      borderColor: 'border-white',
      bgColor: 'bg-slate-900/60',
      reward: {
        type: 'voucher',
        value: 'R$ 300',
        product: 'Adidas Originals',
        estimated: 'Qualquer produto'
      },
      progress: {
        current: 1,
        target: 3,
        percentage: 33
      },
      difficulty: 'Difícil',
      timeLeft: '5 dias',
      cost: 'R$ 800',
      requirements: [
        'QB deve fazer 3+ TDs',
        'Em um único jogo',
        'Domingo ou Monday Night'
      ],
      status: 'active',
      participants: '2.156 participando',
      icon: Award,
      available: true
    },
    {
      name: 'Budweiser Perfect Sunday',
      sponsor: 'Budweiser',
      description: 'Time completo com +140 pts ganha kit Budweiser + ingressos',
      type: 'team_score',
      gradient: 'from-red-800 to-red-600',
      brandColor: 'text-red-400',
      borderColor: 'border-red-500',
      bgColor: 'bg-red-900/40',
      reward: {
        type: 'experience',
        value: 'Kit Completo',
        product: 'Budweiser NFL + Ingressos',
        estimated: 'R$ 800 valor'
      },
      progress: {
        current: 127.3,
        target: 140,
        percentage: 91
      },
      difficulty: 'Épico',
      timeLeft: '1 dia',
      cost: 'R$ 1.200',
      requirements: [
        'Time completo +140 pontos',
        'Em um único domingo',
        'Sem usar boosts'
      ],
      status: 'active',
      participants: '543 participando',
      icon: Trophy,
      available: true
    },
    {
      name: 'Gatorade Hydration Streak',
      sponsor: 'Gatorade',
      description: 'Mantenha RB1 com +12 pts por 3 semanas consecutivas',
      type: 'streak',
      gradient: 'from-blue-600 to-green-600',
      brandColor: 'text-blue-400',
      borderColor: 'border-blue-500',
      bgColor: 'bg-blue-900/40',
      reward: {
        type: 'product',
        value: 'Kit Mensal',
        product: 'Gatorade + Suplementos',
        estimated: 'R$ 400 valor'
      },
      progress: {
        current: 2,
        target: 3,
        percentage: 67
      },
      difficulty: 'Médio',
      timeLeft: '6 dias',
      cost: 'R$ 600',
      requirements: [
        'RB1 com +12 pts',
        '3 semanas seguidas',
        'Sem trocar o jogador'
      ],
      status: 'active',
      participants: '1.234 participando',
      icon: Trending,
      available: true
    },
    {
      name: 'Mastercard Black Friday NFL',
      sponsor: 'Mastercard',
      description: 'Top 10 nacional e ganhe cashback triplo em compras NFL',
      type: 'ranking',
      gradient: 'from-yellow-600 to-orange-600',
      brandColor: 'text-yellow-400',
      borderColor: 'border-yellow-500',
      bgColor: 'bg-yellow-900/40',
      reward: {
        type: 'cashback',
        value: 'Triplo 3x',
        product: 'Cashback em compras NFL',
        estimated: 'Até R$ 1.500'
      },
      progress: {
        current: 8,
        target: 10,
        percentage: 80
      },
      difficulty: 'Lendário',
      timeLeft: '12 dias',
      cost: 'R$ 2.000',
      requirements: [
        'Terminar no Top 10 nacional',
        'Por 2 semanas consecutivas',
        'Portador Mastercard'
      ],
      status: 'premium',
      participants: '89 VIPs participando',
      icon: CreditCard,
      available: false
    },
    {
      name: 'Doritos Crunch Time Championship',
      sponsor: 'Doritos',
      description: 'Ganhe 5 jogos seguidos e leve setup gamer completo',
      type: 'wins',
      gradient: 'from-orange-500 to-yellow-600',
      brandColor: 'text-orange-300',
      borderColor: 'border-orange-400',
      bgColor: 'bg-orange-800/40',
      reward: {
        type: 'gaming',
        value: 'Setup Completo',
        product: 'PC Gamer + Periféricos',
        estimated: 'R$ 5.000 valor'
      },
      progress: {
        current: 3,
        target: 5,
        percentage: 60
      },
      difficulty: 'Lendário',
      timeLeft: '8 dias',
      cost: 'R$ 1.500',
      requirements: [
        '5 vitórias consecutivas',
        'Em ligas públicas',
        'Sem usar power-ups'
      ],
      status: 'active',
      participants: '667 gamers participando',
      icon: Gamepad2,
      available: true
    }
  ]

  // Sistema de Notificações de Campanhas
  const campaignNotifications = [
    {
      type: 'completed',
      campaign: 'Performance Nike: Escale e Ganhe',
      message: '🎉 Parabéns! Você completou a campanha Nike!',
      reward: '30% OFF Nike NFL',
      time: '5min',
      action: 'RESGATAR CUPOM'
    },
    {
      type: 'near_completion',
      campaign: 'Budweiser Perfect Sunday',
      message: '🔥 Faltam apenas 12.7 pts para o kit Budweiser!',
      current: '127.3 pts',
      target: '140 pts',
      time: '1h',
      action: 'AJUSTAR TIME'
    },
    {
      type: 'new_campaign',
      campaign: 'McDonald\'s Quarter Pounder Challenge',
      message: '🍔 Nova campanha McDonald\'s disponível!',
      reward: 'Big Mac grátis por 1 mês',
      time: '2h',
      action: 'PARTICIPAR'
    }
  ]

  // Plano Premium "Plano Técnico 10 Jardas"
  const premiumPlan = {
    name: 'Plano Técnico 10 Jardas',
    price: 'R$ 19,90/mês',
    features: [
      'Dicas semanais exclusivas do JP',
      'Estatísticas avançadas (target share, snap count)',
      'Acesso antecipado às análises',
      'Watch parties VIP',
      'Boosts extras ilimitados',
      'Chat direto com a equipe 10 Jardas',
      'Entrada prioritária em eventos'
    ],
    currentSubscribers: '2.847 técnicos',
    nextContent: 'Análise Semana 5 - Quinta 10h'
  }

  const sidebarItems = [
    { icon: Home, label: 'Página Inicial', active: true },
    { icon: Users, label: 'Escalar Time', primary: true },
    { icon: Gamepad2, label: 'Draft Ao Vivo', live: true, badge: liveDraft.isActive ? 'LIVE' : null },
    { icon: MessageCircle, label: 'Chat da Liga', social: true, badge: leagueChat.unreadCount },
    { icon: Calendar, label: 'Calendário NFL' },
    { icon: Trophy, label: 'Ranking Nacional' },
    { icon: Megaphone, label: 'Ligas Patrocinadas', sponsored: true, badge: sponsoredLeagues.filter(l => l.available).length },
    { icon: Gift, label: 'Campanhas Interativas', campaign: true, badge: interactiveCampaigns.filter(c => c.available).length },
    { icon: Activity, label: 'Centro Social', social: true, badge: 'NOVO' },
    { icon: Bell, label: 'Atualizações Live', live: true, badge: liveUpdates.breaking.length },
    { icon: CreditCard, label: 'Meus Cards', special: true },
    { icon: Zap, label: 'Boosts & Trocas', boost: true, badge: '3 ATIVOS' },
    { icon: Palette, label: 'Skins NFL', special: true, badge: 'NOVO' },
    { icon: Headphones, label: 'Liga dos Ouvintes', highlight: true },
    { icon: Tv, label: 'Watch Parties JP', highlight: true },
    { icon: Target, label: 'Missões NFL' },
    { icon: BarChart3, label: 'Plano Técnico', premium: true },
    { icon: ShoppingCart, label: 'Loja' },
    { icon: Settings, label: 'Configurações' },
  ]

  return (
    <div className="flex min-h-screen bg-slate-900 text-white">
      {/* Sidebar */}
      <div className="w-64 bg-slate-800 p-4 flex flex-col min-h-screen sticky top-0">
        <div className="mb-8">
          <h1 className="text-xl font-bold text-green-400">Fantasy 10 Jardas</h1>
          <p className="text-xs text-slate-400 mt-1">NFL o ano inteiro com o JP!</p>
        </div>
        
        <nav className="flex-1 space-y-2">
          {sidebarItems.map((item, index) => (
            <button
              key={index}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                item.active 
                  ? 'bg-blue-600 text-white' 
                  : item.primary
                  ? 'bg-gradient-to-r from-orange-700 to-red-700 text-white border border-orange-500'
                  : item.live
                  ? 'bg-gradient-to-r from-red-700 to-pink-700 text-white border border-red-500 animate-pulse'
                  : item.highlight
                  ? 'bg-gradient-to-r from-green-700 to-blue-700 text-white border border-green-500'
                  : item.special
                  ? 'bg-gradient-to-r from-purple-700 to-pink-700 text-white border border-purple-500'
                  : item.social
                  ? 'bg-gradient-to-r from-cyan-700 to-blue-700 text-white border border-cyan-500'
                  : item.sponsored
                  ? 'bg-gradient-to-r from-pink-700 to-purple-700 text-white border border-pink-500'
                  : item.campaign
                  ? 'bg-gradient-to-r from-emerald-700 to-green-700 text-white border border-emerald-500 animate-pulse'
                  : item.boost
                  ? 'bg-gradient-to-r from-yellow-700 to-orange-700 text-white border border-yellow-500 animate-pulse'
                  : item.premium
                  ? 'bg-gradient-to-r from-yellow-700 to-amber-700 text-white border border-yellow-500'
                  : 'text-slate-300 hover:bg-slate-700 hover:text-white'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
              {item.primary && <Badge className="ml-auto bg-orange-600 text-xs">ATIVO</Badge>}
              {item.live && item.badge && <Badge className="ml-auto bg-red-600 text-xs animate-pulse">{item.badge}</Badge>}
              {item.highlight && <Badge className="ml-auto bg-green-600 text-xs">JP</Badge>}
              {item.special && item.badge && <Badge className="ml-auto bg-purple-600 text-xs">{item.badge}</Badge>}
              {item.special && !item.badge && <Badge className="ml-auto bg-purple-600 text-xs">NOVO</Badge>}
              {item.social && item.badge && typeof item.badge === 'number' && <Badge className="ml-auto bg-cyan-600 text-xs">{item.badge}</Badge>}
              {item.social && item.badge && typeof item.badge === 'string' && <Badge className="ml-auto bg-cyan-600 text-xs">{item.badge}</Badge>}
              {item.sponsored && <Badge className="ml-auto bg-pink-600 text-xs">{item.badge} LIGAS</Badge>}
              {item.campaign && <Badge className="ml-auto bg-emerald-600 text-xs animate-pulse">{item.badge} ATIVAS</Badge>}
              {item.boost && <Badge className="ml-auto bg-yellow-600 text-xs animate-pulse">{item.badge}</Badge>}
              {item.premium && <Badge className="ml-auto bg-yellow-600 text-xs">PREMIUM</Badge>}
            </button>
          ))}
        </nav>

        {/* User Profile */}
        <div className="mt-auto">
          <div 
            className="flex items-center gap-3 p-3 rounded-lg border mb-2"
            style={{ 
              background: 'var(--skin-gradient)', 
              borderColor: 'var(--skin-accent)' 
            }}
          >
            <div className="relative">
              <Avatar className="w-8 h-8 border-2" style={{ borderColor: 'var(--skin-accent)' }}>
                <AvatarFallback className="text-white" style={{ backgroundColor: 'var(--skin-primary)' }}>JS</AvatarFallback>
              </Avatar>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-purple-600 rounded-full flex items-center justify-center animate-pulse">
                <Sparkles className="w-2 h-2 text-white" />
              </div>
            </div>
            <div className="flex-1">
              <span className="text-sm font-medium">João Silva</span>
              <div className="flex items-center gap-1 mb-1">
                <Badge className="bg-purple-600 text-xs">{userData.level}</Badge>
              </div>
              <div className="flex items-center gap-1">
                <Coins className="w-3 h-3 text-yellow-400" />
                <span className="text-xs text-yellow-400 font-medium">{userData.balance}</span>
                <Star className="w-3 h-3 ml-1" style={{ color: 'var(--skin-accent)' }} />
                <span className="text-xs" style={{ color: 'var(--skin-accent)' }}>{userData.xp} XP</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 bg-slate-900">
        {/* Hero Section NFL */}
        <div className="relative h-80 overflow-hidden">
          <div className="absolute inset-0">
            <div 
              className="w-full h-full"
              style={{ 
                background: 'var(--skin-gradient)',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            />
          </div>
          
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/30"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30"></div>
          
          {/* Efeitos visuais */}
          <div className="absolute inset-0">
            <div className="absolute top-8 left-12 w-3 h-3 bg-yellow-300 rounded-full animate-ping"></div>
            <div className="absolute top-16 right-24 w-2 h-2 bg-yellow-400 rounded-full animate-pulse delay-300"></div>
            <div className="absolute bottom-20 left-1/4 w-4 h-4 bg-yellow-500 rounded-full animate-bounce delay-500"></div>
            <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-red-400 rounded-full animate-pulse delay-700"></div>
          </div>
          
          {/* Conteúdo principal */}
          <div className="relative z-20 h-full flex flex-col justify-between p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <Badge className="bg-black/40 backdrop-blur-sm text-white border border-white/20">
                  <Play className="w-3 h-3 mr-1" />
                  Semana {nflSeason.currentWeek} NFL
                </Badge>
                <Badge className="bg-green-600/80 backdrop-blur-sm text-white border border-white/20 animate-pulse">
                  AO VIVO
                </Badge>
              </div>
              
              <div className="text-right">
                <div className="text-white/90 text-sm">Posição Nacional</div>
                <div className="text-3xl font-bold text-yellow-300">#{userData.position}</div>
              </div>
            </div>

            <div className="text-center">
              <h1 className="text-5xl font-bold text-white mb-3 drop-shadow-2xl">
                NFL o ano inteiro com o 10 Jardas!
              </h1>
              <p className="text-xl text-white/90 mb-4 max-w-3xl mx-auto">
                Monte seu time com os melhores jogadores da NFL, dispute ligas e viva cada rodada como se estivesse no estádio!
              </p>
              <div className="flex items-center justify-center gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-300">{nflLineup.totalPoints}</div>
                  <div className="text-sm text-white/70">Pontos Semana {nflSeason.currentWeek}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">{userData.winRate}%</div>
                  <div className="text-sm text-white/70">Taxa de Vitória</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-400">{activeCards.length}</div>
                  <div className="text-sm text-white/70">Cards Ativos</div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-4">
              <Button className="bg-orange-600 hover:bg-orange-700 px-8 py-3">
                <Users className="w-5 h-5 mr-2" />
                Escalar Meu Time
              </Button>
              <Button variant="outline" className="border-white/40 text-white hover:bg-white/10 backdrop-blur-sm px-8 py-3">
                <Tv className="w-5 h-5 mr-2" />
                Watch Party JP
              </Button>
            </div>
          </div>
        </div>
        
        <div className="p-6 bg-slate-900">
          {/* Barra de Navegação Rápida */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex gap-3">
              <Button className="bg-green-600 hover:bg-green-700">
                <Play className="w-4 h-4 mr-2" />
                Semana {nflSeason.currentWeek}
              </Button>
              <Button variant="outline" className="border-blue-500 text-blue-400">
                <Calendar className="w-4 h-4 mr-2" />
                Temporada 2024-25
              </Button>
            </div>
            
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input 
                placeholder="Buscar jogadores NFL..." 
                className="pl-10 bg-slate-800 border-slate-700 text-white w-80"
              />
            </div>
          </div>

          {/* Meu Time NFL - Escalação Principal */}
          <Card className="bg-gradient-to-r from-orange-900/60 to-red-900/60 border-orange-400 text-white mb-6">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Users className="w-6 h-6 text-orange-400" />
                  <div>
                    <CardTitle>Meu Time NFL - Semana {nflSeason.currentWeek}</CardTitle>
                    <p className="text-orange-200 text-sm">Projeção: {nflLineup.totalPoints} pts · Ranking projetado: #{nflLineup.projectedRank}</p>
                  </div>
                </div>
                <Badge className="bg-orange-600 text-white animate-pulse">ATIVO</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 md:grid-cols-5 gap-3 mb-4">
                {Object.entries(nflLineup).slice(0, 9).map(([position, data], index) => (
                  <div key={index} className="text-center p-3 bg-orange-900/40 border border-orange-500/50 rounded-lg">
                    <Badge className="bg-orange-700 text-white text-xs mb-2">{position}</Badge>
                    <div className="text-sm font-medium text-orange-200 mb-1">{data.player}</div>
                    <div className="text-xs text-slate-400 mb-1">{data.team}</div>
                    <div className="text-lg font-bold text-white">{data.points}</div>
                    {data.cardBonus && (
                      <Badge className="bg-yellow-600 text-xs mt-1">Card {data.cardBonus}</Badge>
                    )}
                    {data.boostActive && (
                      <Badge className="bg-orange-600 text-xs mt-1 animate-pulse">⚡ {data.boostActive}</Badge>
                    )}
                    {data.boostTimeLeft && (
                      <div className="text-xs text-orange-300 mt-1">🕐 {data.boostTimeLeft}</div>
                    )}
                  </div>
                ))}
              </div>
              
              <div className="bg-green-900/40 p-3 rounded-lg border border-green-500/30 mb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-green-400" />
                    <span className="text-green-300 font-medium">Total: {nflLineup.totalPoints} pontos</span>
                    {nflLineup.totalBoostBonus && (
                      <Badge className="bg-yellow-600 text-xs animate-pulse">
                        <Zap className="w-3 h-3 mr-1" />
                        Boost {nflLineup.totalBoostBonus}
                      </Badge>
                    )}
                  </div>
                  <div className="text-right">
                    <div className="text-green-400 text-sm">Posição projetada</div>
                    <div className="text-green-300 font-bold">#{nflLineup.projectedRank}</div>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3">
                <Button className="flex-1 bg-orange-600 hover:bg-orange-700">
                  <Users className="w-4 h-4 mr-2" />
                  Ajustar Escalação
                </Button>
                <Button variant="outline" className="border-yellow-500 text-yellow-400">
                  <Zap className="w-4 h-4 mr-2" />
                  Usar Boost
                </Button>
                <Button variant="outline" className="border-green-500 text-green-400">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Troca Extra
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Grid Principal */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Calendário NFL 2024-25 */}
            <Card className="bg-slate-800 border-slate-700 text-white lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-blue-400" />
                  Calendário NFL 2024-25
                </CardTitle>
                <p className="text-slate-400 text-sm">Temporada regular · Playoffs · Super Bowl LIX</p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {nflSeason.weeks.map((week, index) => (
                    <div key={index} className={`p-3 rounded-lg border ${
                      week.status === 'active' ? 'bg-blue-900/40 border-blue-500/50' :
                      week.status === 'completed' ? 'bg-green-900/40 border-green-500/50' :
                      'bg-slate-700/50 border-slate-600/50'
                    }`}>
                      <div className="flex items-center justify-between mb-2">
                        <Badge className={`text-xs ${
                          week.status === 'active' ? 'bg-blue-600' :
                          week.status === 'completed' ? 'bg-green-600' :
                          'bg-slate-600'
                        }`}>
                          Semana {week.week}
                        </Badge>
                        {week.status === 'active' && <Badge className="bg-orange-600 text-xs animate-pulse">ATIVA</Badge>}
                      </div>
                      <div className="text-xs text-slate-400 mb-2">{week.date}</div>
                      {week.yourPoints && (
                        <div className="text-center">
                          <div className="text-lg font-bold text-white">{week.yourPoints}</div>
                          <div className="text-xs text-slate-400">#{week.rank}</div>
                        </div>
                      )}
                      {week.projected && (
                        <div className="text-center">
                          <div className="text-lg font-bold text-blue-400">{week.projected}</div>
                          <div className="text-xs text-blue-300">projetado</div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-medium text-slate-300 mb-2">Eventos Especiais</h4>
                  {nflSeason.specialEvents.slice(0, 4).map((event, index) => {
                    const IconComponent = event.icon || Clock
                    return (
                      <div key={index} className={`flex items-center justify-between p-2 rounded ${
                        event.special ? 'bg-orange-900/30' :
                        event.playoff ? 'bg-purple-900/30' :
                        event.championship ? 'bg-yellow-900/30' :
                        'bg-slate-700/30'
                      }`}>
                        <div className="flex items-center gap-2">
                          <IconComponent className="w-4 h-4" />
                          <span className="text-sm">{event.name}</span>
                        </div>
                        <span className="text-xs text-slate-400">{event.date}</span>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Liga dos Ouvintes 10 Jardas */}
            <Card className="bg-gradient-to-r from-green-800/60 to-blue-800/60 border-green-400 text-white">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Headphones className="w-5 h-5 text-green-400" />
                    <div>
                      <CardTitle className="text-lg">Liga dos Ouvintes</CardTitle>
                      <p className="text-green-200 text-sm">Oficial 10 Jardas</p>
                    </div>
                  </div>
                  <Badge className="bg-green-600 text-white">JP</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-4">
                  <div className="text-3xl font-bold text-green-400 mb-2">#{userData.position}</div>
                  <div className="text-sm text-slate-300 mb-3">Sua posição atual</div>
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    <div className="text-center">
                      <div className="text-xl font-bold text-blue-400">1.2K</div>
                      <div className="text-xs text-slate-400">Ouvintes</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-bold text-yellow-400">R$ 500</div>
                      <div className="text-xs text-slate-400">Prêmio</div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2 mb-4">
                  <h4 className="font-medium text-slate-300 text-sm">Top 3 Semana</h4>
                  {[
                    { name: 'Ana_Chiefs', points: '164.7', trend: 'up' },
                    { name: 'Pedro_Bills', points: '159.2', trend: 'up' },
                    { name: 'Maria_Fantasy', points: '156.8', trend: 'down' }
                  ].map((player, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-slate-800/50 rounded">
                      <div className="flex items-center gap-2">
                        <Avatar className="w-6 h-6 mr-2 border border-slate-600">
                          <AvatarFallback className="text-xs bg-blue-600">
                            {player.name.split('_')[0].slice(0, 2)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm">{player.name}</span>
                        {playersWithSkins[player.name] && (
                          <Badge className="text-xs ml-2 bg-slate-700 border-slate-500">
                            {playersWithSkins[player.name].logoSvg || playersWithSkins[player.name].teamName?.split(' ').pop()}
                          </Badge>
                        )}
                      </div>
                      <Badge className="bg-blue-600 text-xs">{player.points}</Badge>
                    </div>
                  ))}
                </div>
                
                <div className="flex gap-2">
                  <Button className="flex-1 bg-green-600 hover:bg-green-700 text-xs">
                    <Trophy className="w-3 h-3 mr-1" />
                    Ranking
                  </Button>
                  <Button variant="outline" className="border-blue-500 text-blue-400 text-xs">
                    <Tv className="w-3 h-3 mr-1" />
                    Live JP
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Draft Ao Vivo + Chat da Liga */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {/* Draft Ao Vivo */}
            <Card className="bg-gradient-to-r from-red-900/60 to-orange-900/60 border-red-400 text-white">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Gamepad2 className="w-6 h-6 text-red-400" />
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        Draft Ao Vivo
                        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                      </CardTitle>
                      <p className="text-red-200 text-sm">{liveDraft.name}</p>
                    </div>
                  </div>
                  <Badge className="bg-red-600 text-white animate-pulse">LIVE</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-red-200 text-sm">Próxima escolha:</span>
                    <span className="text-red-300 font-medium">{liveDraft.timeRemaining} restantes</span>
                  </div>
                  <div className="bg-red-900/40 p-3 rounded-lg border border-red-500/50">
                    <div className="text-center mb-2">
                      <div className="text-lg font-bold text-white">{liveDraft.currentPick.team}</div>
                      <div className="text-sm text-red-200">Round {liveDraft.currentPick.round}, Pick {liveDraft.currentPick.pick}</div>
                      <Badge className="bg-red-700 mt-1">{liveDraft.currentPick.position}</Badge>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-red-200 text-sm mb-2">Próximos na fila:</h4>
                  <div className="space-y-1">
                    {liveDraft.nextUp.map((team, index) => (
                      <div key={index} className={`flex items-center gap-2 p-2 rounded ${
                        team === 'Você' ? 'bg-orange-900/40 border border-orange-500/50' : 'bg-slate-800/30'
                      }`}>
                        <span className="text-sm">{index + 1}.</span>
                        <span className={`text-sm ${team === 'Você' ? 'text-orange-300 font-medium' : 'text-slate-300'}`}>
                          {team}
                        </span>
                        {team === 'Você' && <Badge className="bg-orange-600 text-xs ml-auto">SUA VEZ</Badge>}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button className="flex-1 bg-red-600 hover:bg-red-700 text-xs">
                    <Users className="w-3 h-3 mr-1" />
                    Entrar no Draft
                  </Button>
                  <Button variant="outline" className="border-orange-500 text-orange-400 text-xs">
                    <MessageCircle className="w-3 h-3 mr-1" />
                    Chat
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Chat da Liga */}
            <Card className="bg-gradient-to-r from-cyan-900/60 to-blue-900/60 border-cyan-400 text-white">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <MessageCircle className="w-6 h-6 text-cyan-400" />
                    <div>
                      <CardTitle>Chat da Liga</CardTitle>
                      <p className="text-cyan-200 text-sm">{leagueChat.activeNow} ouvintes online agora</p>
                    </div>
                  </div>
                  <Badge className="bg-cyan-600 text-white">{leagueChat.unreadCount} novas</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <div className="flex gap-1 mb-3">
                    {leagueChat.channels.map((channel, index) => (
                      <Button
                        key={index}
                        size="sm"
                        variant={channel.active ? "default" : "outline"}
                        className={`text-xs ${
                          channel.active ? 'bg-cyan-600' : 'border-cyan-500 text-cyan-400'
                        }`}
                      >
                        {channel.verified && <Crown className="w-3 h-3 mr-1" />}
                        {channel.name}
                        {channel.unread > 0 && (
                          <Badge className="bg-red-500 text-xs ml-1 px-1">{channel.unread}</Badge>
                        )}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 mb-4 max-h-48 overflow-y-auto">
                  {leagueChat.recentMessages.map((message, index) => (
                    <div key={index} className={`p-2 rounded-lg ${
                      message.type === 'tip' ? 'bg-green-900/40 border border-green-500/30' :
                      message.type === 'trade' ? 'bg-purple-900/40 border border-purple-500/30' :
                      message.urgent ? 'bg-red-900/40 border border-red-500/30' :
                      'bg-cyan-900/40'
                    }`}>
                      <div className="flex items-start gap-2">
                        <Avatar className="w-6 h-6 border border-slate-600">
                          <AvatarFallback className="text-xs bg-cyan-600">
                            {message.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-medium text-cyan-200">{message.user}</span>
                            {message.verified && <Crown className="w-3 h-3 text-yellow-400" />}
                            {playersWithSkins[message.user] && (
                              <Badge className="text-xs bg-slate-700 border-slate-500">
                                {playersWithSkins[message.user].logoSvg || playersWithSkins[message.user].teamName?.split(' ').pop()}
                              </Badge>
                            )}
                            <span className="text-xs text-slate-400">{message.time}</span>
                          </div>
                          <p className="text-sm text-white">{message.message}</p>
                          {message.reactions && (
                            <div className="flex gap-1 mt-1">
                              {message.reactions.map((reaction, i) => (
                                <Badge key={i} className="bg-slate-700 text-xs px-1">{reaction}</Badge>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2">
                  <Input 
                    placeholder="Digite sua mensagem..." 
                    className="flex-1 bg-cyan-900/30 border-cyan-500/50 text-white text-xs"
                  />
                  <Button size="sm" className="bg-cyan-600 hover:bg-cyan-700">
                    <Send className="w-3 h-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Atualizações Live + Centro Social */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {/* Atualizações em Tempo Real */}
            <Card className="bg-gradient-to-r from-purple-900/60 to-pink-900/60 border-purple-400 text-white">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Bell className="w-6 h-6 text-purple-400" />
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        Atualizações Live NFL
                        <Wifi className="w-4 h-4 text-green-400" />
                      </CardTitle>
                      <p className="text-purple-200 text-sm">Notícias e tendências em tempo real</p>
                    </div>
                  </div>
                  <Badge className="bg-purple-600 text-white">{liveUpdates.breaking.length} novas</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <h4 className="text-purple-200 font-medium text-sm mb-3">🚨 Breaking News</h4>
                  <div className="space-y-2">
                    {liveUpdates.breaking.map((news, index) => (
                      <div key={index} className="p-3 bg-purple-900/40 border border-purple-500/50 rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-purple-200 text-sm">{news.player}</span>
                            <Badge className="bg-slate-700 text-xs">{news.team}</Badge>
                          </div>
                          <div className="flex items-center gap-1">
                            {news.impact === 'positive' ? 
                              <TrendingUp className="w-3 h-3 text-green-400" /> :
                              <TrendingDown className="w-3 h-3 text-red-400" />
                            }
                            <span className="text-xs text-slate-400">{news.time}</span>
                          </div>
                        </div>
                        <p className="text-xs text-purple-100">{news.news}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-purple-200 font-medium text-sm mb-3">📈 Trending Players</h4>
                  <div className="space-y-2">
                    {liveUpdates.trending.map((trend, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-purple-900/30 rounded">
                        <div className="flex items-center gap-2">
                          {trend.trend === 'up' ? 
                            <TrendingUp className="w-3 h-3 text-green-400" /> :
                            <TrendingDown className="w-3 h-3 text-red-400" />
                          }
                          <span className="text-sm text-purple-200">{trend.player}</span>
                        </div>
                        <span className="text-xs text-slate-400">{trend.reason}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Button className="w-full bg-purple-600 hover:bg-purple-700 text-xs">
                  <Bell className="w-3 h-3 mr-1" />
                  Ver Todas as Atualizações
                </Button>
              </CardContent>
            </Card>

            {/* Centro Social */}
            <Card className="bg-gradient-to-r from-green-900/60 to-teal-900/60 border-green-400 text-white">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Activity className="w-6 h-6 text-green-400" />
                    <div>
                      <CardTitle>Centro Social</CardTitle>
                      <p className="text-green-200 text-sm">Interações e rivalidades</p>
                    </div>
                  </div>
                  <Badge className="bg-green-600 text-white">EXPERT</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <div className="text-center mb-3">
                    <div className="text-2xl font-bold text-green-400 mb-1">{socialSystem.userReputation.level}</div>
                    <div className="text-sm text-green-200">{socialSystem.userReputation.points} pontos de reputação</div>
                    <div className="flex justify-center gap-1 mt-2">
                      {socialSystem.userReputation.badges.slice(0, 3).map((badge, index) => (
                        <Badge key={index} className="bg-green-700 text-xs">{badge}</Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-green-200 font-medium text-sm mb-2">👥 Atividade dos Amigos</h4>
                  <div className="space-y-2">
                    {socialSystem.friendsActivity.map((activity, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-green-900/30 rounded">
                        <div className="flex items-center gap-2">
                          <Avatar className="w-5 h-5">
                            <AvatarFallback className="text-xs bg-green-600">
                              {activity.user.split('_')[0].slice(0, 2)}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-xs text-green-200">
                            {activity.user} {activity.action} {activity.player}
                          </span>
                        </div>
                        <span className="text-xs text-slate-400">{activity.time}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-green-200 font-medium text-sm mb-2">⚔️ Suas Rivalidades</h4>
                  <div className="space-y-2">
                    {socialSystem.rivalries.map((rivalry, index) => (
                      <div key={index} className="p-2 bg-green-900/30 rounded">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-green-200">{rivalry.opponent}</span>
                          <Badge className={`text-xs ${
                            rivalry.record.split('-')[0] > rivalry.record.split('-')[1] ? 'bg-green-600' : 'bg-red-600'
                          }`}>
                            {rivalry.record}
                          </Badge>
                        </div>
                        <div className="text-xs text-slate-400">
                          Último: {rivalry.lastMatchup} • Próximo: {rivalry.nextGame}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button className="flex-1 bg-green-600 hover:bg-green-700 text-xs">
                    <Users2 className="w-3 h-3 mr-1" />
                    Ver Perfil Social
                  </Button>
                  <Button variant="outline" className="border-teal-500 text-teal-400 text-xs">
                    <Swords className="w-3 h-3 mr-1" />
                    Desafiar
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Análises Táticas Avançadas */}
          <Card className="bg-gradient-to-r from-slate-800/60 to-indigo-900/60 border-slate-400 text-white mb-6">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <BarChart3 className="w-6 h-6 text-slate-400" />
                  <div>
                    <CardTitle>Análises Táticas Avançadas</CardTitle>
                    <p className="text-slate-300 text-sm">Insights baseados em dados para otimizar seu time</p>
                  </div>
                </div>
                <Badge className="bg-slate-600 text-white">PREMIUM</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                {tacticalAnalysis.weeklyInsights.map((insight, index) => (
                  <div key={index} className="p-4 bg-slate-900/40 border border-slate-500/50 rounded-lg">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="font-medium text-slate-200 text-sm">{insight.title}</h4>
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                        <span className="text-xs text-green-400">{insight.confidence}%</span>
                      </div>
                    </div>
                    <p className="text-xs text-slate-300 mb-3">{insight.analysis}</p>
                    <Badge className={`text-xs ${
                      insight.recommendation === 'MUST START' ? 'bg-green-600' :
                      insight.recommendation === 'FLEX PLAY' ? 'bg-yellow-600' :
                      'bg-slate-600'
                    }`}>
                      {insight.recommendation}
                    </Badge>
                  </div>
                ))}
              </div>

              <div className="bg-slate-900/40 p-4 rounded-lg border border-slate-500/50 mb-4">
                <h4 className="font-medium text-slate-200 text-sm mb-3">📊 Player Analytics</h4>
                <div className="space-y-2">
                  <div className="text-xs text-slate-300">🎯 {tacticalAnalysis.playerAnalytics.snapCount}</div>
                  <div className="text-xs text-slate-300">📈 {tacticalAnalysis.playerAnalytics.targetShare}</div>
                  <div className="text-xs text-slate-300">🏃 {tacticalAnalysis.playerAnalytics.redZone}</div>
                </div>
              </div>

              <Button className="w-full bg-slate-600 hover:bg-slate-700">
                <BarChart3 className="w-4 h-4 mr-2" />
                Acessar Análises Completas
              </Button>
            </CardContent>
          </Card>

          {/* Missões Semanais NFL */}
          <Card className="bg-gradient-to-r from-indigo-900/60 to-purple-900/60 border-indigo-400 text-white mb-6">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Target className="w-6 h-6 text-indigo-400" />
                  <div>
                    <CardTitle>Missões NFL - Semana {nflSeason.currentWeek}</CardTitle>
                    <p className="text-indigo-200 text-sm">Complete desafios e ganhe XP, Yard Coins e recompensas exclusivas</p>
                  </div>
                </div>
                <Badge className="bg-indigo-600 text-white">{nflMissions.filter(m => m.completed).length}/{nflMissions.length}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {nflMissions.map((mission, index) => (
                  <div key={index} className={`p-4 rounded-lg border ${
                    mission.completed ? 'bg-green-900/40 border-green-500/50' :
                    mission.special ? 'bg-orange-900/40 border-orange-500/50' :
                    'bg-indigo-900/40 border-indigo-500/50'
                  }`}>
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge className={`text-xs ${
                            mission.difficulty === 'Fácil' ? 'bg-green-600' :
                            mission.difficulty === 'Médio' ? 'bg-yellow-600' :
                            mission.difficulty === 'Difícil' ? 'bg-red-600' :
                            'bg-purple-600'
                          }`}>
                            {mission.difficulty}
                          </Badge>
                          {mission.special && <Badge className="bg-orange-600 text-xs animate-pulse">ESPECIAL</Badge>}
                        </div>
                        <h4 className="font-medium text-indigo-200 mb-1">{mission.title}</h4>
                        <p className="text-xs text-slate-300 mb-2">{mission.description}</p>
                      </div>
                    </div>
                    
                    <div className="bg-purple-900/30 p-2 rounded text-xs mb-3">
                      <div className="text-purple-300 mb-1">🏆 Recompensa:</div>
                      <div className="text-purple-200">{mission.reward}</div>
                    </div>
                    
                    {mission.total > 1 && (
                      <div className="mb-3">
                        <div className="flex justify-between text-xs text-slate-400 mb-1">
                          <span>Progresso:</span>
                          <span>{mission.progress}/{mission.total}</span>
                        </div>
                        <div className="w-full bg-slate-700 rounded-full h-1">
                          <div 
                            className={`h-1 rounded-full ${
                              mission.completed ? 'bg-green-500' : 'bg-indigo-500'
                            }`}
                            style={{ width: `${(mission.progress / mission.total) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    )}
                    
                    {mission.completed ? (
                      <Badge className="bg-green-600 text-white text-xs w-full justify-center">
                        ✓ CONCLUÍDA
                      </Badge>
                    ) : (
                      <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-xs">
                        <Target className="w-3 h-3 mr-1" />
                        Completar
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Ligas Patrocinadas */}
          <Card className="bg-gradient-to-r from-pink-900/60 to-purple-900/60 border-pink-400 text-white mb-6">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Megaphone className="w-6 h-6 text-pink-400" />
                  <div>
                    <CardTitle>Ligas Patrocinadas NFL</CardTitle>
                    <p className="text-pink-200 text-sm">Competições exclusivas com prêmios incríveis das marcas parceiras</p>
                  </div>
                </div>
                <Badge className="bg-pink-600 text-white animate-pulse">{sponsoredLeagues.filter(l => l.available).length} ABERTAS</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {sponsoredLeagues.map((league, index) => (
                  <div key={index} className={`p-4 rounded-lg border ${league.bgColor} ${league.borderColor} ${
                    !league.available ? 'opacity-60' : ''
                  }`}>
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <league.icon className={`w-5 h-5 ${league.brandColor}`} />
                        <Badge className={`text-xs ${
                          league.status === 'Aberta' ? 'bg-green-600' :
                          league.status === 'Premium' ? 'bg-orange-600' :
                          league.status === 'Exclusiva' ? 'bg-purple-600' :
                          league.status === 'VIP' ? 'bg-yellow-600' :
                          'bg-blue-600'
                        }`}>
                          {league.status}
                        </Badge>
                      </div>
                      {!league.available && <Badge className="bg-gray-600 text-xs">EM BREVE</Badge>}
                    </div>
                    
                    <div className="mb-3">
                      <h4 className={`font-medium ${league.brandColor} mb-1`}>{league.name}</h4>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className="bg-slate-800 text-white text-xs">{league.sponsor}</Badge>
                        <span className="text-xs text-slate-300">{league.participants}</span>
                      </div>
                      <p className="text-xs text-slate-300 mb-3">{league.description}</p>
                    </div>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-slate-400">Prêmio:</span>
                        <span className={`text-xs font-medium ${league.brandColor}`}>{league.prize}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-slate-400">Entrada:</span>
                        <span className="text-xs text-green-300">{league.entry}</span>
                      </div>
                      <div className="text-xs text-slate-400">
                        <div className="mb-1">📅 {league.nextEvent}</div>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <h5 className="text-xs font-medium text-slate-300 mb-2">Benefícios:</h5>
                      <div className="space-y-1">
                        {league.benefits.slice(0, 2).map((benefit, i) => (
                          <div key={i} className="text-xs text-slate-400 flex items-center gap-1">
                            <div className="w-1 h-1 bg-pink-400 rounded-full"></div>
                            {benefit}
                          </div>
                        ))}
                        {league.benefits.length > 2 && (
                          <div className="text-xs text-slate-500">+{league.benefits.length - 2} benefícios</div>
                        )}
                      </div>
                    </div>
                    
                    {league.available ? (
                      <Button className={`w-full text-xs ${
                        league.status === 'Aberta' ? 'bg-green-600 hover:bg-green-700' :
                        league.status === 'Premium' ? 'bg-orange-600 hover:bg-orange-700' :
                        league.status === 'Exclusiva' ? 'bg-purple-600 hover:bg-purple-700' :
                        'bg-blue-600 hover:bg-blue-700'
                      }`}>
                        <Trophy className="w-3 h-3 mr-1" />
                        {league.status === 'Exclusiva' ? 'Verificar Elegibilidade' :
                         league.status === 'Premium' ? 'Assinar & Participar' :
                         'Participar Agora'}
                      </Button>
                    ) : (
                      <Button disabled className="w-full bg-gray-600 text-xs">
                        <Clock className="w-3 h-3 mr-1" />
                        Em Breve
                      </Button>
                    )}
                  </div>
                ))}
              </div>
              
              <div className="bg-gradient-to-r from-pink-900/40 to-purple-900/40 p-4 rounded-lg border border-pink-500/30 mb-4">
                <div className="flex items-center gap-3 mb-3">
                  <Crown className="w-5 h-5 text-yellow-400" />
                  <div>
                    <h4 className="font-medium text-pink-200">Programa VIP Patrocinadores</h4>
                    <p className="text-xs text-pink-300">Acesso prioritário a todas as ligas exclusivas</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-3">
                  <div className="text-center">
                    <div className="text-lg font-bold text-yellow-400">6</div>
                    <div className="text-xs text-slate-400">Ligas Ativas</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-green-400">R$ 50K+</div>
                    <div className="text-xs text-slate-400">Em Prêmios</div>
                  </div>
                </div>
                <div className="text-xs text-pink-200 mb-3">
                  ✨ Acesso antecipado, prêmios exclusivos e experiências VIP
                </div>
              </div>
              
              <div className="flex gap-3">
                <Button className="flex-1 bg-pink-600 hover:bg-pink-700">
                  <Megaphone className="w-4 h-4 mr-2" />
                  Ver Todas as Ligas
                </Button>
                <Button variant="outline" className="border-purple-500 text-purple-400">
                  <Crown className="w-4 h-4 mr-2" />
                  Programa VIP
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Campanhas Interativas */}
          <Card className="bg-gradient-to-r from-emerald-900/60 to-green-900/60 border-emerald-400 text-white mb-6">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Gift className="w-6 h-6 text-emerald-400" />
                  <div>
                    <CardTitle>Campanhas Interativas NFL</CardTitle>
                    <p className="text-emerald-200 text-sm">Escale bem e ganhe recompensas reais das marcas parceiras</p>
                  </div>
                </div>
                <Badge className="bg-emerald-600 text-white animate-pulse">{interactiveCampaigns.filter(c => c.available).length} ATIVAS</Badge>
              </div>
            </CardHeader>
            <CardContent>
              {/* Notificações de Campanhas */}
              <div className="mb-6">
                <h4 className="text-emerald-200 font-medium text-sm mb-3">🔔 Suas Notificações</h4>
                <div className="space-y-2">
                  {campaignNotifications.map((notification, index) => (
                    <div key={index} className={`p-3 rounded-lg border ${
                      notification.type === 'completed' ? 'bg-green-900/40 border-green-500/50' :
                      notification.type === 'near_completion' ? 'bg-orange-900/40 border-orange-500/50' :
                      'bg-blue-900/40 border-blue-500/50'
                    }`}>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="text-sm text-white mb-1">{notification.message}</p>
                          <div className="text-xs text-slate-400 mb-2">{notification.campaign} • {notification.time}</div>
                          {notification.current && (
                            <div className="text-xs text-emerald-300">
                              Progresso: {notification.current} / {notification.target}
                            </div>
                          )}
                          {notification.reward && !notification.current && (
                            <div className="text-xs text-yellow-300">🏆 {notification.reward}</div>
                          )}
                        </div>
                        <Button size="sm" className={`text-xs ${
                          notification.type === 'completed' ? 'bg-green-600 hover:bg-green-700' :
                          notification.type === 'near_completion' ? 'bg-orange-600 hover:bg-orange-700' :
                          'bg-blue-600 hover:bg-blue-700'
                        }`}>
                          {notification.action}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Lista de Campanhas */}
              <div className="grid lg:grid-cols-2 gap-4 mb-6">
                {interactiveCampaigns.map((campaign, index) => (
                  <div key={index} className={`p-4 rounded-lg border ${campaign.bgColor} ${campaign.borderColor} ${
                    !campaign.available ? 'opacity-60' : ''
                  }`}>
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <campaign.icon className={`w-5 h-5 ${campaign.brandColor}`} />
                        <Badge className={`text-xs ${
                          campaign.difficulty === 'Fácil' ? 'bg-green-600' :
                          campaign.difficulty === 'Médio' ? 'bg-yellow-600' :
                          campaign.difficulty === 'Difícil' ? 'bg-orange-600' :
                          campaign.difficulty === 'Épico' ? 'bg-purple-600' :
                          'bg-red-600'
                        }`}>
                          {campaign.difficulty}
                        </Badge>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-slate-400">Custo</div>
                        <div className={`text-xs font-medium ${campaign.brandColor}`}>{campaign.cost}</div>
                      </div>
                    </div>

                    <div className="mb-3">
                      <h4 className={`font-medium ${campaign.brandColor} mb-1`}>{campaign.name}</h4>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className="bg-slate-800 text-white text-xs">{campaign.sponsor}</Badge>
                        <span className="text-xs text-slate-300">{campaign.participants}</span>
                      </div>
                      <p className="text-xs text-slate-300 mb-3">{campaign.description}</p>
                    </div>

                    {/* Barra de Progresso */}
                    <div className="mb-4">
                      <div className="flex justify-between text-xs text-slate-400 mb-1">
                        <span>Progresso:</span>
                        <span>{campaign.progress.current}/{campaign.progress.target}</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2 mb-2">
                        <div 
                          className={`h-2 rounded-full ${
                            campaign.progress.percentage >= 90 ? 'bg-green-500' :
                            campaign.progress.percentage >= 60 ? 'bg-yellow-500' :
                            'bg-emerald-500'
                          }`}
                          style={{ width: `${campaign.progress.percentage}%` }}
                        ></div>
                      </div>
                      {campaign.progress.percentage >= 90 && (
                        <div className="text-xs text-green-300 animate-pulse">🔥 Quase lá!</div>
                      )}
                    </div>

                    {/* Recompensa */}
                    <div className="mb-4 p-3 bg-slate-900/40 rounded-lg border border-slate-600/50">
                      <div className="text-xs text-slate-400 mb-1">🏆 Recompensa:</div>
                      <div className={`text-sm font-medium ${campaign.brandColor} mb-1`}>
                        {campaign.reward.value} - {campaign.reward.product}
                      </div>
                      <div className="text-xs text-green-300">{campaign.reward.estimated}</div>
                    </div>

                    {/* Requisitos */}
                    <div className="mb-4">
                      <h5 className="text-xs font-medium text-slate-300 mb-2">Requisitos:</h5>
                      <div className="space-y-1">
                        {campaign.requirements.map((req, i) => (
                          <div key={i} className="text-xs text-slate-400 flex items-center gap-1">
                            <div className="w-1 h-1 bg-emerald-400 rounded-full"></div>
                            {req}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tempo restante */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-400" />
                        <span className="text-xs text-slate-400">{campaign.timeLeft} restantes</span>
                      </div>
                      <Badge className={`text-xs ${
                        campaign.status === 'active' ? 'bg-green-600' :
                        campaign.status === 'premium' ? 'bg-yellow-600' :
                        'bg-slate-600'
                      }`}>
                        {campaign.status === 'active' ? 'ATIVA' :
                         campaign.status === 'premium' ? 'PREMIUM' :
                         'INATIVA'}
                      </Badge>
                    </div>

                    {/* Botões de ação */}
                    {campaign.available ? (
                      <div className="flex gap-2">
                        <Button className={`flex-1 text-xs ${
                          campaign.progress.percentage >= 100 ? 'bg-green-600 hover:bg-green-700' :
                          'bg-emerald-600 hover:bg-emerald-700'
                        }`}>
                          {campaign.progress.percentage >= 100 ? (
                            <>
                              <PartyPopper className="w-3 h-3 mr-1" />
                              Resgatar Prêmio
                            </>
                          ) : (
                            <>
                              <Gift className="w-3 h-3 mr-1" />
                              Participar
                            </>
                          )}
                        </Button>
                        <Button variant="outline" className="border-slate-500 text-slate-400 text-xs">
                          <Lightbulb className="w-3 h-3" />
                        </Button>
                      </div>
                    ) : (
                      <Button disabled className="w-full bg-gray-600 text-xs">
                        <Crown className="w-3 h-3 mr-1" />
                        Premium Apenas
                      </Button>
                    )}
                  </div>
                ))}
              </div>

              {/* Summary das Campanhas */}
              <div className="bg-gradient-to-r from-emerald-900/40 to-green-900/40 p-4 rounded-lg border border-emerald-500/30 mb-4">
                <div className="flex items-center gap-3 mb-3">
                  <Trophy className="w-5 h-5 text-yellow-400" />
                  <div>
                    <h4 className="font-medium text-emerald-200">Seus Resultados em Campanhas</h4>
                    <p className="text-xs text-emerald-300">Performance atual na temporada</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 mb-3">
                  <div className="text-center">
                    <div className="text-lg font-bold text-yellow-400">7</div>
                    <div className="text-xs text-slate-400">Completadas</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-green-400">R$ 1.2K</div>
                    <div className="text-xs text-slate-400">Em Prêmios</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-emerald-400">89%</div>
                    <div className="text-xs text-slate-400">Taxa Sucesso</div>
                  </div>
                </div>
                <div className="text-xs text-emerald-200">
                  🔥 Você está no Top 5% dos participantes de campanhas!
                </div>
              </div>

              <div className="flex gap-3">
                <Button className="flex-1 bg-emerald-600 hover:bg-emerald-700">
                  <Gift className="w-4 h-4 mr-2" />
                  Ver Todas as Campanhas
                </Button>
                <Button variant="outline" className="border-green-500 text-green-400">
                  <Ticket className="w-4 h-4 mr-2" />
                  Meus Cupons
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Experiências Exclusivas & Plano Premium */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {/* Experiências Patrocinadas */}
            <Card className="bg-gradient-to-r from-cyan-900/60 to-blue-900/60 border-cyan-400 text-white">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Gift className="w-6 h-6 text-cyan-400" />
                    <div>
                      <CardTitle>Experiências Exclusivas NFL</CardTitle>
                      <p className="text-cyan-200 text-sm">Eventos especiais com nossos parceiros</p>
                    </div>
                  </div>
                  <Badge className="bg-cyan-600 text-white">GRÁTIS</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {exclusiveExperiences.map((exp, index) => {
                    const IconComponent = exp.icon
                    return (
                      <div key={index} className={`p-3 rounded-lg border ${
                        exp.available ? 'bg-cyan-900/40 border-cyan-500/50' : 'bg-slate-800/50 border-slate-600/50'
                      }`}>
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <IconComponent className="w-4 h-4 text-cyan-400" />
                            <span className="font-medium text-cyan-200 text-sm">{exp.title}</span>
                          </div>
                          <Badge className="bg-cyan-700 text-xs">{exp.sponsor}</Badge>
                        </div>
                      <p className="text-xs text-slate-300 mb-2">{exp.description}</p>
                      <div className="flex justify-between items-end">
                        <div>
                          <div className="text-xs text-green-300">✨ {exp.benefit}</div>
                          <div className="text-xs text-yellow-300">🏆 {exp.reward}</div>
                        </div>
                        {exp.available ? (
                          <Button size="sm" className="bg-cyan-600 hover:bg-cyan-700 text-xs">
                            Participar
                          </Button>
                        ) : (
                          <Badge className="bg-gray-600 text-xs">Premium</Badge>
                        )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Plano Técnico Premium */}
            <Card className="bg-gradient-to-r from-yellow-900/60 to-amber-900/60 border-yellow-400 text-white">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <BarChart3 className="w-6 h-6 text-yellow-400" />
                    <div>
                      <CardTitle>{premiumPlan.name}</CardTitle>
                      <p className="text-yellow-200 text-sm">Análises exclusivas do JP e muito mais</p>
                    </div>
                  </div>
                  <Badge className="bg-yellow-600 text-white font-bold">{premiumPlan.price}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 mb-4">
                  {premiumPlan.features.slice(0, 5).map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full"></div>
                      <span className="text-sm text-yellow-200">{feature}</span>
                    </div>
                  ))}
                  <div className="text-xs text-slate-400 mt-2">
                    + {premiumPlan.features.length - 5} recursos adicionais
                  </div>
                </div>
                
                <div className="bg-yellow-900/40 p-3 rounded-lg border border-yellow-500/30 mb-4">
                  <div className="text-xs text-yellow-300 mb-1">📊 Próximo conteúdo:</div>
                  <div className="text-xs text-yellow-200">{premiumPlan.nextContent}</div>
                  <div className="text-xs text-slate-400 mt-1">{premiumPlan.currentSubscribers}</div>
                </div>
                
                <Button className="w-full bg-yellow-600 hover:bg-yellow-700">
                  <Crown className="w-4 h-4 mr-2" />
                  Assinar Plano Técnico
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Sistema de Boost de Pontuação & Trocas Extras */}
          <BoostSection />

          {/* Skins NFL - Sistema Elegante e Leve */}
          <SkinSection />

          {/* Cards NFL Ativos */}
          <Card className="bg-gradient-to-r from-emerald-900/60 to-teal-900/60 border-emerald-400 text-white mb-6">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CreditCard className="w-6 h-6 text-emerald-400" />
                  <div>
                    <CardTitle>Cards NFL Ativos - Bônus Aplicados</CardTitle>
                    <p className="text-emerald-200 text-sm">Seus cards estão dando bônus reais aos jogadores escalados</p>
                  </div>
                </div>
                <Badge className="bg-emerald-600 text-white animate-pulse">{activeCards.length} ATIVOS</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4 mb-4">
                {activeCards.map((card, index) => (
                  <div key={index} className="p-4 rounded-lg bg-emerald-900/40 border border-emerald-500/50">
                    <div className="text-center mb-3">
                      <div className={`w-16 h-20 mx-auto rounded-lg flex items-center justify-center border-2 ${
                        card.rarity === 'Lendário' ? 'bg-gradient-to-b from-orange-600 to-red-600 border-orange-400' :
                        card.rarity === 'Épico' ? 'bg-gradient-to-b from-purple-600 to-indigo-600 border-purple-400' :
                        'bg-gradient-to-b from-blue-600 to-blue-800 border-blue-400'
                      }`}>
                        {card.team === 'Chiefs' ? <Crown className="w-8 h-8 text-white" /> :
                         card.team === 'Vikings' ? <Zap className="w-8 h-8 text-white" /> :
                         <Shield className="w-8 h-8 text-white" />}
                      </div>
                    </div>
                    
                    <div className="text-center mb-3">
                      <div className="text-sm font-medium text-emerald-200">{card.name}</div>
                      <div className="text-xs text-slate-400">{card.player}</div>
                      <Badge className={`text-xs mt-1 ${
                        card.rarity === 'Lendário' ? 'bg-orange-600' :
                        card.rarity === 'Épico' ? 'bg-purple-600' :
                        'bg-blue-600'
                      }`}>
                        {card.rarity}
                      </Badge>
                    </div>
                    
                    <div className="bg-emerald-900/30 p-2 rounded text-center mb-3">
                      <div className="text-xs text-emerald-300 mb-1">Aplicado em:</div>
                      <div className="text-xs text-emerald-200">{card.appliedTo} - {card.effect}</div>
                    </div>
                    
                    <div className="flex items-center justify-center gap-1 bg-green-900/40 p-1 rounded">
                      <Zap className="w-3 h-3 text-green-400" />
                      <span className="text-xs text-green-300">BÔNUS ATIVO</span>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="flex gap-3">
                <Button className="flex-1 bg-emerald-600 hover:bg-emerald-700">
                  <CreditCard className="w-4 h-4 mr-2" />
                  Ver Todos os Cards
                </Button>
                <Button variant="outline" className="border-purple-500 text-purple-400">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Loja de Cards
                </Button>
              </div>
            </CardContent>
          </Card>
          
        </div>
      </div>
    </div>
  )
}

// App principal com Providers de Skin e Boost
export default function App() {
  return (
    <SkinProvider>
      <BoostProvider>
        <AppContent />
      </BoostProvider>
    </SkinProvider>
  )
}