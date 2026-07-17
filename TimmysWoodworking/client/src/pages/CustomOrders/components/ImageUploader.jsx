import { ImagePlus, X } from 'lucide-react';
import toast from 'react-hot-toast';

const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
const maxSize = 5 * 1024 * 1024;

export default function ImageUploader({ files, setFiles }) {
  const acceptFiles = (fileList) => {
    const selected = Array.from(fileList || []);
    const valid = [];

    for (const file of selected) {
      if (!allowedTypes.includes(file.type)) {
        toast.error('Only JPG, PNG, and WEBP images are allowed');
        continue;
      }
      if (file.size > maxSize) {
        toast.error(`${file.name} is larger than 5MB`);
        continue;
      }
      valid.push(file);
    }

    const next = [...files, ...valid].slice(0, 5);
    if (files.length + valid.length > 5) toast.error('Maximum 5 images allowed');
    setFiles(next);
  };

  const handleFiles = (event) => {
    acceptFiles(event.target.files);
    event.target.value = '';
  };

  return (
    <div className="sm:col-span-2 lg:col-span-3">
      <label className="block text-sm font-semibold text-[#4d3020]">Reference Images</label>
      <label
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          acceptFiles(event.dataTransfer.files);
        }}
        className="mt-2 flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-[#c9b394] bg-[#fbfaf7] p-5 text-center transition hover:border-[#7a4a28] hover:bg-[#f4eee5]"
      >
        <ImagePlus className="text-[#7a4a28]" />
        <span className="mt-2 text-sm font-semibold">Drag and drop or upload up to 5 images</span>
        <span className="text-xs text-[#6b5647]">JPG, JPEG, PNG, or WEBP. Maximum 5MB each.</span>
        <input type="file" accept="image/jpeg,image/png,image/webp" multiple className="hidden" onChange={handleFiles} />
      </label>
      {files.length > 0 && (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {files.map((file, index) => (
            <div key={`${file.name}-${index}`} className="relative overflow-hidden rounded-lg border border-[#eadfd1] bg-white">
              <img loading="lazy" src={URL.createObjectURL(file)} alt={file.name} className="aspect-square w-full object-cover" />
              <button type="button" onClick={() => setFiles(files.filter((_, itemIndex) => itemIndex !== index))} className="absolute right-2 top-2 rounded-full bg-white/95 p-1 text-[#7a4a28] shadow">
                <X size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
