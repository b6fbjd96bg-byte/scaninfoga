import { PanAllInOneType } from '@/types/BeFiSc';
import React from 'react';
import { DashboardCard } from '../../dashboard/components/DashboardCard';
import InfoText2 from '@/components/custom/components/InfoText2';
import { formatSentence } from '@/components/custom/functions/formatUtils';
import { getValue } from './CustomBeFiScCard';
import { Separator } from '@/components/ui/separator';
import AddressCustomPopComponent from '@/components/custom/components/AddressCustomPopComponent';

export default function PanAllInOneComp({
  currenPanAllInOneData,
  aadhaar,
}: {
  currenPanAllInOneData: PanAllInOneType | null;
  aadhaar?: string | undefined | null;
}) {
  return (
    <DashboardCard
      title="Pan Details"
      children={
        <div className="grid grid-cols-1 gap-3 border-b border-slate-800 pb-4 lg:grid-cols-2">
          <InfoText2
            label="Name"
            value={formatSentence(currenPanAllInOneData?.result?.full_name)}
          />
          <InfoText2
            label="Gender"
            value={formatSentence(currenPanAllInOneData?.result?.gender)}
          />
          <InfoText2
            label="Aadhaar Number"
            value={formatSentence(
              aadhaar || currenPanAllInOneData?.result?.masked_aadhaar,
            )}
          />
          <InfoText2
            label="Pan Number"
            value={getValue(currenPanAllInOneData?.result?.pan_number)}
            valueClassName="text-yellow-500"
          />
          <InfoText2
            label="Email"
            value={formatSentence(currenPanAllInOneData?.result?.email)}
          />
          {currenPanAllInOneData?.result?.phone_number && (
            <InfoText2
              label="Phone Number"
              value={formatSentence(
                currenPanAllInOneData?.result?.phone_number,
              )}
            />
          )}
          <InfoText2
            label="isSole Proprietor"
            value={formatSentence(
              currenPanAllInOneData?.result?.is_sole_proprietor?.found,
            )}
          />
          <InfoText2
            label="isDirector Proprietor"
            value={formatSentence(
              currenPanAllInOneData?.result?.is_director?.found,
            )}
          />
          <div>
            <Separator className="bg-slate-800" />
            <AddressCustomPopComponent
              title="Address"
              address={`${currenPanAllInOneData?.result?.address?.line_1 || ''} ${currenPanAllInOneData?.result?.address?.line_2 || ''}  ${currenPanAllInOneData?.result?.address?.city || ''} ${currenPanAllInOneData?.result?.address?.state || ''} ${currenPanAllInOneData?.result?.address?.state || ''} ${currenPanAllInOneData?.result?.address?.zip || ''}`}
            />
          </div>
        </div>
      }
    />
  );
}
