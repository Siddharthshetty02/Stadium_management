import { describe, it, expect, vi } from 'vitest';
import { generateFanResponse, generateStaffInsights } from './gemini';

// Mock the global fetch
global.fetch = vi.fn();

describe('Gemini API Services', () => {
  it('generateFanResponse falls back to mock data if API key is missing or call fails', async () => {
    // Force a failure
    global.fetch.mockRejectedValueOnce(new Error('API failed'));
    
    const response = await generateFanResponse('Where is the bathroom?');
    expect(response).toContain('restrooms are located straight down the hall');
  });

  it('generateStaffInsights falls back to mock data if API call fails', async () => {
    global.fetch.mockRejectedValueOnce(new Error('API failed'));
    
    const response = await generateStaffInsights({ crowdDensity: { northGate: 'High' }});
    expect(response).toContain('Insight 1:');
    expect(response).toContain('Gate North');
  });
});
