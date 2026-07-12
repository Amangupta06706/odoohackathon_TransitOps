import React from 'react';
import Modal from './Modal';
import Button from './Button';
import { AlertTriangle } from 'lucide-react';

export const ConfirmDialog = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Are you sure?',
  description = 'This action cannot be undone. Please confirm if you wish to proceed.',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  type = 'danger', // 'danger' | 'warning' | 'primary'
}) => {
  const buttonVariants = {
    danger: 'danger',
    warning: 'secondary', // or success, etc. We'll use secondary, but color customized
    primary: 'primary',
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm">
      <div className="flex flex-col items-center text-center">
        <div className={`
          p-3 rounded-full mb-4
          ${type === 'danger' ? 'bg-red-50 text-red-600' : type === 'warning' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'}
        `}>
          <AlertTriangle size={28} />
        </div>
        
        <h3 className="text-lg font-semibold text-slate-900 mb-2">{title}</h3>
        <p className="text-sm text-slate-500 mb-6">{description}</p>
        
        <div className="flex w-full gap-3 justify-center">
          <Button variant="secondary" onClick={onClose} className="flex-1">
            {cancelText}
          </Button>
          <Button
            variant={buttonVariants[type]}
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`flex-1 ${type === 'warning' ? 'bg-amber-500 hover:bg-amber-600 text-white' : ''}`}
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmDialog;
