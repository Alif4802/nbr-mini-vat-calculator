// src/hooks/useUrlSync.js
import { useEffect, useRef } from 'react';
import { useCalculatorStore } from '../store/calculatorStore.js';
import { getSectorById } from '../config/vatRates.config.js';

export function useUrlSync() {
  const store = useCalculatorStore();
  const setField = useCalculatorStore((s) => s.setField);
  const isInitialMount = useRef(true);

  // 1. On mount: parse incoming URL parameters
  useEffect(() => {
    if (!isInitialMount.current) return;
    isInitialMount.current = false;

    const params = new URLSearchParams(window.location.search);
    const priceParam = params.get('price');
    const sectorParam = params.get('sector');
    const priceTypeParam = params.get('priceType');
    const vatRateParam = params.get('vatRate');
    const sdEnabledParam = params.get('sd');
    const sdRateParam = params.get('sdRate');
    const vdsModeParam = params.get('vds');
    const vdsCustomParam = params.get('vdsCustom');
    const truncationParam = params.get('truncation');

    if (sectorParam && getSectorById(sectorParam)) {
      store.applySectorPreset(sectorParam);
    }

    if (priceParam !== null) {
      const parsedPrice = parseFloat(priceParam);
      if (Number.isFinite(parsedPrice) && parsedPrice >= 0) {
        setField('basePrice', parsedPrice);
      }
    }

    if (priceTypeParam === 'exclusive' || priceTypeParam === 'inclusive') {
      setField('priceType', priceTypeParam);
    }

    if (vatRateParam !== null) {
      const parsedVat = parseFloat(vatRateParam);
      if (Number.isFinite(parsedVat) && parsedVat >= 0) {
        setField('vatRate', parsedVat);
      }
    }

    if (sdEnabledParam !== null) {
      setField('sdEnabled', sdEnabledParam === 'true' || sdEnabledParam === '1');
    }

    if (sdRateParam !== null) {
      const parsedSd = parseFloat(sdRateParam);
      if (Number.isFinite(parsedSd) && parsedSd >= 0) {
        setField('sdRate', parsedSd);
      }
    }

    if (['none', 'full', 'oneThird', 'custom'].includes(vdsModeParam)) {
      setField('vdsMode', vdsModeParam);
    }

    if (vdsCustomParam !== null) {
      const parsedVdsCustom = parseFloat(vdsCustomParam);
      if (Number.isFinite(parsedVdsCustom) && parsedVdsCustom >= 0) {
        setField('vdsCustomPercent', parsedVdsCustom);
      }
    }

    if (truncationParam !== null) {
      setField('truncationEnabled', truncationParam === 'true' || truncationParam === '1');
    }
  }, [setField, store]);

  // 2. Synchronize store state changes to URL query string
  useEffect(() => {
    // Avoid running before initial load completes
    if (isInitialMount.current) return;

    const params = new URLSearchParams();

    if (store.basePrice > 0) {
      params.set('price', store.basePrice);
    }
    if (store.sectorId !== 'standard') {
      params.set('sector', store.sectorId);
    }
    if (store.priceType !== 'exclusive') {
      params.set('priceType', store.priceType);
    }
    if (store.vatRate !== 15) {
      params.set('vatRate', store.vatRate);
    }
    if (store.sdEnabled) {
      params.set('sd', 'true');
      if (store.sdRate > 0) {
        params.set('sdRate', store.sdRate);
      }
    }
    if (store.vdsMode !== 'none') {
      params.set('vds', store.vdsMode);
      if (store.vdsMode === 'custom' && store.vdsCustomPercent > 0) {
        params.set('vdsCustom', store.vdsCustomPercent);
      }
    }
    if (store.truncationEnabled) {
      params.set('truncation', 'true');
    }

    const queryString = params.toString();
    const newRelativePathQuery = window.location.pathname + (queryString ? `?${queryString}` : '');
    window.history.replaceState(null, '', newRelativePathQuery);
  }, [
    store.basePrice,
    store.sectorId,
    store.priceType,
    store.vatRate,
    store.sdEnabled,
    store.sdRate,
    store.vdsMode,
    store.vdsCustomPercent,
    store.truncationEnabled,
  ]);

  const copyShareableLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      return true;
    } catch (err) {
      console.error('Failed to copy share link: ', err);
      return false;
    }
  };

  return { copyShareableLink };
}
