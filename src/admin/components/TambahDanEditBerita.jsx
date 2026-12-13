import { useState, useRef, useEffect } from 'react';
import { X, Calendar, Upload, MapPin, Type, Image as ImageIcon, AlertCircle, Bold, Italic, Underline, Heading2, Heading3, List, ListOrdered, AlignLeft, AlignCenter, AlignRight, AlignJustify, Link as LinkIcon, Eraser, Palette, ChevronUp, ChevronDown, Trash2, FileText } from 'lucide-react';
import PopupInputLink from './PopupInputLink';

const TambahDanEditBerita = ({
  isOpen,
  editingId,
  newNews,
  setNewNews,
  onSubmit,
  onCancel,
  onThumbnailUpload,
  onDateChange,
  onAddContentBlock,
  onUpdateContentBlock,
  onRemoveContentBlock,
  onContentImageUpload,
  kecamatanOptions = []
}) => {
  const [errors, setErrors] = useState({});
  const editorRefs = useRef({});
  const [activeFormats, setActiveFormats] = useState({});
  const [showColorPicker, setShowColorPicker] = useState({});
  const savedSelectionRange = useRef(null);
  const [showLinkPopup, setShowLinkPopup] = useState(false);
  const [linkTargetIndex, setLinkTargetIndex] = useState(null);
  const [linkValue, setLinkValue] = useState('');
  const [linkError, setLinkError] = useState('');

  // Move block up
  const moveBlockUp = (index) => {
    if (index === 0) return; // Can't move first block up
    const blocks = [...newNews.contentBlocks];
    [blocks[index - 1], blocks[index]] = [blocks[index], blocks[index - 1]];
    setNewNews({ ...newNews, contentBlocks: blocks });
  };

  // Move block down
  const moveBlockDown = (index) => {
    if (index === newNews.contentBlocks.length - 1) return; // Can't move last block down
    const blocks = [...newNews.contentBlocks];
    [blocks[index], blocks[index + 1]] = [blocks[index + 1], blocks[index]];
    setNewNews({ ...newNews, contentBlocks: blocks });
  };

  // Sync editor DOM when the article/blocks change underneath (e.g. switching
  // from create to edit another article). While typing, block.content is kept
  // equal to the DOM via onInput, so this never resets the caret mid-typing.
  useEffect(() => {
    (newNews.contentBlocks || []).forEach((block, index) => {
      const editor = editorRefs.current[index];
      if (block.type === 'text' && editor) {
        const expected = block.content || '<p><br></p>';
        if (editor.innerHTML !== expected && editor.innerHTML !== (block.content || '')) {
          editor.innerHTML = expected;
        }
      }
    });
  }, [newNews.contentBlocks, editingId, isOpen]);

  const applyFormat = (index, command, value = null) => {
    const editor = editorRefs.current[index];
    if (!editor) return;

    editor.focus();
    document.execCommand(command, false, value);
    onUpdateContentBlock(index, editor.innerHTML);

    // Update active formats
    updateActiveFormats(index);
  };

  const updateActiveFormats = (index) => {
    const formats = {
      bold: document.queryCommandState('bold'),
      italic: document.queryCommandState('italic'),
      underline: document.queryCommandState('underline')
    };
    setActiveFormats(prev => ({ ...prev, [index]: formats }));
  };

  const insertHeading = (index, level) => {
    const editor = editorRefs.current[index];
    if (!editor) return;

    editor.focus();
    document.execCommand('formatBlock', false, level);
    onUpdateContentBlock(index, editor.innerHTML);
  };

  const insertList = (index, listType) => {
    const editor = editorRefs.current[index];
    if (!editor) return;

    editor.focus();
    
    if (listType === 'ol-alpha') {
      // Ordered list dengan huruf kecil (a, b, c)
      document.execCommand('insertHTML', false, '<ol style="list-style-type: lower-alpha;"><li>Item a</li><li>Item b</li><li>Item c</li></ol>');
    } else if (listType === 'ol-alpha-upper') {
      // Ordered list dengan huruf besar (A, B, C)
      document.execCommand('insertHTML', false, '<ol style="list-style-type: upper-alpha;"><li>Item A</li><li>Item B</li><li>Item C</li></ol>');
    } else if (listType === 'ul') {
      document.execCommand('insertUnorderedList', false, null);
    } else if (listType === 'ol') {
      document.execCommand('insertOrderedList', false, null);
    }
    
    onUpdateContentBlock(index, editor.innerHTML);
    updateActiveFormats(index);
  };

  const insertLink = (index) => {
    const selection = window.getSelection();
    if (selection && selection.rangeCount > 0) {
      savedSelectionRange.current = selection.getRangeAt(0).cloneRange();
    }

    setLinkTargetIndex(index);
    setLinkValue('');
    setLinkError('');
    setShowLinkPopup(true);
  };

  const handleSubmitLink = () => {
    if (linkTargetIndex === null) return;

    let normalizedUrl = linkValue.trim();
    if (!normalizedUrl) {
      setLinkError('URL link wajib diisi');
      return;
    }

    if (!/^https?:\/\//i.test(normalizedUrl)) {
      normalizedUrl = `https://${normalizedUrl}`;
    }

    const editor = editorRefs.current[linkTargetIndex];
    if (!editor) return;

    editor.focus();
    if (savedSelectionRange.current) {
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(savedSelectionRange.current);
    }

    document.execCommand('createLink', false, normalizedUrl);
    onUpdateContentBlock(linkTargetIndex, editor.innerHTML);
    setShowLinkPopup(false);
    setLinkTargetIndex(null);
    setLinkValue('');
    setLinkError('');
  };

  const clearFormatting = (index) => {
    const editor = editorRefs.current[index];
    if (!editor) return;

    editor.focus();
    document.execCommand('removeFormat', false, null);
    document.execCommand('formatBlock', false, 'p');
    
    onUpdateContentBlock(index, editor.innerHTML);
    updateActiveFormats(index);
  };

  const handleEditorPaste = (index, e) => {
    e.preventDefault();
    
    // Get plain text from clipboard
    const text = e.clipboardData.getData('text/plain');
    
    // Insert as plain text
    document.execCommand('insertText', false, text);
    
    // Apply Poppins font
    const editor = editorRefs.current[index];
    if (editor) {
      document.execCommand('fontName', false, 'Poppins');
    }
    
    const content = editorRefs.current[index].innerHTML;
    onUpdateContentBlock(index, content);
  };

  const applyTextColor = (index, color) => {
    const editor = editorRefs.current[index];
    if (!editor) return;

    editor.focus();
    document.execCommand('foreColor', false, color);
    onUpdateContentBlock(index, editor.innerHTML);
    setShowColorPicker(prev => ({ ...prev, [index]: false }));
  };

  const applyBackgroundColor = (index, color) => {
    const editor = editorRefs.current[index];
    if (!editor) return;

    editor.focus();
    document.execCommand('hiliteColor', false, color);
    onUpdateContentBlock(index, editor.innerHTML);
    setShowColorPicker(prev => ({ ...prev, [index]: false }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!newNews.thumbnailPreview) {
      newErrors.thumbnail = 'Thumbnail berita wajib diupload';
    }

    if (!newNews.title || newNews.title.trim() === '') {
      newErrors.title = 'Judul berita tidak boleh kosong';
    } else if (newNews.title.length < 5) {
      newErrors.title = 'Judul berita minimal 5 karakter';
    }

    if (!newNews.location) {
      newErrors.location = 'Pilih lokasi/kecamatan';
    }

    const hasContent = newNews.contentBlocks.some(block => block.content.trim() !== '');
    if (!hasContent) {
      newErrors.content = 'Minimal harus ada 1 konten berita (teks atau gambar)';
    }

    const hasValidTextBlock = newNews.contentBlocks.some(
      block => block.type === 'text' && block.content.trim() !== ''
    );
    if (!hasValidTextBlock) {
      newErrors.content = 'Minimal harus ada 1 blok teks untuk ringkasan otomatis';
    }

    // Check if any image block is empty
    const emptyImageBlocks = newNews.contentBlocks.filter(
      block => block.type === 'image' && !block.content
    );
    if (emptyImageBlocks.length > 0) {
      newErrors.images = `${emptyImageBlocks.length} blok gambar belum diisi`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      onSubmit();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[85vh] overflow-hidden flex flex-col my-4">
        <div className="sticky top-0 bg-white border-b border-[#E2E8F0] p-4 sm:p-6 flex items-center justify-between z-10">
          <h2 className="text-xl sm:text-2xl font-bold text-[#2D3E6E]">
            {editingId ? 'Edit Berita' : 'Buat Berita Baru'}
          </h2>
          <button
            onClick={onCancel}
            className="p-2 hover:bg-[#F1F5F9] rounded-lg transition-colors"
            aria-label="Tutup"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6 text-[#4B5563]" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 sm:space-y-6">
          {Object.keys(errors).length > 0 && (
            <div className="bg-red-50 border-2 border-red-300 rounded-lg p-4 flex gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-red-700 mb-2">Mohon perbaiki kesalahan berikut:</p>
                <ul className="list-disc list-inside space-y-1 text-lg text-red-600">
                  {Object.values(errors).map((error, idx) => (
                    <li key={idx}>{error}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
          <div>
            <label className="block text-lg font-semibold text-[#374151] mb-2">
              Thumbnail Berita <span className="text-red-500">*</span>
            </label>
            <div className={`border-2 border-dashed rounded-xl p-6 text-center hover:border-[#FBC02D] transition-colors ${
              errors.thumbnail ? 'border-red-400 bg-red-50' : 'border-[#CBD5E1]'
            }`}>
              {newNews.thumbnailPreview ? (
                <div className="relative">
                  <img
                    src={newNews.thumbnailPreview}
                    alt="Preview"
                    className="w-full h-48 object-cover rounded-lg mb-3"
                  />
                  <button
                    type="button"
                    onClick={() => setNewNews({ ...newNews, thumbnail: null, thumbnailPreview: '' })}
                    className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-lg hover:bg-red-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div>
                  <Upload className="w-12 h-12 mx-auto text-[#9CA3AF] mb-3" />
                  <p className="text-[#4B5563] mb-2">Klik untuk upload thumbnail</p>
                  <p className="text-lg text-[#9CA3AF]">PNG, JPG hingga 10MB</p>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={onThumbnailUpload}
                className="hidden"
                id="thumbnail-upload"
              />
              <label
                htmlFor="thumbnail-upload"
                className="inline-block mt-3 px-6 py-2 bg-[#2D3E6E] text-white rounded-lg cursor-pointer hover:bg-[#1E2B4D] transition-colors"
              >
                Pilih File
              </label>
            </div>
            {errors.thumbnail && (
              <p className="text-lg text-red-600 mt-2 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.thumbnail}
              </p>
            )}
            <p className="text-lg text-[#6B7280] mt-2">
              Thumbnail akan ditampilkan sebagai gambar pertama di berita
            </p>
          </div>
          <div>
            <label className="block text-lg font-semibold text-[#374151] mb-2">
              Tanggal Berita
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF]" />
              <input
                type="date"
                onChange={onDateChange}
                defaultValue={new Date().toISOString().split('T')[0]}
                className="w-full pl-10 pr-4 py-3 border-2 border-[#CBD5E1] rounded-lg focus:border-[#2D3E6E] focus:outline-none"
              />
            </div>
            <p className="text-lg text-[#6B7280] mt-1">Format: {newNews.date}</p>
          </div>
          <div>
            <label className="block text-lg font-semibold text-[#374151] mb-2">
              Judul Berita <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={newNews.title}
              onChange={(e) => setNewNews({ ...newNews, title: e.target.value })}
              placeholder="Masukkan judul berita"
              className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none ${
                errors.title 
                  ? 'border-red-400 bg-red-50 focus:border-red-500' 
                  : 'border-[#CBD5E1] focus:border-[#2D3E6E]'
              }`}
            />
            {errors.title && (
              <p className="text-lg text-red-600 mt-2 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.title}
              </p>
            )}
          </div>
          <div>
            <label className="block text-lg font-semibold text-[#374151] mb-2">
              Lokasi/Kecamatan <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF]" />
              <select
                value={newNews.location}
                onChange={(e) => setNewNews({ ...newNews, location: e.target.value })}
                className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none appearance-none bg-white cursor-pointer ${
                  errors.location
                    ? 'border-red-400 bg-red-50 focus:border-red-500'
                    : 'border-[#CBD5E1] focus:border-[#2D3E6E]'
                }`}
              >
                <option value="">-- Pilih kecamatan --</option>
                {kecamatanOptions.map((kecamatan) => (
                  <option key={kecamatan} value={kecamatan}>
                    {kecamatan}
                  </option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="w-4 h-4 text-[#9CA3AF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
            {errors.location && (
              <p className="text-lg text-red-600 mt-2 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.location}
              </p>
            )}
          </div>
          <div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <label className="block text-lg font-semibold text-[#374151]">
                  Konten Berita <span className="text-red-500">*</span>
                </label>
                <p className="text-lg text-[#6B7280] mt-1">
                  Susun konten dengan teks dan gambar. Ringkasan otomatis diambil dari teks pertama.
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => onAddContentBlock('text')}
                  className="flex items-center gap-1 px-3 py-1.5 bg-[#2D3E6E] text-white rounded-lg hover:bg-[#1E2B4D] transition-colors text-lg"
                >
                  <Type className="w-4 h-4" />
                  Teks
                </button>
                <button
                  type="button"
                  onClick={() => onAddContentBlock('image')}
                  className="flex items-center gap-1 px-3 py-1.5 bg-[#FBC02D] text-[#2D3E6E] rounded-lg hover:bg-[#E5A910] transition-colors text-lg"
                >
                  <ImageIcon className="w-4 h-4" />
                  Gambar
                </button>
              </div>
            </div>

            {(errors.content || errors.images) && (
              <div className="mb-3 p-3 bg-red-50 border border-red-300 rounded-lg flex gap-2">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                <div className="text-lg text-red-600">
                  {errors.content && <p>{errors.content}</p>}
                  {errors.images && <p>{errors.images}</p>}
                </div>
              </div>
            )}

            <div className="space-y-4">
              {newNews.contentBlocks.map((block, index) => (
                <div key={index} className="border-2 border-[#E2E8F0] rounded-xl p-4 bg-[#F8FAFC]">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      {block.type === 'text' ? (
                        <>
                          <FileText className="w-5 h-5 text-[#2D3E6E]" />
                          <span className="font-semibold text-[#374151] text-lg sm:text-lg">Blok Teks #{index + 1}</span>
                        </>
                      ) : (
                        <>
                          <ImageIcon className="w-5 h-5 text-[#FBC02D]" />
                          <span className="font-semibold text-[#374151] text-lg sm:text-lg">Blok Gambar #{index + 1}</span>
                        </>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => moveBlockUp(index)}
                        disabled={index === 0}
                        className={`p-1.5 rounded transition-colors ${
                          index === 0 
                            ? 'text-[#D1D5DB] cursor-not-allowed' 
                            : 'text-[#4B5563] hover:bg-[#E2E8F0] hover:text-[#111827]'
                        }`}
                        title="Pindah ke atas"
                      >
                        <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveBlockDown(index)}
                        disabled={index === newNews.contentBlocks.length - 1}
                        className={`p-1.5 rounded transition-colors ${
                          index === newNews.contentBlocks.length - 1 
                            ? 'text-[#D1D5DB] cursor-not-allowed' 
                            : 'text-[#4B5563] hover:bg-[#E2E8F0] hover:text-[#111827]'
                        }`}
                        title="Pindah ke bawah"
                      >
                        <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveContentBlock(index)}
                        className="p-1.5 text-red-600 hover:bg-red-100 rounded-lg transition-colors ml-1"
                        title="Hapus blok"
                      >
                        <Trash2 className="w-4 h-4 sm:w-5 sm:h-5" />
                      </button>
                    </div>
                  </div>

                  {block.type === 'text' ? (
                    <div>
                      <div className="flex flex-wrap gap-1 mb-3 p-2 bg-white border-2 border-[#E2E8F0] rounded-lg">
                        <button
                          type="button"
                          onClick={() => applyFormat(index, 'bold')}
                          className={`p-2 rounded transition-colors ${
                            activeFormats[index]?.bold ? 'bg-[#FBC02D]/20 text-[#2D3E6E]' : 'hover:bg-[#F1F5F9] text-[#374151]'
                          }`}
                          title="Tebal (Ctrl+B)"
                        >
                          <Bold className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => applyFormat(index, 'italic')}
                          className={`p-2 rounded transition-colors ${
                            activeFormats[index]?.italic ? 'bg-[#FBC02D]/20 text-[#2D3E6E]' : 'hover:bg-[#F1F5F9] text-[#374151]'
                          }`}
                          title="Miring (Ctrl+I)"
                        >
                          <Italic className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => applyFormat(index, 'underline')}
                          className={`p-2 rounded transition-colors ${
                            activeFormats[index]?.underline ? 'bg-[#FBC02D]/20 text-[#2D3E6E]' : 'hover:bg-[#F1F5F9] text-[#374151]'
                          }`}
                          title="Garis Bawah (Ctrl+U)"
                        >
                          <Underline className="w-4 h-4" />
                        </button>

                        <div className="w-px bg-[#CBD5E1] mx-1"></div>
                        <button
                          type="button"
                          onClick={() => insertHeading(index, 'h2')}
                          className="p-2 hover:bg-[#F1F5F9] rounded transition-colors"
                          title="Judul Besar (H2)"
                        >
                          <Heading2 className="w-4 h-4 text-[#374151]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => insertHeading(index, 'h3')}
                          className="p-2 hover:bg-[#F1F5F9] rounded transition-colors"
                          title="Subjudul (H3)"
                        >
                          <Heading3 className="w-4 h-4 text-[#374151]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => insertHeading(index, 'p')}
                          className="px-2 py-1 hover:bg-[#F1F5F9] rounded transition-colors text-lg font-semibold text-[#374151]"
                          title="Paragraf Normal"
                        >
                          P
                        </button>
                        
                        <div className="w-px bg-[#CBD5E1] mx-1"></div>
                        <button
                          type="button"
                          onClick={() => insertList(index, 'ul')}
                          className="p-2 hover:bg-[#F1F5F9] rounded transition-colors"
                          title="Poin Bulat (Bullet)"
                        >
                          <List className="w-4 h-4 text-[#374151]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => insertList(index, 'ol')}
                          className="p-2 hover:bg-[#F1F5F9] rounded transition-colors"
                          title="Poin Angka (1, 2, 3)"
                        >
                          <ListOrdered className="w-4 h-4 text-[#374151]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => insertList(index, 'ol-alpha')}
                          className="px-2 py-1 hover:bg-[#F1F5F9] rounded transition-colors text-lg font-bold text-[#374151]"
                          title="Poin Huruf Kecil (a, b, c)"
                        >
                          abc
                        </button>
                        <button
                          type="button"
                          onClick={() => insertList(index, 'ol-alpha-upper')}
                          className="px-2 py-1 hover:bg-[#F1F5F9] rounded transition-colors text-lg font-bold text-[#374151]"
                          title="Poin Huruf Besar (A, B, C)"
                        >
                          ABC
                        </button>

                        <div className="w-px bg-[#CBD5E1] mx-1"></div>
                        <button
                          type="button"
                          onClick={() => applyFormat(index, 'justifyLeft')}
                          className="p-2 hover:bg-[#F1F5F9] rounded transition-colors"
                          title="Rata Kiri"
                        >
                          <AlignLeft className="w-4 h-4 text-[#374151]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => applyFormat(index, 'justifyCenter')}
                          className="p-2 hover:bg-[#F1F5F9] rounded transition-colors"
                          title="Rata Tengah"
                        >
                          <AlignCenter className="w-4 h-4 text-[#374151]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => applyFormat(index, 'justifyRight')}
                          className="p-2 hover:bg-[#F1F5F9] rounded transition-colors"
                          title="Rata Kanan"
                        >
                          <AlignRight className="w-4 h-4 text-[#374151]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => applyFormat(index, 'justifyFull')}
                          className="p-2 hover:bg-[#F1F5F9] rounded transition-colors"
                          title="Rata Kanan Kiri (Justify)"
                        >
                          <AlignJustify className="w-4 h-4 text-[#374151]" />
                        </button>
                        
                        <div className="w-px bg-[#CBD5E1] mx-1"></div>
                        <button
                          type="button"
                          onClick={() => insertLink(index)}
                          className="p-2 hover:bg-[#F1F5F9] rounded transition-colors"
                          title="Tambah Link"
                        >
                          <LinkIcon className="w-4 h-4 text-[#374151]" />
                        </button>
                        
                        <div className="w-px bg-[#CBD5E1] mx-1"></div>
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() => setShowColorPicker(prev => ({ ...prev, [index]: !prev[index] }))}
                            className="p-2 hover:bg-[#F1F5F9] rounded transition-colors"
                            title="Warna Teks"
                          >
                            <Palette className="w-4 h-4 text-[#374151]" />
                          </button>
                          
                          {showColorPicker[index] && (
                            <div className="absolute top-full left-0 mt-2 p-3 bg-white border-2 border-[#E2E8F0] rounded-lg shadow-lg z-50">
                              <p className="text-lg font-semibold text-[#374151] mb-2">Pilih Warna Teks:</p>
                              <div className="grid grid-cols-6 gap-2 mb-3">
                                {[
                                  { color: '#000000', label: 'Hitam' },
                                  { color: '#2D3E6E', label: 'Biru' },
                                  { color: '#DC2626', label: 'Merah' },
                                  { color: '#D97706', label: 'Orange' },
                                  { color: '#7C3AED', label: 'Ungu' },
                                  { color: '#4B5563', label: 'Abu' },
                                  { color: '#EC4899', label: 'Pink' },
                                  { color: '#0891B2', label: 'Cyan' },
                                  { color: '#F59E0B', label: 'Kuning' },
                                  { color: '#8B5CF6', label: 'Violet' },
                                ].map(({ color, label }) => (
                                  <button
                                    key={color}
                                    type="button"
                                    onClick={() => applyTextColor(index, color)}
                                    className="w-8 h-8 rounded border-2 border-[#CBD5E1] hover:border-[#64748B] transition-colors"
                                    style={{ backgroundColor: color }}
                                    title={label}
                                  />
                                ))}
                              </div>
                              <p className="text-lg font-semibold text-[#374151] mb-2">Highlight Background:</p>
                              <div className="grid grid-cols-6 gap-2">
                                {[
                                  { color: '#FEF3C7', label: 'Kuning' },
                                  { color: '#DBEAFE', label: 'Biru' },
                                  { color: '#FEE2E2', label: 'Merah' },
                                  { color: '#FCE7F3', label: 'Pink' },
                                  { color: '#E0E7FF', label: 'Indigo' },
                                ].map(({ color, label }) => (
                                  <button
                                    key={color}
                                    type="button"
                                    onClick={() => applyBackgroundColor(index, color)}
                                    className="w-8 h-8 rounded border-2 border-[#CBD5E1] hover:border-[#64748B] transition-colors"
                                    style={{ backgroundColor: color }}
                                    title={label}
                                  />
                                ))}
                              </div>
                              <button
                                type="button"
                                onClick={() => setShowColorPicker(prev => ({ ...prev, [index]: false }))}
                                className="w-full mt-3 px-3 py-1 bg-[#E2E8F0] hover:bg-[#CBD5E1] rounded text-lg font-semibold"
                              >
                                Tutup
                              </button>
                            </div>
                          )}
                        </div>
                        
                        <button
                          type="button"
                          onClick={() => clearFormatting(index)}
                          className="p-2 hover:bg-[#F1F5F9] rounded transition-colors"
                          title="Hapus Format"
                        >
                          <Eraser className="w-4 h-4 text-red-500" />
                        </button>
                      </div>
                      <div
                        ref={(el) => {
                          if (!el) {
                            delete editorRefs.current[index];
                            return;
                          }
                          editorRefs.current[index] = el;
                          const expected = block.content || '<p><br></p>';
                          if (el.innerHTML !== expected && el.innerHTML !== (block.content || '')) {
                            el.innerHTML = expected;
                          }
                        }}
                        contentEditable
                        onInput={(e) => {
                          onUpdateContentBlock(index, e.target.innerHTML);
                          updateActiveFormats(index);
                        }}
                        onPaste={(e) => handleEditorPaste(index, e)}
                        onMouseUp={() => updateActiveFormats(index)}
                        onKeyUp={() => updateActiveFormats(index)}
                        className="rich-text-editor w-full min-h-[200px] max-h-[400px] overflow-y-auto px-4 py-3 rounded-lg border-2 border-[#CBD5E1] focus:border-[#2D3E6E] focus:outline-none transition-colors bg-white"
                        suppressContentEditableWarning
                      />
                      <p className="text-lg text-[#6B7280] mt-2">
                         Pilih teks dan gunakan toolbar untuk format langsung - hasilnya sama seperti di website publik
                      </p>
                    </div>
                  ) : (
                    <div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => onContentImageUpload(index, e)}
                        className="hidden"
                        id={`content-image-${index}`}
                      />
                      <label
                        htmlFor={`content-image-${index}`}
                        className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-[#CBD5E1] rounded-lg cursor-pointer hover:border-[#2D3E6E] hover:bg-[#F1F5F9] transition-colors"
                      >
                        {block.content ? (
                          <div className="relative w-full h-full">
                            <img
                              src={block.content}
                              alt={`Preview ${index + 1}`}
                              className="w-full h-full object-contain rounded-lg bg-[#F8FAFC]"
                            />
                            <div className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg">
                              <span className="text-white font-semibold text-lg">Klik untuk ganti gambar</span>
                            </div>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center py-6">
                            <ImageIcon className="w-12 h-12 text-[#9CA3AF] mb-3" />
                            <p className="text-lg text-[#4B5563] font-semibold">Klik untuk upload gambar</p>
                            <p className="text-lg text-[#6B7280] mt-1">PNG, JPG, GIF hingga 10MB</p>
                          </div>
                        )}
                      </label>
                      {block.content && (
                        <input
                          type="text"
                          value={block.caption || ''}
                          onChange={(e) => onUpdateContentBlock(index, block.content, e.target.value)}
                          placeholder="Caption gambar (opsional)"
                          className="w-full mt-3 px-4 py-2 rounded-lg border-2 border-[#CBD5E1] focus:border-[#2D3E6E] focus:outline-none transition-colors text-lg"
                        />
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="sticky bottom-0 bg-[#F8FAFC] border-t border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex gap-3">
            <button
              onClick={onCancel}
              className="flex-1 bg-[#E2E8F0] hover:bg-[#CBD5E1] text-[#374151] font-semibold py-3 rounded-xl transition-colors"
            >
              Batal
            </button>
            <button
              onClick={handleSubmit}
              className="flex-1 bg-[#2D3E6E] hover:bg-[#1E2B4D] text-white font-semibold py-3 rounded-xl transition-colors"
            >
              {editingId ? 'Update Berita' : 'Simpan Berita'}
            </button>
          </div>
        </div>
      </div>

      <PopupInputLink
        isOpen={showLinkPopup}
        value={linkValue}
        error={linkError}
        onChange={(value) => {
          setLinkValue(value);
          if (linkError) {
            setLinkError('');
          }
        }}
        onCancel={() => {
          setShowLinkPopup(false);
          setLinkTargetIndex(null);
          setLinkValue('');
          setLinkError('');
        }}
        onSubmit={handleSubmitLink}
      />
    </div>
  );
};

export default TambahDanEditBerita;

