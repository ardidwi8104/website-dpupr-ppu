import { Link, X } from 'lucide-react';

const PopupInputLink = ({
  isOpen,
  value,
  error,
  onChange,
  onCancel,
  onSubmit
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden animate-scaleIn">
        <div className="bg-[#F8FAFC] border-b border-[#E2E8F0] p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link className="w-6 h-6 text-[#2D3E6E] flex-shrink-0" />
            <h2 className="text-lg font-bold text-[#111827]">Tambah Link</h2>
          </div>
          <button
            onClick={onCancel}
            className="p-1 hover:bg-[#E2E8F0] rounded-lg transition-colors"
            aria-label="Tutup"
          >
            <X className="w-5 h-5 text-[#4B5563]" />
          </button>
        </div>

        <div className="p-6 space-y-2">
          <label htmlFor="popup-link-url" className="text-lg font-semibold text-[#374151]">
            URL Link
          </label>
          <input
            id="popup-link-url"
            type="url"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="https://contoh.com"
            className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none ${
              error ? 'border-red-400 bg-red-50 focus:border-red-500' : 'border-[#CBD5E1] focus:border-[#2D3E6E]'
            }`}
          />
          {error && <p className="text-lg text-red-600">{error}</p>}
        </div>

        <div className="bg-[#F8FAFC] border-t border-[#E2E8F0] p-6 flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 bg-[#E2E8F0] hover:bg-[#CBD5E1] text-[#374151] font-semibold py-3 rounded-lg transition-colors"
          >
            Batal
          </button>
          <button
            onClick={onSubmit}
            className="flex-1 bg-[#2D3E6E] hover:bg-[#1E2B4D] text-white font-semibold py-3 rounded-lg transition-colors"
          >
            Simpan Link
          </button>
        </div>
      </div>
    </div>
  );
};

export default PopupInputLink;