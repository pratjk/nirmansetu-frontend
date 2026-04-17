import { useState, useEffect } from 'react';
import { Project, MOCK_LEADS, MOCK_WALLET, Bid, ProjectType } from '../data/mockData';

// Constants for localStorage keys
const STORAGE_KEYS = {
  PROJECTS: 'nirman_projects',
  WALLET: 'nirman_wallet',
};

// Initialize DB if empty
const initializeDB = () => {
  if (!localStorage.getItem(STORAGE_KEYS.PROJECTS)) {
    // MOCK_LEADS contains all projects from MOCK_PROJECTS and an additional one.
    // It's a good starting point for our DB.
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(MOCK_LEADS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.WALLET)) {
    localStorage.setItem(STORAGE_KEYS.WALLET, JSON.stringify(MOCK_WALLET));
  }
};

// Custom Hook for Projects DB
export function useProjectsDB() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    initializeDB();
    loadProjects();
  }, []);

  const loadProjects = () => {
    const data = localStorage.getItem(STORAGE_KEYS.PROJECTS);
    if (data) {
      setProjects(JSON.parse(data));
    }
  };

  const saveProjects = (newProjects: Project[]) => {
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(newProjects));
    setProjects(newProjects);
  };

  const addProject = (projectDetails: {
    title: string;
    type: ProjectType;
    budgetRange: string;
    location: string;
    description: string;
  }) => {
    const newProject: Project = {
      id: `proj_${Date.now()}`,
      clientId: 'c1', // Hardcoded client ID for prototype
      status: 'Open',
      postedAt: new Date().toISOString(),
      bids: [],
      ...projectDetails,
    };
    
    const updated = [newProject, ...projects];
    saveProjects(updated);
    return newProject;
  };

  const addBid = (projectId: string, bidDetails: { amount: number; message: string; videoQuotationUrl: string; professionalId: string; professional: any }) => {
    const newBid: Bid = {
      id: `bid_${Date.now()}`,
      projectId,
      submittedAt: new Date().toISOString(),
      status: 'Pending',
      ...bidDetails,
    };

    const updated = projects.map(p => {
      if (p.id === projectId) {
        return { ...p, bids: [...p.bids, newBid] };
      }
      return p;
    });

    saveProjects(updated);
    return newBid;
  };

  return { projects, addProject, addBid, loadProjects };
}

// Custom Hook for Wallet DB
export function useWalletDB() {
  const [wallet, setWallet] = useState(MOCK_WALLET);

  useEffect(() => {
    initializeDB();
    const data = localStorage.getItem(STORAGE_KEYS.WALLET);
    if (data) {
      setWallet(JSON.parse(data));
    }
  }, []);

  const updateWallet = (updates: Partial<typeof MOCK_WALLET>) => {
    const newWallet = { ...wallet, ...updates };
    localStorage.setItem(STORAGE_KEYS.WALLET, JSON.stringify(newWallet));
    setWallet(newWallet);
  };

  return { wallet, updateWallet };
}
