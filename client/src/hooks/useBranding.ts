'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';

interface BrandingData {
  logo: { url: string; publicId: string };
  background: { url: string; publicId: string };
}

export function useBranding() {
  const [branding, setBranding] = useState<BrandingData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    api.get('/branding').then(({ data }) => {
      if (!cancelled && data.success) {
        setBranding(data.data);
      }
    }).catch(() => {}).finally(() => {
      if (!cancelled) setLoading(false);
    });
    return () => { cancelled = true; };
  }, []);

  return {
    logoUrl: branding?.logo?.url || 'https://chatgpt.com/backend-api/estuary/content?id=file_00000000ff2c72439c01df18451a1d7a&ts=495030&p=fs&cid=1&sig=8e04b324cbafaa8c27d701c0ac7d3cc02022818de40ce6fba814a09b1ab6ad83&v=0',
    backgroundUrl: branding?.background?.url || '',
    hasCustomLogo: !!branding?.logo?.url,
    hasCustomBackground: !!branding?.background?.url,
    loading,
    branding,
  };
}


