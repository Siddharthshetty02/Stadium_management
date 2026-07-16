import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import FanAssistant from './FanAssistant';
import * as geminiService from '../services/gemini';

vi.mock('../services/gemini', () => ({
  generateFanResponse: vi.fn(),
}));

describe('FanAssistant Component', () => {
  it('renders the initial welcome message', () => {
    render(<FanAssistant />);
    expect(screen.getByText(/Welcome to the FIFA 2026 Stadium Genie!/i)).toBeInTheDocument();
  });

  it('allows user to type and send a message', async () => {
    geminiService.generateFanResponse.mockResolvedValue('Here is the bathroom.');
    render(<FanAssistant />);
    
    const input = screen.getByPlaceholderText(/Ask anything about the match/i);
    const sendButton = screen.getByRole('button', { name: /Send message/i });

    fireEvent.change(input, { target: { value: 'Where is the bathroom?' } });
    fireEvent.click(sendButton);

    expect(screen.getByText('Where is the bathroom?')).toBeInTheDocument();
    
    await waitFor(() => {
      expect(screen.getByText('Here is the bathroom.')).toBeInTheDocument();
    });
  });

  it('renders quick action buttons and processes clicks', async () => {
    geminiService.generateFanResponse.mockResolvedValue('Food is near section 112.');
    render(<FanAssistant />);
    
    const foodAction = screen.getByRole('button', { name: /Ask: What food is nearby\?/i });
    fireEvent.click(foodAction);

    expect(screen.getByText('What food is nearby?')).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText('Food is near section 112.')).toBeInTheDocument();
    });
  });
});
