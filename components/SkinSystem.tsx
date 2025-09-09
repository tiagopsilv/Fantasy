import React, { createContext, useContext, useMemo, useState, useEffect } from 'react';
import { Palette, Users, Eye, CheckCircle, ShoppingBag, Search, Crown, Star, Shield, Zap, Flame } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Avatar, AvatarFallback } from './ui/avatar';

// Types (mínimo necessário)
type TeamId =
  | 'ari'|'atl'|'bal'|'buf'|'car'|'chi'|'cin'|'cle'|'dal'|'den'|'det'|'gb'
  | 'hou'|'ind'|'jax'|'kc'|'lv'|'lar'|'lac'|'mia'|'min'|'ne'|'no'|'nyg'
  | 'nyj'|'phi'|'pit'|'sf'|'sea'|'tb'|'ten'|'was';

type Skin = {
  id: TeamId;
  teamName: string;
  rarity: 'Comum'|'Raro'|'Épico'|'Lendário';
  priceBRL: number;
  logoSvg: string;       // caminho para SVG do escudo (leve!)
  colors: {
    primary: string;     // #003594 etc
    secondary: string;
    accent: string;
    gradient: string;    // 'linear-gradient(135deg, ...)'
  };
  owned?: boolean;
};

type PublicSkin = { user: string; skinId: TeamId; avatarUrl?: string };

// Data completa dos 32 times NFL (cores oficiais + SVGs leves)
const SKINS: Skin[] = [
  // AFC East
  {
    id: 'buf',
    teamName: 'Buffalo Bills',
    rarity: 'Comum',
    priceBRL: 15.9,
    logoSvg: '🦬', // Placeholder - em produção seria /assets/nfl-logos/buf.svg
    colors: {
      primary: '#00338D',
      secondary: '#C60C30',
      accent: '#ffffff',
      gradient: 'linear-gradient(135deg, #00338D 0%, #C60C30 50%, #ffffff 100%)'
    },
    owned: false
  },
  {
    id: 'mia',
    teamName: 'Miami Dolphins',
    rarity: 'Comum',
    priceBRL: 15.9,
    logoSvg: '🐬',
    colors: {
      primary: '#008E97',
      secondary: '#FC4C02',
      accent: '#005778',
      gradient: 'linear-gradient(135deg, #008E97 0%, #FC4C02 50%, #005778 100%)'
    },
    owned: true
  },
  {
    id: 'ne',
    teamName: 'New England Patriots',
    rarity: 'Lendário',
    priceBRL: 49.9,
    logoSvg: '🏆',
    colors: {
      primary: '#002244',
      secondary: '#C60C30',
      accent: '#B0B7BC',
      gradient: 'linear-gradient(135deg, #002244 0%, #C60C30 50%, #B0B7BC 100%)'
    },
    owned: false
  },
  {
    id: 'nyj',
    teamName: 'New York Jets',
    rarity: 'Comum',
    priceBRL: 15.9,
    logoSvg: '✈️',
    colors: {
      primary: '#125740',
      secondary: '#000000',
      accent: '#ffffff',
      gradient: 'linear-gradient(135deg, #125740 0%, #000000 50%, #ffffff 100%)'
    },
    owned: true
  },
  // AFC West
  {
    id: 'kc',
    teamName: 'Kansas City Chiefs',
    rarity: 'Épico',
    priceBRL: 29.9,
    logoSvg: '👑',
    colors: {
      primary: '#E31837',
      secondary: '#FFB81C',
      accent: '#ffffff',
      gradient: 'linear-gradient(135deg, #E31837 0%, #FFB81C 50%, #ffffff 100%)'
    },
    owned: true
  },
  {
    id: 'lv',
    teamName: 'Las Vegas Raiders',
    rarity: 'Raro',
    priceBRL: 24.9,
    logoSvg: '🏴‍☠️',
    colors: {
      primary: '#000000',
      secondary: '#A5ACAF',
      accent: '#ffffff',
      gradient: 'linear-gradient(135deg, #000000 0%, #A5ACAF 50%, #ffffff 100%)'
    },
    owned: true
  },
  {
    id: 'lac',
    teamName: 'Los Angeles Chargers',
    rarity: 'Comum',
    priceBRL: 15.9,
    logoSvg: '⚡',
    colors: {
      primary: '#0080C6',
      secondary: '#FFC20E',
      accent: '#ffffff',
      gradient: 'linear-gradient(135deg, #0080C6 0%, #FFC20E 50%, #ffffff 100%)'
    },
    owned: false
  },
  {
    id: 'den',
    teamName: 'Denver Broncos',
    rarity: 'Raro',
    priceBRL: 24.9,
    logoSvg: '🐴',
    colors: {
      primary: '#FB4F14',
      secondary: '#002244',
      accent: '#ffffff',
      gradient: 'linear-gradient(135deg, #FB4F14 0%, #002244 50%, #ffffff 100%)'
    },
    owned: false
  },
  // NFC East
  {
    id: 'dal',
    teamName: 'Dallas Cowboys',
    rarity: 'Épico',
    priceBRL: 29.9,
    logoSvg: '⭐',
    colors: {
      primary: '#003594',
      secondary: '#041E42',
      accent: '#869397',
      gradient: 'linear-gradient(135deg, #003594 0%, #041E42 50%, #869397 100%)'
    },
    owned: true
  },
  {
    id: 'phi',
    teamName: 'Philadelphia Eagles',
    rarity: 'Raro',
    priceBRL: 24.9,
    logoSvg: '🦅',
    colors: {
      primary: '#004C54',
      secondary: '#A5ACAF',
      accent: '#ACC0C6',
      gradient: 'linear-gradient(135deg, #004C54 0%, #A5ACAF 50%, #ACC0C6 100%)'
    },
    owned: false
  },
  {
    id: 'nyg',
    teamName: 'New York Giants',
    rarity: 'Comum',
    priceBRL: 15.9,
    logoSvg: '🏙️',
    colors: {
      primary: '#0B2265',
      secondary: '#A71930',
      accent: '#A5ACAF',
      gradient: 'linear-gradient(135deg, #0B2265 0%, #A71930 50%, #A5ACAF 100%)'
    },
    owned: true
  },
  {
    id: 'was',
    teamName: 'Washington Commanders',
    rarity: 'Comum',
    priceBRL: 15.9,
    logoSvg: '🎖️',
    colors: {
      primary: '#5A1414',
      secondary: '#FFB612',
      accent: '#ffffff',
      gradient: 'linear-gradient(135deg, #5A1414 0%, #FFB612 50%, #ffffff 100%)'
    },
    owned: false
  }
  // Adicionar mais times conforme necessário...
];

