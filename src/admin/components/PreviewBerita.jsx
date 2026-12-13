import { Calendar, MapPin } from 'lucide-react';

const stripHtmlTags = (html = '') => {
  const tmp = document.createElement('DIV');
  tmp.innerHTML = html;
  return (tmp.textContent || tmp.innerText || '').replace(/\s+/g, ' ').trim();
};

const PreviewBerita = ({ isOpen, news, onClose }) => {
  if (!isOpen || !news) return null;

  // Ambil semua blok teks dari contentBlocks, atau fallback ke field content
  const getTextBlocks = () => {
    if (news.contentBlocks && Array.isArray(news.contentBlocks)) {
      const textBlocks = news.contentBlocks.filter(
        (block) => block.type === 'text' && block.content && block.content.trim() !== ''
      );
      if (textBlocks.length > 0) {
        return textBlocks;
      }
    }
    // Fallback: pecah field content menjadi paragraf
    const content = news.content || '';
    const paragraphs = content.split('\n\n').filter((p) => p.trim() !== '');
    return paragraphs.map((p) => ({ type: 'text', content: p }));
  };

  const textBlocks = getTextBlocks();

  // Ambil semua blok gambar (deduplikasi agar tidak dobel antara contentBlocks dan news.images)
  const rawImageBlocks = (news.contentBlocks && Array.isArray(news.contentBlocks)
    ? news.contentBlocks
        .filter((block) => block.type === 'image' && block.content && block.content.trim() !== '')
        .map((block) => block.content)
    : []
  ).concat(
    news.images && Array.isArray(news.images)
      ? news.images.filter((img) => typeof img === 'string' && img.trim() !== '')
      : []
  );
  const imageBlocks = Array.from(new Set(rawImageBlocks));

  // Cek apakah teks pertama dimulai dengan pola lokasi (contoh: "PENAJAM. isi...")
  const hasLocationPrefix = (text) => /^[A-Z\s]+\.\s/.test(stripHtmlTags(text));

  const extractLocation = (text) => {
    const match = stripHtmlTags(text).match(/^([A-Z\s]+)\.\s/);
    return match ? match[1] : null;
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-[#E2E8F0] p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-[#2D3E6E]">Preview Berita</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-[#F1F5F9] rounded-lg transition-colors"
              aria-label="Tutup"
            >
              <span className="w-5 h-5 text-[#4B5563]">×</span>
            </button>
          </div>
        </div>
        <div className="p-6">
          {news.image && (
            <div className="mb-6">
              <img
                src={news.image}
                alt={news.title}
                className="w-full h-80 object-cover rounded-xl"
              />
            </div>
          )}
          <div className="flex items-center gap-2 text-[#4B5563] mb-4">
            <Calendar className="w-4 h-4" />
            <span className="text-lg">{news.date}</span>
            {news.location && (
              <>
                <span className="mx-1">·</span>
                <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                <span className="text-lg">{news.location}</span>
              </>
            )}
          </div>
          <h1 className="text-3xl font-bold text-[#111827] mb-4">
            {news.title}
          </h1>
          <div className="rich-text-editor max-w-none text-[#374151] leading-relaxed space-y-6">
            {news.contentBlocks && news.contentBlocks.length > 0 ? (
              <div className="space-y-6">
                {news.contentBlocks.map((block, index) => (
                  <div key={block.id || index}>
                    {block.type === 'text' ? (
                      <div dangerouslySetInnerHTML={{ __html: block.content }} />
                    ) : (
                      block.content &&
                      block.content.trim() !== '' && (
                        <figure className="my-6">
                          <div className="bg-[#F8FAFC] rounded-xl overflow-hidden">
                            <img
                              src={block.content}
                              alt={block.caption || `${news.title} - gambar ${index + 1}`}
                              className="w-full h-auto object-contain max-h-[600px]"
                            />
                          </div>
                          {block.caption && (
                            <figcaption className="meta mt-2 text-center">
                              {block.caption}
                            </figcaption>
                          )}
                        </figure>
                      )
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <>
                {textBlocks.length > 0 ? (
                  textBlocks.map((block, index) => {
                    const html = block.content;
                    const isFirst = index === 0;
                    const location = isFirst ? extractLocation(html) : null;

                    return (
                      <div key={index} className="mb-4">
                        {location && hasLocationPrefix(html) ? (
                          <>
                            <strong className="font-bold">{location}.</strong>{' '}
                            <span dangerouslySetInnerHTML={{ __html: html }} />
                          </>
                        ) : (
                          <span dangerouslySetInnerHTML={{ __html: html }} />
                        )}
                      </div>
                    );
                  })
                ) : (
                  <p className="text-[#6B7280] italic">Tidak ada konten teks.</p>
                )}
                {imageBlocks.length > 0 && (
                  <div className="mt-6 space-y-4 border-t border-[#E2E8F0] pt-6">
                    {imageBlocks.map((image, index) => (
                      <div key={index} className="bg-[#F8FAFC] rounded-xl overflow-hidden">
                        <img
                          src={image}
                          alt={`${news.title} - gambar ${index + 1}`}
                          className="w-full h-auto object-contain max-h-[600px]"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
        <div className="sticky bottom-0 bg-[#F8FAFC] border-t border-[#E2E8F0] p-6">
          <button
            onClick={onClose}
            className="w-full bg-[#2D3E6E] hover:bg-[#1E2B4D] text-white font-semibold py-3 rounded-xl transition-colors"
          >
            Tutup Preview
          </button>
        </div>
      </div>
    </div>
  );
};

export default PreviewBerita;
