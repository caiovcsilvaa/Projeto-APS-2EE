'use client';

import { Button, Dialog, Icon, ToastRef } from '@uigovpe/components';
import { RefObject, useRef, useState } from 'react';

interface CameraDialogProps {
  visible: boolean;
  onHide: () => void;
  onCapture: (file: File) => void;
  toast: RefObject<ToastRef | null>;
}

export const CameraDialog = ({ visible, onHide, onCapture, toast }: CameraDialogProps) => {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const startCamera = async () => {
    try {
      console.log('Requesting camera access...');
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: 640, height: 480 },
        audio: false,
      });
      console.log('Camera access granted');
      setStream(mediaStream);

      if (videoRef.current) {
        console.log('Video element found, setting srcObject');
        videoRef.current.srcObject = mediaStream;
        videoRef.current
          .play()
          .then(() => console.log('Video playing'))
          .catch((err) => console.error('Error playing video:', err));
      }
    } catch (error) {
      console.error('Erro ao acessar a câmera:', error);
      onHide();
      toast.current?.show({
        severity: 'error',
        icon: <Icon icon="cancel" outline />,
        summary: 'Erro',
        detail: 'Não foi possível acessar a câmera. Verifique as permissões do navegador.',
        life: 5000,
      });
    }
  };

  const stopCamera = () => {
    console.log('Stopping camera');
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
    setVideoReady(false);
  };

  const handleHide = () => {
    stopCamera();
    onHide();
  };

  const handleShow = () => {
    setVideoReady(false);
    setTimeout(() => {
      startCamera();
    }, 100);
  };

  const capturePhoto = () => {
    console.log('Capture photo clicked, videoReady:', videoReady);
    if (!videoReady) {
      console.log('Video not ready yet');
      return;
    }

    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      console.log('Video dimensions:', video.videoWidth, video.videoHeight);

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0);
        canvas.toBlob((blob) => {
          if (blob) {
            console.log('Photo captured successfully');
            const file = new File([blob], 'profile-photo.jpg', { type: 'image/jpeg' });
            onCapture(file);
            handleHide();
          }
        }, 'image/jpeg');
      }
    } else {
      console.error('Video or canvas ref not available');
    }
  };

  const handleVideoReady = () => {
    console.log('Video metadata loaded, video is ready');
    setVideoReady(true);
  };

  return (
    <>
      <canvas ref={canvasRef} style={{ display: 'none' }} />

      <Dialog
        visible={visible}
        onHide={handleHide}
        onShow={handleShow}
        header="Tirar Foto"
        style={{ width: '500px' }}
        modal
        footer={
          <div className="flex gap-2">
            <Button
              label="Cancelar"
              outlined
              onClick={handleHide}
              className="flex-1"
              type="button"
            />
            <Button
              label={videoReady ? 'Capturar' : 'Carregando...'}
              onClick={capturePhoto}
              className="flex-1"
              type="button"
              disabled={!videoReady}
            />
          </div>
        }
      >
        <div className="relative w-full h-[400px] rounded-lg overflow-hidden bg-black flex items-center justify-center">
          {!videoReady && (
            <div className="absolute inset-0 flex items-center justify-center text-white">
              <p>Carregando câmera...</p>
            </div>
          )}
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
            onLoadedMetadata={handleVideoReady}
            onCanPlay={() => console.log('Video can play')}
          />
        </div>
      </Dialog>
    </>
  );
};
