import { DataRecord } from "./types";

export const MOCK_DATA: DataRecord[] = [
  { id: '1', timestamp: '2026-04-01T10:00:00Z', category: 'Sales', value: 1250, user: 'João Silva', email: 'joao@borogodo.com', status: 'active' },
  { id: '2', timestamp: '2026-04-02T11:30:00Z', category: 'Marketing', value: 850, user: 'Maria Santos', email: 'maria@borogodo.com', status: 'active' },
  { id: '3', timestamp: '2026-04-03T09:15:00Z', category: 'Product', value: 2100, user: 'Pedro Costa', email: 'pedro@borogodo.com', status: 'pending' },
  { id: '4', timestamp: '2026-04-04T14:45:00Z', category: 'Sales', value: 1750, user: 'Ana Oliveira', email: 'ana@borogodo.com', status: 'active' },
  { id: '5', timestamp: '2026-04-05T16:20:00Z', category: 'Support', value: 450, user: 'Carlos Lima', email: 'carlos@borogodo.com', status: 'archived' },
  { id: '6', timestamp: '2026-04-06T10:10:00Z', category: 'Marketing', value: 1100, user: 'Lucia Ferreira', email: 'lucia@borogodo.com', status: 'active' },
  { id: '7', timestamp: '2026-04-07T08:00:00Z', category: 'Sales', value: 2300, user: 'Ricardo Souza', email: 'ricardo@borogodo.com', status: 'active' },
];

export const CATEGORIES = ['Sales', 'Marketing', 'Product', 'Support'];
export const STATUSES = ['active', 'pending', 'archived'];
