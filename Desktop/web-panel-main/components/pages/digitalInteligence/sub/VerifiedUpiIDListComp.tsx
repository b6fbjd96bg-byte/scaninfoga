import React from 'react';
import { DashboardCard } from '../../dashboard/components/DashboardCard';
import { VerifiedUpiHandles, Verify_UPI_ID_Type } from '@/types/BeFiSc';
import { formatSentence } from '@/components/custom/functions/formatUtils';
import InfoText2 from '@/components/custom/components/InfoText2';
import Image from 'next/image';
import { upiIcons } from '../../BeFiSc/sub/UpiDetails';
import NotFound from '@/components/sub/NotFound';

export default function VerifiedUpiIDListComp({
  data,
}: {
  data: VerifiedUpiHandles[];
}) {
  return data.length > 0 ? (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 2xl:grid-cols-3">
      {data.map((item, index) => (
        <DashboardCard
          key={`${item.upi}-${item.platform}`}
          title={`${item.upi}`}
          titleClassname="text-lg"
          icon={
            <Image
              src={upiIcons.get(item.platform) || '/null.png'}
              width={40}
              height={40}
              alt="icon"
              className="relative -left-2 rounded-full bg-white p-0.5"
            />
          }
          children={
            <div className="">
              <InfoText2 label="Name" value={formatSentence(item.name)} />
            </div>
          }
        />
      ))}
    </div>
  ) : (
    <div>
      <NotFound
        className="h-[30vh] border border-slate-800"
        value="No verified UPI IDs found"
      />
    </div>
  );
}
