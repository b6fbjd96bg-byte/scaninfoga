import React from 'react';
import { DashboardCard } from '../../dashboard/components/DashboardCard';
import { Verify_UPI_ID_Type } from '@/types/BeFiSc';
import { formatSentence } from '@/components/custom/functions/formatUtils';

export default function VerifyUpiIDComp({
  data,
}: {
  data: Verify_UPI_ID_Type;
}) {
  return (
    <DashboardCard
      title="Verify Upi ID"
      children={
        <div>
          <p>
            Holder Name: {formatSentence(data?.data?.vpa_holder_name || '')}
          </p>
        </div>
      }
    />
  );
}
