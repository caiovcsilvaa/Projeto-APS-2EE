'use client';

import { cn } from '@/lib/cn';
import { Icon, Typography } from '@uigovpe/components';
import Image from 'next/image';
import { useRef, useState } from 'react';

interface FileImageInputProps {
  label?: string;
  onChange?: (file: File | null) => void;
  accept?: string;
  invalid?: boolean;
}

export const FileImageInput = ({
  label,
  onChange,
  accept = 'image/*',
  invalid,
}: FileImageInputProps) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const processFile = (file: File | null) => {
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
    }
    onChange?.(file);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    processFile(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      const file = files[0];
      if (file.type.startsWith('image/')) {
        processFile(file);
      }
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPreview(null);
    processFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className={`!space-y-2`}>
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        onChange={handleFileChange}
        className="hidden"
      />
      <Typography
        variant="p"
        size="small"
        fontWeight="medium"
        className={cn(invalid && '!text-surface-danger-default')}
      >
        {label}
      </Typography>

      <div className="w-[200px] h-[184px]">
        {preview ? (
          <div className="relative w-full h-full">
            <Image src={preview} alt="Preview" fill className="object-cover rounded-lg" />
            <div className="absolute top-2 right-2 bg-white rounded-sm w-6 h-6 flex items-center justify-center">
              <button onClick={handleRemove} className="w-full h-full cursor-pointer">
                <Icon icon="delete" className="text-surface-primary-default" />
              </button>
            </div>
          </div>
        ) : (
          <div
            onClick={handleClick}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`w-full h-full flex gap-2 items-center justify-center flex-col rounded-lg !border border-dashed !px-4 cursor-pointer transition-colors ${
              isDragOver ? '!border-blue-600 bg-blue-100' : '!border-[#99C6FF] bg-[#F5FAFF]' // TODO: Change after design change
            }`}
          >
            <Icon icon="cloud_upload" className="text-surface-primary-default text-4xl mb-2" />
            <Typography variant="p" size="ultrasmall" fontWeight="medium" className="text-center">
              Arraste o(s) arquivo(s) para esta área ou <br />
              <span className="text-[#007AFE]">clique para selecionar</span>
              {/* // TODO: Change after design change */}
            </Typography>
          </div>
        )}
      </div>
    </div>
  );
};
