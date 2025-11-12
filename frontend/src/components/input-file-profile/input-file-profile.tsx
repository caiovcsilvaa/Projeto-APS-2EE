'use client';

import { cn } from '@/lib/cn';
import { Button, Toast, ToastRef } from '@uigovpe/components';
import { Camera, X } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { CameraDialog } from './camera-dialog';
import { PhotoInstructionsDialog } from './photo-instructions-dialog';

interface FileProfileInputProps {
  value?: File | null;
  onChange?: (file: File | null) => void;
  invalid?: boolean;
}

export const FileProfileInput = ({ value, onChange, invalid }: FileProfileInputProps) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const toast = useRef<ToastRef | null>(null);

  useEffect(() => {
    if (value instanceof File) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target?.result as string);
      };
      reader.readAsDataURL(value);
    } else if (value === null) {
      setPreview(null);
    }
  }, [value]);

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

  const handleRemoveImage = () => {
    setPreview(null);
    onChange?.(null);
  };

  const handleCameraCapture = (file: File) => {
    processFile(file);
  };

  const handleOpenCamera = () => {
    setShowInstructions(true);
  };

  const handleContinueToCamera = () => {
    setShowInstructions(false);
    setShowCamera(true);
  };

  const handleCloseInstructions = () => {
    setShowInstructions(false);
  };

  return (
    <>
      <PhotoInstructionsDialog
        visible={showInstructions}
        onHide={handleCloseInstructions}
        onContinue={handleContinueToCamera}
      />

      <CameraDialog
        visible={showCamera}
        onHide={() => setShowCamera(false)}
        onCapture={handleCameraCapture}
        toast={toast}
      />

      <div className="flex flex-col items-center gap-2">
        <div className="relative">
          <div
            className={cn(
              'relative w-[200px] h-[200px] bg-background-darker rounded-full overflow-hidden !border-4 !border-surface-primary-softer flex items-center justify-center',
              invalid && '!border-surface-danger-default'
            )}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {preview && <Image src={preview} alt="Profile" fill className="object-cover" />}

            {preview && isHovered && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <Button
                  icon={<X className="w-8 h-8" />}
                  onClick={handleRemoveImage}
                  className="!bg-transparent !border-none"
                  type="button"
                />
              </div>
            )}
          </div>

          <Button
            icon={<Camera className="w-4 h-4" />}
            onClick={handleOpenCamera}
            className="!absolute !bottom-0 !right-2"
            type="button"
            title="Tirar foto"
          />
        </div>
      </div>

      <Toast ref={toast} />
    </>
  );
};