// Dados da comunidade (em produção viria de API)
const COMMUNITY: PublicSkin[] = [
  { user: 'Ana_Chiefs', skinId: 'kc' },
  { user: 'Pedro_Bills', skinId: 'buf' },
  { user: 'Luana_Dolphins', skinId: 'mia' },
  { user: 'Carlos_Cowboys', skinId: 'dal' },
  { user: 'Maria_Eagles', skinId: 'phi' },
  { user: 'João_Patriots', skinId: 'ne' },
  { user: 'Lucas_Raiders', skinId: 'lv' },
  { user: 'Sofia_Giants', skinId: 'nyg' }
];

// ---------- Contexto de Skin (leve e performático) ----------
type SkinCtx = { active: Skin; setActive: (s: Skin) => void };
const SkinContext = createContext<SkinCtx | null>(null);

export const useSkin = () => {
  const ctx = useContext(SkinContext);
  if (!ctx) throw new Error('useSkin precisa estar dentro do <SkinProvider/>');
  return ctx;
};

export function SkinProvider({ children }: { children: React.ReactNode }) {
  const defaultSkin = SKINS.find(s => s.owned) || SKINS[0];
  const [active, setActive] = useState<Skin>(defaultSkin);

  // Aplica tokens CSS vars no <html> (leve e global, zero reflow)
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--skin-primary', active.colors.primary);
    root.style.setProperty('--skin-secondary', active.colors.secondary);
    root.style.setProperty('--skin-accent', active.colors.accent);
    root.style.setProperty('--skin-gradient', active.colors.gradient);
    
    // Para compatibilidade com classes existentes
    root.style.setProperty('--color-primary', active.colors.primary);
    root.style.setProperty('--gradient-skin', active.colors.gradient);
  }, [active]);

  const value = useMemo(() => ({ active, setActive }), [active]);
  return <SkinContext.Provider value={value}>{children}</SkinContext.Provider>;
}

