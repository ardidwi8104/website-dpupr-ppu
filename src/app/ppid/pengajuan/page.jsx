export default function Page() {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Redirect to external formulir permohonan page
    window.location.href = 'https://ppidppu.penajamkab.go.id/layanan/formulir_permohonan';
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-semibold text-[#2D3E6E] mb-4">
            Permohonan Informasi Publik
          </h2>
          <p className="text-lg leading-relaxed text-[#4B5563] mb-8">
            Setiap warga negara berhak memperoleh informasi publik sesuai ketentuan peraturan perundang-undangan.
          </p>
          <div className="border border-slate-200 bg-white rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#2D3E6E] mb-4">Unggah Dokumen Pendukung</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#4B5563] mb-2">
                  Pilih Dokumen
                </label>
                <input
                  type="file"
                  accept="image/*,.pdf"
                  className="w-full border border-slate-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2D3E6E] focus:border-transparent"
                />
                <p className="text-xs text-[#6B7280] mt-1">
                  Format: Image, PDF | Maksimal: 10MB
                </p>
              </div>
              <button type="submit" className="w-full bg-[#2D3E6E] text-white py-2 rounded-lg hover:bg-[#1E2B4D] transition-colors">
                Ajukan Permohonan
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
