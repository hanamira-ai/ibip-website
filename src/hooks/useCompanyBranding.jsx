
import { useState, useEffect, useCallback } from 'react';
import pb from '@/lib/pocketbaseClient.js';

const CACHE_KEY = 'company_branding_cache';
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes in milliseconds
const FALLBACK_LOGO = 'https://horizons-cdn.hostinger.com/5c72d06c-a132-4a41-b5fc-d354c11b6055/ibip-ok-5NZaF.png';

export const useCompanyBranding = () => {
  const [data, setData] = useState({ logo_url: FALLBACK_LOGO, company_name: 'IBIP' });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBranding = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      // 1. Check local storage cache
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsedCache = JSON.parse(cached);
        if (Date.now() - parsedCache.timestamp < CACHE_TTL) {
          setData(parsedCache.data);
          setIsLoading(false);
          return;
        }
      }

      // 2. Fetch from PocketBase
      const result = await pb.collection('company_branding').getList(1, 1, { $autoCancel: false });
      
      if (result.items && result.items.length > 0) {
        const brandingData = {
          logo_url: result.items[0].logo_url,
          company_name: result.items[0].company_name || 'IBIP'
        };
        
        setData(brandingData);
        // Cache the successful result
        localStorage.setItem(CACHE_KEY, JSON.stringify({ data: brandingData, timestamp: Date.now() }));
      } else {
        throw new Error('No company branding record found');
      }
    } catch (err) {
      console.error('Failed to fetch company branding:', err);
      setError(err.message || 'Failed to load branding');
      // Set fallback on error
      setData({ logo_url: FALLBACK_LOGO, company_name: 'IBIP' });
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBranding();
  }, [fetchBranding]);

  return { ...data, isLoading, error, retry: fetchBranding };
};