// ---------- UI: Picker + Comunidade (componente leve) ----------
export function SkinSection() {
  const { active, setActive } = useSkin();
  const [tab, setTab] = useState<'minhas' | 'comunidade'>('minhas');
  const [query, setQuery] = useState('');

  // Filtragem otimizada (memoizada)
  const filtered = useMemo(() => {
    const data = tab === 'minhas' ? SKINS.filter(s => s.owned) : SKINS;
    const term = query.trim().toLowerCase();
    return term ? data.filter(s => s.teamName.toLowerCase().includes(term)) : data;
  }, [tab, query]);

  const communityFiltered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return term 
      ? COMMUNITY.filter(u => 
          u.user.toLowerCase().includes(term) || 
          SKINS.find(s => s.id === u.skinId)?.teamName.toLowerCase().includes(term)
        )
      : COMMUNITY;
  }, [query]);

  return (
    <Card className="bg-slate-900 border-slate-700 text-white">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between mb-4">
          <CardTitle className="flex items-center gap-2">
            <Palette className="w-5 h-5 text-purple-300" />
            Skins NFL
          </CardTitle>
          <Badge 
            className="text-white animate-pulse"
            style={{ backgroundColor: 'var(--skin-primary)' }}
          >
            Ativa: {active.teamName}
          </Badge>
        </div>

        {/* Tabs + Search */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex gap-2">
            <Button
              size="sm"
              className={tab === 'minhas' ? 'bg-purple-600 hover:bg-purple-700' : 'bg-transparent border border-slate-600 text-slate-300 hover:bg-slate-800'}
              onClick={() => setTab('minhas')}
            >
              Minhas Skins
            </Button>
            <Button
              size="sm"
              className={tab === 'comunidade' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-transparent border border-slate-600 text-slate-300 hover:bg-slate-800'}
              onClick={() => setTab('comunidade')}
            >
              <Users className="w-4 h-4 mr-1" />
              Comunidade
            </Button>
          </div>
          
          <div className="relative flex-1 max-w-xs">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <Input
              className="pl-9 bg-slate-800 border-slate-700 text-white"
              placeholder={tab === 'comunidade' ? 'Buscar time ou usuário…' : 'Buscar time…'}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Preview leve da skin ativa */}
        <div
          className="rounded-lg px-4 py-3 border border-white/20"
          style={{ background: 'var(--skin-gradient)' }}
        >
          <div className="flex items-center gap-3">
            <div 
              className="w-10 h-10 rounded-lg flex items-center justify-center text-2xl bg-black/20"
              role="img" 
              aria-label={`Logo ${active.teamName}`}
            >
              {active.logoSvg}
            </div>
            <div className="text-white/90">
              <div className="text-sm font-medium">{active.teamName}</div>
              <div className="text-xs opacity-80">Tema aplicado ao site</div>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        {tab === 'comunidade' ? (
          <CommunityGrid users={communityFiltered} />
        ) : (
          <SkinsGrid
            skins={filtered}
            activeId={active.id}
            onEquip={(skin) => setActive(skin)}
          />
        )}
      </CardContent>
    </Card>
  );
}

// Grid de skins (leve, sem animações excessivas)
function SkinsGrid({
  skins,
  activeId,
  onEquip
}: {
  skins: Skin[];
  activeId: TeamId;
  onEquip: (s: Skin) => void;
}) {
  if (skins.length === 0) {
    return (
      <div className="text-center text-slate-400 py-8">
        <Eye className="w-8 h-8 mx-auto mb-2 opacity-50" />
        <p>Nenhuma skin encontrada</p>
      </div>
    );
  }

  return (
    <div className="grid gap-3 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {skins.map((skin) => (
        <SkinCard 
          key={skin.id} 
          skin={skin} 
          isActive={skin.id === activeId}
          onEquip={onEquip}
        />
      ))}
    </div>
  );
}

