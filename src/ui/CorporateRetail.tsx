import React from 'react';
import { atom, useRecoilState } from 'recoil';

export const SelectedCheckbox = atom<"corporate" | "retail" | null>({
  key: "selected_Checkbox_p",
  default: null,
});

const CorporateRetail: React.FC = () => {
  const [selected, setSelected] = useRecoilState(SelectedCheckbox);

  // Tek seçimli (checkbox görünümlü) mantık
  const handleCheck = (type: "corporate" | "retail") => {
    setSelected(prev => (prev === type ? null : type));
  };

  return (
    <div className="CorporateRetail-ui" role="group" aria-label="Customer Type">
      <div className="item-check">
        <input
          type="checkbox"
          id="corporate"
          name="customer_type_corporate"
          checked={selected === "corporate"}
          onChange={() => handleCheck("corporate")}
          required
        />
        <label htmlFor="corporate">Corporate</label>
      </div>

      <div className="item-check">
        <input
          type="checkbox"
          id="retail"
          name="customer_type_retail"
          checked={selected === "retail"}
          onChange={() => handleCheck("retail")}
          required
        />
        <label htmlFor="retail">Retail</label>
      </div>

      <style>{`
        .CorporateRetail-ui {
          display: flex;
          gap: 16px;
          margin: 12px 0 20px;
        }
        .CorporateRetail-ui .item-check {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
        }
        .CorporateRetail-ui input[type="checkbox"] {
          width: 18px;
          height: 18px;
        }
      `}</style>
    </div>
  );
};

export default CorporateRetail;
