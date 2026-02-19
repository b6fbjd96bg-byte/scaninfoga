import { EmploymentHistoryType, UanProfileLookupType } from '@/types/BeFiSc';
import React from 'react';

export default function M2EmployeeInfoComp({
  profileLookupData,
  employmentHistoryData,
}: {
  profileLookupData: UanProfileLookupType | null;
  employmentHistoryData: EmploymentHistoryType | null;
}) {
  return <div>{JSON.stringify(profileLookupData)}</div>;
}
