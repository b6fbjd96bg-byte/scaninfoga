import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogPortal,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useScaninfogaIntelligence } from '@/hooks/useScaninfogaIntelligence';
import { formatSentence } from '@/components/custom/functions/formatUtils';

export default function DeepSearchPopup() {
  const {
    showDeepSearchPopup,
    setShowDeepSearchPopup,
    handleDeepSearchConfirm,
    deepSearchDetails,
  } = useScaninfogaIntelligence();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleYes = async () => {
    if (!deepSearchDetails) return;
    setIsSubmitting(true);
    await handleDeepSearchConfirm(deepSearchDetails.name, deepSearchDetails);
    setIsSubmitting(false);
  };

  const handleNo = () => {
    setShowDeepSearchPopup(false);
  };

  if (!deepSearchDetails) return null;

  return (
    <Dialog
      open={showDeepSearchPopup}
      onOpenChange={(open) => !open && handleNo()}
    >
      <DialogPortal>
        <DialogContent className="flex flex-col border-slate-800 bg-[#0e1421]/30 p-10 text-white shadow-2xl shadow-slate-800 backdrop-blur-3xl lg:min-w-[500px]">
          <DialogTitle className="sr-only">Confirm Name</DialogTitle>

          <div className="flex flex-col space-y-6">
            <p className="text-center text-lg text-slate-300">
              Are you looking for{' '}
              <span className="font-semibold text-emerald-500">
                {formatSentence(deepSearchDetails.name)}
              </span>
              ?
            </p>

            <div className="flex justify-center space-x-4">
              <Button
                variant="outline"
                onClick={handleNo}
                className="min-w-[100px] border-slate-700 bg-transparent text-slate-300 hover:bg-slate-800 hover:text-white"
              >
                No
              </Button>
              <Button
                onClick={handleYes}
                disabled={isSubmitting}
                className="min-w-[100px] bg-emerald-600 text-white hover:bg-emerald-700"
              >
                {isSubmitting ? 'Loading...' : 'Yes'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );
}
