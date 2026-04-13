import React, { useLayoutEffect, useState } from "react";
import "../ModalPrizeQuantity.css";
import { clienteConfig } from "../config/cliente";

const { copy } = clienteConfig;

type PrizeItem = {
  option: string;
  configLabel?: string;
  quantity?: number;
  image: { uri: string; sizeMultiplier: number; offsetY: number };
};

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (updatedData: PrizeItem[]) => void;
  data: PrizeItem[];
};

const ModalPrizeQuantity = ({ isOpen, onClose, onSubmit, data }: Props) => {
  const [updatedData, setUpdatedData] = useState<PrizeItem[]>(data);
  /** Texto del input (permite vacío al borrar; evita el “0” a la izquierda al reescribir). */
  const [qtyDrafts, setQtyDrafts] = useState<Record<string, string>>({});

  useLayoutEffect(() => {
    if (!isOpen) return;
    setUpdatedData(data);
    const next: Record<string, string> = {};
    for (const item of data) {
      next[item.option] = String(item.quantity ?? 0);
    }
    setQtyDrafts(next);
  }, [isOpen, data]);

  const handleQuantityChange = (option: string, raw: string) => {
    if (option === copy.noPrizeLabel) return;
    const digitsOnly = raw.replace(/\D/g, "");
    setQtyDrafts((prev) => ({ ...prev, [option]: digitsOnly }));
    const qty =
      digitsOnly === "" ? 0 : Math.max(0, parseInt(digitsOnly, 10) || 0);
    setUpdatedData((prev) =>
      prev.map((item) =>
        item.option === option ? { ...item, quantity: qty } : item
      )
    );
  };

  const handleQuantityBlur = (option: string) => {
    if (option === copy.noPrizeLabel) return;
    setQtyDrafts((prev) => {
      const cur = prev[option] ?? "";
      const normalized =
        cur === "" ? "0" : String(Math.max(0, parseInt(cur, 10) || 0));
      return { ...prev, [option]: normalized };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = updatedData.map((item) => {
      if (item.option === copy.noPrizeLabel) return item;
      const d = qtyDrafts[item.option];
      const q =
        d === undefined || d === ""
          ? 0
          : Math.max(0, parseInt(d.replace(/\D/g, ""), 10) || 0);
      return { ...item, quantity: q };
    });
    onSubmit(normalized);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>{copy.configModalTitle ?? "Set Prize Quantity"}</h2>

        <form onSubmit={handleSubmit}>
          {updatedData.map((item) => (
            <label key={item.option} className="modal-label">
              {item.configLabel ?? item.option}:
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                autoComplete="off"
                value={qtyDrafts[item.option] ?? String(item.quantity ?? 0)}
                onChange={(e) =>
                  handleQuantityChange(item.option, e.target.value)
                }
                onBlur={() => handleQuantityBlur(item.option)}
                disabled={item.option === copy.noPrizeLabel}
              />
            </label>
          ))}

          <div className="modal-buttons">
            <button type="button" onClick={onClose} className="cancel-button">
              {copy.configModalCancel ?? "Cancel"}
            </button>
            <button type="submit" className="submit-button">
              {copy.configModalSubmit ?? "Submit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModalPrizeQuantity;
