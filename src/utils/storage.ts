import { Lead, Transformation, Program } from '../types';
import { INITIAL_LEADS, INITIAL_TRANSFORMATIONS, INITIAL_PROGRAMS } from '../data/initialData';

const LEADS_KEY = 'mahraja_leads';
const TRANSFORMATIONS_KEY = 'mahraja_transformations';
const PROGRAMS_KEY = 'mahraja_programs';

// Helper to safely parse JSON
function safeGet<T>(key: string, fallback: T): T {
  try {
    const item = localStorage.getItem(key);
    if (!item) return fallback;
    const parsed = JSON.parse(item);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : fallback;
  } catch (e) {
    console.error(`Error reading ${key} from localStorage:`, e);
    return fallback;
  }
}

function safeSet<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event('mahraja_data_updated'));
  } catch (e) {
    console.error(`Error writing ${key} to localStorage:`, e);
  }
}

// Leads Storage
export const getStoredLeads = (): Lead[] => {
  return safeGet<Lead[]>(LEADS_KEY, INITIAL_LEADS);
};

export const saveStoredLeads = (leads: Lead[]): void => {
  safeSet(LEADS_KEY, leads);
};

export const addStoredLead = (lead: Lead): Lead[] => {
  const currentLeads = getStoredLeads();
  // Avoid duplicate by ID if exists
  const exists = currentLeads.some(l => l.id === lead.id);
  const updated = exists ? currentLeads : [lead, ...currentLeads];
  saveStoredLeads(updated);
  return updated;
};

// Transformations Storage
export const getStoredTransformations = (): Transformation[] => {
  return safeGet<Transformation[]>(TRANSFORMATIONS_KEY, INITIAL_TRANSFORMATIONS);
};

export const saveStoredTransformations = (transformations: Transformation[]): void => {
  safeSet(TRANSFORMATIONS_KEY, transformations);
};

export const addStoredTransformation = (transformation: Transformation): Transformation[] => {
  const current = getStoredTransformations();
  const updated = [transformation, ...current];
  saveStoredTransformations(updated);
  return updated;
};

// Programs Storage
export const getStoredPrograms = (): Program[] => {
  return safeGet<Program[]>(PROGRAMS_KEY, INITIAL_PROGRAMS);
};

export const saveStoredPrograms = (programs: Program[]): void => {
  safeSet(PROGRAMS_KEY, programs);
};
