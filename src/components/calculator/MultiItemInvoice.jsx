// src/components/calculator/MultiItemInvoice.jsx
import { useState, useMemo } from 'react';
import Card from '../ui/Card.jsx';
import Input from '../ui/Input.jsx';
import Select from '../ui/Select.jsx';
import { SECTOR_RATES, getSectorById } from '../../config/vatRates.config.js';
import { calculateMultiItemInvoice } from '../../lib/vatEngine.js';
import { formatBDT } from '../../lib/formatCurrency.js';
import { generateMultiItemSummary } from '../../lib/clipboard.js';
import { VDS_MODES } from '../../config/vds.config.js';
import { Plus, Trash2, Copy, Check, ShoppingBag } from 'lucide-react';

export default function MultiItemInvoice() {
  const [items, setItems] = useState([
    {
      id: 1,
      name: 'Software License',
      unitPrice: 1000,
      quantity: 2,
      sectorId: 'it_ites',
      vatRate: 15,
      truncationEnabled: true,
      truncationPercent: 33,
      priceType: 'exclusive',
    },
    {
      id: 2,
      name: 'Kacchi Catering',
      unitPrice: 350,
      quantity: 5,
      sectorId: 'restaurant',
      vatRate: 7.5,
      truncationEnabled: false,
      truncationPercent: 100,
      priceType: 'exclusive',
    },
  ]);

  const [vdsMode, setVdsMode] = useState('none');
  const [vdsCustomPercent, setVdsCustomPercent] = useState(0);
  const [copied, setCopied] = useState(false);

  const sectorOptions = SECTOR_RATES.map((s) => ({
    value: s.id,
    label: `${s.label} (${s.rate ?? 'Custom'}%)`,
  }));

  const invoiceResult = useMemo(() => {
    return calculateMultiItemInvoice(items, vdsMode, vdsCustomPercent);
  }, [items, vdsMode, vdsCustomPercent]);

  function addItem() {
    const defaultSector = getSectorById('standard');
    const newItem = {
      id: Date.now(),
      name: '',
      unitPrice: 0,
      quantity: 1,
      sectorId: 'standard',
      vatRate: defaultSector.rate,
      truncationEnabled: defaultSector.truncated,
      truncationPercent: defaultSector.truncationPercent ?? 100,
      priceType: 'exclusive',
    };
    setItems((prev) => [...prev, newItem]);
  }

  function removeItem(id) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  function updateItem(id, field, value) {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;

        if (field === 'sectorId') {
          const sector = getSectorById(value);
          return {
            ...item,
            sectorId: sector.id,
            vatRate: sector.rate ?? 0,
            truncationEnabled: sector.truncated,
            truncationPercent: sector.truncationPercent ?? 100,
          };
        }

        return { ...item, [field]: value };
      })
    );
  }

  const handleCopyInvoice = async () => {
    const summary = generateMultiItemSummary(invoiceResult);
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy multi-item summary: ', err);
    }
  };

  return (
    <div className="grid md:grid-cols-12 gap-6 items-start">
      {/* Items Input Column */}
      <div className="md:col-span-7 space-y-4">
        <Card className="space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-dashed border-ledger-slate/30">
            <h2 className="font-display text-sm font-semibold text-ledger-slate uppercase tracking-wide flex items-center gap-1.5">
              <ShoppingBag className="w-4 h-4 text-ledger-green" />
              Invoice Line Items
            </h2>
            <button
              type="button"
              onClick={addItem}
              className="flex items-center gap-1 text-xs font-semibold bg-ledger-green text-white px-2.5 py-1 rounded-sm hover:bg-ledger-greenDark transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Item
            </button>
          </div>

          {items.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-sm">
              No line items added yet. Click &quot;Add Item&quot; to build a multi-product invoice.
            </div>
          ) : (
            <div className="space-y-4 divide-y divide-slate-100">
              {items.map((item, idx) => (
                <div key={item.id} className={`${idx > 0 ? 'pt-4' : ''} space-y-3`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold font-mono text-ledger-slate bg-slate-100 px-2 py-0.5 rounded">
                      #{idx + 1}
                    </span>
                    <input
                      type="text"
                      placeholder="Product / Service Name"
                      value={item.name}
                      onChange={(e) => updateItem(item.id, 'name', e.target.value)}
                      className="flex-1 font-medium text-sm border-b border-slate-200 focus:border-ledger-green focus:outline-none py-0.5"
                    />
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="text-slate-400 hover:text-stamp transition-colors p-1"
                      title="Remove Item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[11px] font-medium text-slate-500 mb-0.5">Unit Price (BDT)</label>
                      <input
                        type="number"
                        min="0"
                        placeholder="0.00"
                        value={item.unitPrice || ''}
                        onChange={(e) => updateItem(item.id, 'unitPrice', parseFloat(e.target.value) || 0)}
                        className="w-full px-2 py-1 text-sm border border-slate-300 rounded focus:outline-none focus:ring-1 focus:ring-ledger-green font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-500 mb-0.5">Qty</label>
                      <input
                        type="number"
                        min="1"
                        value={item.quantity || 1}
                        onChange={(e) => updateItem(item.id, 'quantity', parseInt(e.target.value, 10) || 1)}
                        className="w-full px-2 py-1 text-sm border border-slate-300 rounded focus:outline-none focus:ring-1 focus:ring-ledger-green font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-500 mb-0.5">Price Type</label>
                      <select
                        value={item.priceType}
                        onChange={(e) => updateItem(item.id, 'priceType', e.target.value)}
                        className="w-full px-2 py-1 text-xs border border-slate-300 rounded focus:outline-none focus:ring-1 focus:ring-ledger-green"
                      >
                        <option value="exclusive">Exclusive</option>
                        <option value="inclusive">Inclusive</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <Select
                      id={`sector-${item.id}`}
                      label="NBR Sector Category"
                      value={item.sectorId}
                      onChange={(e) => updateItem(item.id, 'sectorId', e.target.value)}
                      options={sectorOptions}
                    />
                  </div>

                  {item.sectorId === 'custom' && (
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      <div>
                        <label className="block text-[11px] font-medium text-slate-500 mb-0.5">
                          Custom Category / Description
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Handcrafted Pottery"
                          value={item.customSectorLabel ?? 'Custom Category'}
                          onChange={(e) => updateItem(item.id, 'customSectorLabel', e.target.value)}
                          className="w-full px-2 py-1 text-xs border border-slate-300 rounded focus:outline-none focus:ring-1 focus:ring-ledger-green"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-slate-500 mb-0.5">
                          Custom VAT Rate (%)
                        </label>
                        <input
                          type="number"
                          step="0.1"
                          min="0"
                          placeholder="0.0"
                          value={item.vatRate ?? 0}
                          onChange={(e) => updateItem(item.id, 'vatRate', parseFloat(e.target.value) || 0)}
                          className="w-full px-2 py-1 text-xs border border-slate-300 rounded focus:outline-none focus:ring-1 focus:ring-ledger-green font-mono"
                        />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* VDS Withholding Selection */}
          <div className="border-t border-slate-100 pt-4">
            <span className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
              Global VDS Withholding Mode
            </span>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {VDS_MODES.map((mode) => (
                <label key={mode.id} className="flex items-center gap-1.5 cursor-pointer text-slate-600">
                  <input
                    type="radio"
                    name="multiVdsMode"
                    value={mode.id}
                    checked={vdsMode === mode.id}
                    onChange={() => setVdsMode(mode.id)}
                    className="border-slate-300 focus:ring-ledger-green text-ledger-green"
                  />
                  {mode.label.split(' ')[0]} mode
                </label>
              ))}
            </div>
            {vdsMode === 'custom' && (
              <div className="mt-2 max-w-xs">
                <Input
                  id="multiVdsCustom"
                  label="Custom VDS %"
                  type="number"
                  min="0"
                  max="100"
                  value={vdsCustomPercent}
                  onChange={(e) => setVdsCustomPercent(parseFloat(e.target.value) || 0)}
                />
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Aggregated Results Column */}
      <div className="md:col-span-5 space-y-4 md:sticky md:top-6">
        <div className="bg-ledger-green text-white rounded-sm p-5 shadow-sm relative overflow-hidden">
          <span className="text-xs font-semibold uppercase tracking-wider text-ledger-paper/85 block mb-1">
            Total Net Receivable
          </span>
          <div className="text-3xl font-bold font-mono tracking-tight">
            {formatBDT(invoiceResult.netReceivable)}
          </div>
          <div className="text-xs text-white/70 mt-1">
            Across {items.length} line item{items.length === 1 ? '' : 's'}
          </div>
        </div>

        <div className="bg-white border border-ledger-slate/25 rounded-sm p-5 space-y-3">
          <h3 className="font-display text-sm font-semibold text-ledger-slate uppercase tracking-wide">
            Invoice Summary
          </h3>
          <div className="border-t border-dashed border-ledger-slate/40" />

          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-ink/70">
              <span>Subtotal (Base)</span>
              <span className="font-mono">{formatBDT(invoiceResult.subtotal)}</span>
            </div>
            {invoiceResult.totalSd > 0 && (
              <div className="flex justify-between text-ink/70">
                <span>Total SD</span>
                <span className="font-mono">{formatBDT(invoiceResult.totalSd)}</span>
              </div>
            )}
            <div className="flex justify-between text-ink/70">
              <span>Total VAT</span>
              <span className="font-mono">{formatBDT(invoiceResult.totalVat)}</span>
            </div>
            <div className="flex justify-between font-semibold text-ink pt-1 border-t border-slate-100">
              <span>Total Payable</span>
              <span className="font-mono">{formatBDT(invoiceResult.totalPayable)}</span>
            </div>
            {invoiceResult.totalVds > 0 && (
              <div className="flex justify-between text-stamp font-medium">
                <span>VDS Withheld</span>
                <span className="font-mono">-{formatBDT(invoiceResult.totalVds)}</span>
              </div>
            )}
          </div>

          <div className="pt-3">
            <button
              type="button"
              onClick={handleCopyInvoice}
              className={`w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-sm border text-sm font-medium transition-all ${
                copied
                  ? 'bg-ledger-green/10 border-ledger-green text-ledger-green'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  Copied Messenger Invoice!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy Messenger/WhatsApp Invoice
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
