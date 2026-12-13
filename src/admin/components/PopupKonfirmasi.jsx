import { AlertCircle, X } from 'lucide-react';

const PopupKonfirmasi = ({ isOpen, title, message, onConfirm, onCancel, confirmText = 'Hapus', cancelText = 'Batal', isDangerous = true }) => {
  if (!isOpen) return null;

  const buttonColor = isDangerous ? 'bg-red-500 hover:bg-red-600' : 'bg-[#2D3E6E] hover:bg-[#1E2B4D]';

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden animate-scaleIn">
        <div className="bg-[#F8FAFC] border-b border-[#E2E8F0] p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-6 h-6 text-yellow-500 flex-shrink-0" />
            <h2 className="text-lg font-bold text-[#111827]">{title}</h2>
          </div>
          <button
            onClick={onCancel}
            className="p-1 hover:bg-[#E2E8F0] rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-[#4B5563]" />
          </button>
        </div>
        <div className="p-6">
          <p className="text-[#374151]">{message}</p>
        </div>
        <div className="bg-[#F8FAFC] border-t border-[#E2E8F0] p-6 flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 bg-[#E2E8F0] hover:bg-[#CBD5E1] text-[#374151] font-semibold py-3 rounded-lg transition-colors"
          >
            {cancelText}
          </button>
          <button
            onClick={onConfirm}
            className={`flex-1 ${buttonColor} text-white font-semibold py-3 rounded-lg transition-colors`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PopupKonfirmasi;

