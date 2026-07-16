import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App Component', () => {
  it('renders the navigation and defaults to Fan mode', () => {
    render(<App />);
    expect(screen.getByText('Fan Mode')).toBeInTheDocument();
    expect(screen.getByText('Staff Mode')).toBeInTheDocument();
    
    // Fan Assistant renders "Stadium Genie"
    expect(screen.getByText('Stadium Genie')).toBeInTheDocument();
  });
});
