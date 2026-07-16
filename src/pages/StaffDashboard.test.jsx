import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import StaffDashboard from './StaffDashboard';
import * as geminiService from '../services/gemini';

vi.mock('../services/gemini', () => ({
  generateStaffInsights: vi.fn(),
}));

describe('StaffDashboard Component', () => {
  it('renders KPIs successfully', () => {
    geminiService.generateStaffInsights.mockResolvedValue('Insight 1: Test insight');
    render(<StaffDashboard />);
    
    expect(screen.getByText('Ops Center')).toBeInTheDocument();
    expect(screen.getByText('68,402')).toBeInTheDocument();
    expect(screen.getByText('85%')).toBeInTheDocument();
  });

  it('fetches and displays insights on mount', async () => {
    geminiService.generateStaffInsights.mockResolvedValue('Insight 1: High traffic detected at North Gate.');
    render(<StaffDashboard />);

    await waitFor(() => {
      expect(screen.getByText('High traffic detected at North Gate.')).toBeInTheDocument();
    });
  });
});
