'use client';

import { cn } from '@/lib/cn';
import { Button, Typography } from '@uigovpe/components';
import { Plus, X } from 'lucide-react';
import { useRef } from 'react';

type InputFileProps = {
  label?: string;
  suportText?: string;
  accept?: string;
  // Now onChange expects the full array
  onChange?: (files: File[]) => void;
  // value is always an array
  value?: File[];
  placeholder?: string;
  invalid?: boolean;
};

export const InputFile = ({
  label,
  suportText,
  accept,
  onChange,
  value = [],
  placeholder = 'Nenhum arquivo selecionado',
  invalid,
}: InputFileProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    if (file) {
      onChange?.([...value, file]);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRemoveFile = (index: number) => {
    const newFiles = value.filter((_, i) => i !== index);
    onChange?.(newFiles);
  };

  const handleOpenFileInNewTab = (file: File) => {
    const objectUrl = URL.createObjectURL(file);
    window.open(objectUrl, '_blank', 'noopener,noreferrer');
    // Optionally clean up after a delay
    setTimeout(() => URL.revokeObjectURL(objectUrl), 15000);
  };

  const getFileCountText = () => {
    if (value.length === 0) return placeholder;
    if (value.length === 1) return '1 arquivo selecionado';
    return `${value.length} arquivos selecionados`;
  };

  return (
    <div className="flex flex-col gap-2">
      <Typography
        variant="p"
        size="small"
        fontWeight="medium"
        className={cn(invalid && '!text-surface-danger-default')}
      >
        {label}
      </Typography>

      <div className="flex items-center gap-2">
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          onChange={handleFileChange}
          className="hidden"
        />
        <Button
          icon={<Plus className="size-4" />}
          outlined
          onClick={handleButtonClick}
          type="button"
        >
          Selecionar
        </Button>
        <Typography variant="p" size="ultrasmall" className="text-text-secondary">
          {getFileCountText()}
        </Typography>
      </div>

      <Typography
        variant="p"
        size="ultrasmall"
        className={cn('text-text-secondary', invalid && '!text-surface-danger-default')}
      >
        {suportText}
      </Typography>

      {value.length > 0 && (
        <div className="flex flex-col gap-2 mt-1">
          {value.map((file, idx) => (
            <div key={idx} className="flex items-center gap-2 group">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  handleOpenFileInNewTab(file);
                }}
                className="cursor-pointer text-blue-700 underline hover:text-blue-900 text-left"
                title="Abrir em nova aba"
              >
                <Typography variant="p" size="ultrasmall" className="truncate max-w-[300px]">
                  {file.name}
                </Typography>
              </button>
              <button
                onClick={() => handleRemoveFile(idx)}
                className="p-1 cursor-pointer hover:text-red-600 transition-colors"
                title="Remover arquivo"
                type="button"
              >
                <X className="size-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