// Card individual da skin (componente otimizado)
function SkinCard({ 
  skin, 
  isActive, 
  onEquip 
}: { 
  skin: Skin; 
  isActive: boolean; 
  onEquip: (s: Skin) => void;
}) {
  return (
    <div 
      className={`rounded-lg border p-3 transition-colors ${
        isActive 
          ? 'border-yellow-400 bg-yellow-900/20' 
          : 'border-slate-700 bg-slate-800/60 hover:bg-slate-800'
      }`}
    >
      {/* Logo + Nome */}
      <div className="flex items-center gap-2 mb-3">
        <div 
          className="w-8 h-8 rounded flex items-center justify-center text-lg bg-slate-700/50"
          role="img"
          aria-label={`Logo ${skin.teamName}`}
        >
          {skin.logoSvg}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-medium text-white truncate">{skin.teamName}</div>
        </div>
      </div>

      {/* Preview do gradiente */}
      <div
        className="h-12 rounded mb-3 border border-slate-600/50"
        style={{ background: skin.colors.gradient }}
        aria-hidden="true"
      />

      {/* Raridade + Preço */}
      <div className="flex items-center justify-between text-xs mb-3">
        <Badge className={
          skin.rarity === 'Lendário' ? 'bg-orange-600' :
          skin.rarity === 'Épico' ? 'bg-purple-600' :
          skin.rarity === 'Raro' ? 'bg-blue-600' : 'bg-green-600'
        }>
          {skin.rarity}
        </Badge>
        {!skin.owned && (
          <span className="text-slate-300 font-medium">
            R$ {skin.priceBRL.toFixed(2).replace('.', ',')}
          </span>
        )}
      </div>

      {/* Botão de ação */}
      {isActive ? (
        <Badge className="w-full bg-yellow-600 text-white justify-center py-2">
          <CheckCircle className="w-3 h-3 mr-1" /> 
          Skin Ativa
        </Badge>
      ) : skin.owned ? (
        <Button 
          className="w-full bg-purple-600 hover:bg-purple-700"
          size="sm"
          onClick={() => onEquip(skin)}
        >
          <Palette className="w-3 h-3 mr-1" /> 
          Equipar
        </Button>
      ) : (
        <Button 
          variant="outline" 
          className="w-full border-emerald-500 text-emerald-400 hover:bg-emerald-900/20"
          size="sm"
        >
          <ShoppingBag className="w-3 h-3 mr-1" /> 
          Comprar
        </Button>
      )}
    </div>
  );
}

// Grid da comunidade (paginável/infinite scroll em produção)
function CommunityGrid({ users }: { users: PublicSkin[] }) {
  const skinsById = new Map(SKINS.map(s => [s.id, s]));

  if (users.length === 0) {
    return (
      <div className="text-center text-slate-400 py-8">
        <Eye className="w-8 h-8 mx-auto mb-2 opacity-50" />
        <p>Nenhum usuário encontrado</p>
      </div>
    );
  }

  return (
    <div className="grid gap-3 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {users.map((user) => {
        const skin = skinsById.get(user.skinId);
        if (!skin) return null;

        return (
          <div key={user.user} className="rounded-lg border border-slate-700 p-3 bg-slate-800/60">
            {/* Avatar + Nome */}
            <div className="flex items-center gap-2 mb-2">
              <Avatar className="w-6 h-6">
                <AvatarFallback className="text-xs bg-slate-600">
                  {user.user.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="text-sm text-white truncate">{user.user}</div>
            </div>

            {/* Preview do gradiente */}
            <div
              className="h-10 rounded mb-2 border border-slate-600/50"
              style={{ background: skin.colors.gradient }}
              aria-hidden="true"
            />

            {/* Time + Ação */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 min-w-0">
                <span className="text-lg" role="img" aria-label={`Logo ${skin.teamName}`}>
                  {skin.logoSvg}
                </span>
                <span className="text-xs text-slate-300 truncate">{skin.teamName}</span>
              </div>
              <Button 
                variant="outline" 
                size="sm"
                className="border-slate-600 text-slate-400 hover:bg-slate-700 px-2"
              >
                <Eye className="w-3 h-3" />
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
}