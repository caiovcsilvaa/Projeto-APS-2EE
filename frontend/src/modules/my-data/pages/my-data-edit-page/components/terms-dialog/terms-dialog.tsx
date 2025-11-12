'use client';

import { Button, Dialog, Typography } from '@uigovpe/components';

interface TermsDialogProps {
  visible: boolean;
  onHide: () => void;
  onAgree: () => void;
}

export const TermsDialog = ({ visible, onHide, onAgree }: TermsDialogProps) => {
  return (
    <Dialog
      visible={visible}
      onHide={onHide}
      header={
        <div>
          <Typography variant="h6" size="default" fontWeight="bold" className="text-text-default">
            Termo de Responsabilidade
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
          <Button label="Estou de acordo" onClick={onAgree} type="button" />
        </div>
      }
    >
      <div className="!space-y-4">
        <Typography variant="p" size="default" className="text-surface-secondary-strong">
          Declaro que os dados fornecidos neste cadastro são verdadeiros e de minha
          responsabilidade. Autorizo seu uso para fins de controle, segurança e identificação,
          conforme a Lei Geral do Torcedor (Lei nº 14.597/2023).
        </Typography>

        <Typography variant="p" size="default" className="text-surface-secondary-strong">
          Estou ciente de que meus dados serão tratados nos termos da Lei Geral de Proteção de
          Dados (Lei nº 13.709/2018), com garantias de sigilo, acesso, correção e demais direitos
          assegurados.
        </Typography>

        <Typography variant="p" size="default" className="text-surface-secondary-strong">
          Assumo o compromisso de manter as informações atualizadas e reconheço que dados falsos
          podem gerar responsabilização.
        </Typography>
      </div>
    </Dialog>
  );
};

