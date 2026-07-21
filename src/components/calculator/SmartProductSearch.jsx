// src/components/calculator/SmartProductSearch.jsx
import { useState, useRef, useEffect } from 'react';
import { useCalculatorStore } from '../../store/calculatorStore.js';
import { searchProducts } from '../../config/products.config.js';
import { getSectorById } from '../../config/vatRates.config.js';
import { Search, Sparkles, Check, X } from 'lucide-react';

export default function SmartProductSearch() {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const applySectorPreset = useCalculatorStore((s) => s.applySectorPreset);
  const basePrice = useCalculatorStore((s) => s.basePrice);
  const setField = useCalculatorStore((s) => s.setField);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function handleInputChange(e) {
    const value = e.target.value;
    setQuery(value);
    setSelectedProduct(null);

    const matches = searchProducts(value);
    setSuggestions(matches);
    setIsOpen(matches.length > 0);

    // Auto-select on exact keyword match if high confidence
    if (matches.length === 1 && matches[0].matchedKeyword.toLowerCase() === value.trim().toLowerCase()) {
      selectProduct(matches[0]);
    }
  }

  function selectProduct(item) {
    applySectorPreset(item.sectorId);
    setSelectedProduct(item);
    setQuery(item.name);
    setIsOpen(false);

    // Auto-fill price if base price is currently 0
    if (basePrice === 0 && item.samplePrice) {
      setField('basePrice', item.samplePrice);
    }
  }

  function clearSearch() {
    setQuery('');
    setSuggestions([]);
    setSelectedProduct(null);
    setIsOpen(false);
  }

  return (
    <div ref={dropdownRef} className="relative">
      <label htmlFor="smartSearch" className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-1.5">
        <Sparkles className="w-3.5 h-3.5 text-ledger-green" />
        Smart Product / Service Search
      </label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
          <Search className="w-4 h-4" />
        </span>
        <input
          id="smartSearch"
          type="text"
          placeholder='Try "Kacchi", "Software", "Shirt", "Courier"...'
          value={query}
          onChange={handleInputChange}
          onFocus={() => setIsOpen(suggestions.length > 0)}
          className="w-full pl-9 pr-8 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ledger-green focus:border-transparent bg-slate-50/50 focus:bg-white transition-all"
        />
        {query && (
          <button
            type="button"
            onClick={clearSearch}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
            aria-label="Clear search"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Selected Feedback Tag */}
      {selectedProduct && (
        <div className="mt-1.5 text-xs flex items-center gap-1 text-ledger-green font-medium">
          <Check className="w-3.5 h-3.5" />
          <span>
            Auto-selected: <strong className="font-semibold">{getSectorById(selectedProduct.sectorId).label}</strong> ({getSectorById(selectedProduct.sectorId).rate}%)
          </span>
        </div>
      )}

      {/* Dropdown Suggestions */}
      {isOpen && suggestions.length > 0 && (
        <div className="absolute z-30 left-0 right-0 mt-1 bg-white border border-slate-200 rounded-md shadow-lg max-h-60 overflow-y-auto">
          <div className="px-3 py-1.5 text-[11px] font-semibold text-slate-400 uppercase tracking-wider bg-slate-50 border-b border-slate-100">
            Suggested NBR Categories
          </div>
          {suggestions.map((item, idx) => {
            const sector = getSectorById(item.sectorId);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => selectProduct(item)}
                className="w-full text-left px-3 py-2 text-sm hover:bg-ledger-green/5 border-b border-slate-100 last:border-none flex items-center justify-between transition-colors"
              >
                <div>
                  <span className="font-medium text-slate-800 block">{item.name}</span>
                  <span className="text-xs text-slate-500">
                    Keyword match: <code className="bg-slate-100 px-1 py-0.5 rounded text-ledger-green font-mono">{item.matchedKeyword}</code>
                  </span>
                </div>
                <div className="text-right ml-2 shrink-0">
                  <span className="inline-block text-xs font-semibold bg-ledger-green/10 text-ledger-green px-2 py-0.5 rounded">
                    {sector.rate}% VAT
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
