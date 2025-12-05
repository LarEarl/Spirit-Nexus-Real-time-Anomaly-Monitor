import { Spirit, ThreatLevel } from '@/shared/types/spirit';

const MOCK_SPIRITS: Spirit[] = [
  {
    id: '1',
    name: 'Kitsune',
    threatLevel: 'Medium',
    location: 'Shibuya District',
    status: 'Active',
  },
  {
    id: '2',
    name: 'Tengu',
    threatLevel: 'High',
    location: 'Shinjuku Station',
    status: 'Active',
  },
  {
    id: '3',
    name: 'Tanuki',
    threatLevel: 'Low',
    location: 'Akihabara',
    status: 'Active',
  },
  {
    id: '4',
    name: 'Oni',
    threatLevel: 'Critical',
    location: 'Roppongi Hills',
    status: 'Active',
  },
  {
    id: '5',
    name: 'Yuki-onna',
    threatLevel: 'Medium',
    location: 'Asakusa Temple',
    status: 'Active',
  },
  {
    id: '6',
    name: 'Kappa',
    threatLevel: 'Low',
    location: 'Sumida River',
    status: 'Active',
  },
];

let spirits = [...MOCK_SPIRITS];

export function getSpirits(): Spirit[] {
  return spirits;
}

export function captureSpirit(id: string): { success: boolean; spirit?: Spirit; error?: string } {
  const shouldFail = Math.random() < 0.3;
  
  if (shouldFail) {
    return {
      success: false,
      error: 'Failed to capture spirit. Spiritual energy interference detected.',
    };
  }
  
  const spiritIndex = spirits.findIndex(s => s.id === id);
  
  if (spiritIndex === -1) {
    return {
      success: false,
      error: 'Spirit not found.',
    };
  }
  
  spirits[spiritIndex] = {
    ...spirits[spiritIndex],
    status: 'Captured',
  };
  
  return {
    success: true,
    spirit: spirits[spiritIndex],
  };
}

export function updateSpiritThreatLevel(id: string, threatLevel: ThreatLevel): Spirit | null {
  const spiritIndex = spirits.findIndex(s => s.id === id);
  
  if (spiritIndex === -1) {
    return null;
  }
  
  spirits[spiritIndex] = {
    ...spirits[spiritIndex],
    threatLevel,
  };
  
  return spirits[spiritIndex];
}

export function getRandomActiveSpiritId(): string | null {
  const activeSpirits = spirits.filter(s => s.status === 'Active');
  
  if (activeSpirits.length === 0) {
    return null;
  }
  
  const randomIndex = Math.floor(Math.random() * activeSpirits.length);
  return activeSpirits[randomIndex].id;
}

export function getRandomThreatLevel(): ThreatLevel {
  const levels: ThreatLevel[] = ['Low', 'Medium', 'High', 'Critical'];
  const randomIndex = Math.floor(Math.random() * levels.length);
  return levels[randomIndex];
}
