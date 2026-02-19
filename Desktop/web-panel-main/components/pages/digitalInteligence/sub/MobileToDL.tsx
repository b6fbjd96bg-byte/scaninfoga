import { formatKey } from '@/components/custom/functions/formatUtils';
import NotFound from '@/components/sub/NotFound';
import { MobileToDLAdvanceType } from '@/types/BeFiSc';
import React from 'react';
import M2DL from '../../BeFiSc/sub/M2DL';

interface PageProps {
  data: MobileToDLAdvanceType | null;
}

const MobileToDL: React.FC<PageProps> = ({ data }) => {
  return (
    <div className="max-h-[65vh] overflow-auto">
      {data?.responseData && data?.responseData?.length > 0 ? (
        <M2DL mobileToDLAdvance={data} />
      ) : (
        <NotFound value="No DL Found" />
      )}
    </div>
  );
};

export default MobileToDL;
