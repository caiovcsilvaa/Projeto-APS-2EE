'use client';

import { Button, Dialog, Typography } from '@uigovpe/components';

interface PhotoInstructionsDialogProps {
  visible: boolean;
  onHide: () => void;
  onContinue: () => void;
}

export const PhotoInstructionsDialog = ({
  visible,
  onHide,
  onContinue,
}: PhotoInstructionsDialogProps) => {
  return (
    <Dialog
      visible={visible}
      onHide={onHide}
      header={
        <div>
          <Typography variant="h6" size="default" fontWeight="bold" className="text-text-default">
            Foto de Perfil
          </Typography>
          <Typography variant="p" size="small" className="text-surface-secondary-default">
            Leia atentamente
          </Typography>
        </div>
      }
      style={{ width: '400px' }}
      modal
      footer={
        <div className="flex gap-2 self-end w-full justify-end">
          <Button label="Cancelar" outlined onClick={onHide} type="button" />
          <Button label="Continuar" onClick={onContinue} type="button" />
        </div>
      }
    >
      <div className="!space-y-4">
        <ul className="!pl-2 !space-y-2 !list-disc !list-inside text-surface-secondary-strong text-sm">
          <li>Tire uma foto nítida do rosto;</li>
          <li>Enquadrando do peito para cima;</li>
          <li>Utilize um local bem iluminado.</li>
        </ul>

        <Typography
          variant="p"
          size="default"
          fontWeight="bold"
          className="text-text-default !pr-5"
        >
          Não utilize boné, óculos escuros ou qualquer acessório que prejudique a identificação.
        </Typography>
      </div>
    </Dialog>
  );
};
