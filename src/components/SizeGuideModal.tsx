import React from 'react';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SIZE_ROWS = [
  { size: 'XS', eu: '34', bust: '80–84', waist: '62–66', hips: '86–90' },
  { size: 'S', eu: '36', bust: '84–88', waist: '66–70', hips: '90–94' },
  { size: 'M', eu: '38', bust: '88–92', waist: '70–74', hips: '94–98' },
  { size: 'L', eu: '40', bust: '92–97', waist: '74–79', hips: '98–103' },
  { size: 'XL', eu: '42', bust: '97–102', waist: '79–84', hips: '103–108' },
];

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="מדריך מידות"
    >
      <div
        className="fixed inset-0 bg-charcoal-brown/40 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-lg rounded-xl bg-surface border border-outline-variant shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-outline-variant flex items-center justify-between bg-surface-container-low">
          <h2 className="font-headline text-headline-md text-on-surface">מדריך מידות (בס״מ)</h2>
          <button
            type="button"
            aria-label="סגירה"
            onClick={onClose}
            className="w-9 h-9 rounded-full hover:bg-surface-container flex items-center justify-center text-on-surface cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg">close</span>
          </button>
        </div>

        <div className="p-6 flex flex-col gap-4">
          <p className="font-body text-body-md text-on-surface-variant">
            המידות בטבלה הן מידות גוף מומלצות. אם את מתלבטת בין שתי מידות, בדגמי הסאטן מומלץ לבחור במידה הגדולה יותר לנוחות מרבית.
          </p>

          <div className="overflow-x-auto rounded-lg border border-outline-variant">
            <table className="w-full text-right border-collapse font-body text-body-md">
              <thead className="bg-primary-container text-on-primary-container font-label">
                <tr>
                  <th className="py-2.5 px-3">מידה</th>
                  <th className="py-2.5 px-3">מקביל (EU)</th>
                  <th className="py-2.5 px-3">חזה</th>
                  <th className="py-2.5 px-3">מותן</th>
                  <th className="py-2.5 px-3">ירכיים</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant bg-surface-container-low tabular-nums">
                {SIZE_ROWS.map((row) => (
                  <tr key={row.size}>
                    <td className="py-2.5 px-3 font-label text-on-surface">{row.size}</td>
                    <td className="py-2.5 px-3 text-on-surface-variant">{row.eu}</td>
                    <td className="py-2.5 px-3 text-on-surface-variant">{row.bust}</td>
                    <td className="py-2.5 px-3 text-on-surface-variant">{row.waist}</td>
                    <td className="py-2.5 px-3 text-on-surface-variant">{row.hips}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
