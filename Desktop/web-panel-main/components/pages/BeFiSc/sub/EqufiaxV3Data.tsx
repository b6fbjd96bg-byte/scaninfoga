import React from 'react';
import InfoText2 from '@/components/custom/components/InfoText2';
import { isValidIndianMobileNumber } from '@/components/custom/functions/checkingUtils';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';
import { EquifaxV3Type } from '@/types/BeFiSc';
import { DashboardCard } from '../../dashboard/components/DashboardCard';
import {
  formatDateTime,
  formatSentence,
} from '@/components/custom/functions/formatUtils';

// Helper function to ensure a value is always an array
const ensureArray = <T,>(value: T | T[] | undefined | null): T[] => {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
};

export default function EqufiaxV3DataComp({
  EquifaxV3Data,
}: {
  EquifaxV3Data: EquifaxV3Type | null;
}) {
  return (
    <div>
      {/* View Full Report Button */}
      {EquifaxV3Data?.result?.htmlUrl && (
        <div className="mb-4 flex min-w-full items-end justify-end">
          <Button
            size="sm"
            className="w-auto max-w-60 gap-2"
            onClick={() =>
              window.open(EquifaxV3Data?.result?.htmlUrl, '_blank')
            }
          >
            <ExternalLink className="h-4 w-4" />
            View Full Report
          </Button>
        </div>
      )}
      <DashboardCard title="">
        <div className="flex flex-col items-center gap-8 py-6 md:flex-row md:items-start">
          {/* Gauge Component */}
          <div className="flex flex-col items-center">
            <div className="relative h-[140px] w-[220px]">
              <svg
                viewBox="0 0 200 120"
                className="h-full w-full"
                style={{ overflow: 'visible' }}
              >
                {/* Background arc */}
                <defs>
                  <linearGradient
                    id="gaugeGradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#ef4444" />
                    <stop offset="25%" stopColor="#f97316" />
                    <stop offset="50%" stopColor="#eab308" />
                    <stop offset="75%" stopColor="#84cc16" />
                    <stop offset="100%" stopColor="#22c55e" />
                  </linearGradient>
                </defs>
                {/* Gauge arc */}
                <path
                  d="M 20 100 A 80 80 0 0 1 180 100"
                  fill="none"
                  stroke="url(#gaugeGradient)"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                {/* Needle */}
                {(() => {
                  const score = parseInt(
                    EquifaxV3Data?.result?.cibilData?.GetCustomerAssetsResponse
                      ?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport
                      ?.Borrower?.CreditScore?.riskScore || '0',
                  );
                  const minScore = 300;
                  const maxScore = 900;
                  const clampedScore = Math.max(
                    minScore,
                    Math.min(maxScore, score),
                  );
                  const percentage =
                    (clampedScore - minScore) / (maxScore - minScore);
                  const angle = 180 - percentage * 180;
                  const radians = (angle * Math.PI) / 180;
                  const needleLength = 60;
                  const centerX = 100;
                  const centerY = 100;
                  const needleX = centerX + needleLength * Math.cos(radians);
                  const needleY = centerY - needleLength * Math.sin(radians);

                  return (
                    <g>
                      <line
                        x1={centerX}
                        y1={centerY}
                        x2={needleX}
                        y2={needleY}
                        stroke="#1e293b"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <circle cx={centerX} cy={centerY} r="6" fill="#1e293b" />
                    </g>
                  );
                })()}
              </svg>
              {/* Score labels */}
              <div className="absolute bottom-0 left-0 text-sm text-gray-400">
                300
              </div>
              <div className="absolute bottom-0 right-0 text-sm text-gray-400">
                900
              </div>
            </div>
            {/* Score value */}
            <div className="mt-2 text-4xl font-bold text-slate-700">
              {EquifaxV3Data?.result?.cibilData?.GetCustomerAssetsResponse
                ?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport
                ?.Borrower?.CreditScore?.riskScore || 'N/A'}
            </div>
          </div>

          {/* Info Section */}
          <div className="flex flex-1 flex-col gap-2">
            <h2 className="text-2xl font-bold text-white">
              Hello,{' '}
              <span className="uppercase">
                {formatSentence(
                  (EquifaxV3Data?.result?.cibilData?.GetCustomerAssetsResponse
                    ?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport
                    ?.Borrower?.BorrowerName?.Name?.Forename || '') +
                    ' ' +
                    (EquifaxV3Data?.result?.cibilData?.GetCustomerAssetsResponse
                      ?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport
                      ?.Borrower?.BorrowerName?.Name?.Surname || ''),
                )}
              </span>
            </h2>
            <p className="text-lg text-white">
              Your CIBIL Score is{' '}
              <span className="font-bold">
                {EquifaxV3Data?.result?.cibilData?.GetCustomerAssetsResponse
                  ?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport
                  ?.Borrower?.CreditScore?.riskScore || 'N/A'}
              </span>{' '}
              as of Date :{' '}
              <span className="font-bold">
                {EquifaxV3Data?.datetime
                  ? new Date(EquifaxV3Data.datetime).toLocaleDateString('en-IN')
                  : 'N/A'}
              </span>
            </p>
            <p className="text-base text-gray-400">
              CIBIL Score is a 3 digit numeric summary of your credit history &
              ranges from 300 to 900.
            </p>
          </div>
        </div>
      </DashboardCard>

      {/* Personal Details Card */}
      <DashboardCard title="Personal Details" className="mt-4">
        <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <InfoText2
            label="Name"
            value={formatSentence(
              (EquifaxV3Data?.result?.cibilData?.GetCustomerAssetsResponse
                ?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport
                ?.Borrower?.BorrowerName?.Name?.Forename || '') +
                ' ' +
                (EquifaxV3Data?.result?.cibilData?.GetCustomerAssetsResponse
                  ?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport
                  ?.Borrower?.BorrowerName?.Name?.Surname || ''),
            )}
          />
          <InfoText2
            label="Date Of Birth"
            value={formatDateTime(
              EquifaxV3Data?.result?.cibilData?.GetCustomerAssetsResponse
                ?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport
                ?.Borrower?.Birth?.date || '--',
            )}
          />
          <InfoText2
            label="Gender"
            value={formatSentence(
              EquifaxV3Data?.result?.cibilData?.GetCustomerAssetsResponse
                ?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport
                ?.Borrower?.Gender,
            )}
          />
        </div>
      </DashboardCard>

      {/* Identification Details Card */}
      <DashboardCard title="Identification Details" className="mt-4">
        <div className="scrollbar-custom mt-4 overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="pb-3 text-left text-sm font-medium text-gray-400">
                  Identification Type
                </th>
                <th className="pb-3 text-left text-sm font-medium text-gray-400">
                  ID Number
                </th>
                <th className="pb-3 text-left text-sm font-medium text-gray-400">
                  Issue Date
                </th>
                <th className="pb-3 text-left text-sm font-medium text-gray-400">
                  Expiry Date
                </th>
              </tr>
            </thead>
            <tbody>
              {(() => {
                const identifiers = ensureArray(
                  EquifaxV3Data?.result?.cibilData?.GetCustomerAssetsResponse
                    ?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport
                    ?.Borrower?.IdentifierPartition?.Identifier,
                );
                return identifiers.length > 0 ? (
                  identifiers.map((identifier, index) => (
                    <tr key={index} className="border-b border-slate-700/50">
                      <td className="py-3 text-base font-medium text-white">
                        {identifier?.ID?.IdentifierName?.toUpperCase() || '--'}
                      </td>
                      <td className="py-3 text-base font-medium text-yellow-500">
                        {identifier?.ID?.Id?.toUpperCase() || '--'}
                      </td>
                      <td className="py-3 text-base font-medium text-white">
                        -
                      </td>
                      <td className="py-3 text-base font-medium text-white">
                        -
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="py-3 text-center text-gray-400">
                      No identification details available
                    </td>
                  </tr>
                );
              })()}
            </tbody>
          </table>
        </div>
      </DashboardCard>

      {/* Address Details Card */}
      <DashboardCard title="Address Details" className="mt-4">
        <div className="scrollbar-custom mt-4 overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="pb-3 text-left text-sm font-medium text-gray-400">
                  Address
                </th>
                <th className="pb-3 text-left text-sm font-medium text-gray-400">
                  Category
                </th>
                <th className="pb-3 text-left text-sm font-medium text-gray-400">
                  Residence Code
                </th>
                <th className="pb-3 text-left text-sm font-medium text-gray-400">
                  Date Reported
                </th>
              </tr>
            </thead>
            <tbody>
              {(() => {
                const rawAddresses =
                  EquifaxV3Data?.result?.cibilData?.GetCustomerAssetsResponse
                    ?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport
                    ?.Borrower?.BorrowerAddress;
                // Ensure addresses is always an array
                const addressList = Array.isArray(rawAddresses)
                  ? rawAddresses
                  : rawAddresses
                    ? [rawAddresses]
                    : [];
                // Filter out duplicate addresses by postal code only
                const seenPincodes = new Set<string>();
                const addresses = addressList.filter((address) => {
                  const pincode = address?.CreditAddress?.PostalCode || '';
                  if (!pincode || seenPincodes.has(pincode)) {
                    return false;
                  }
                  seenPincodes.add(pincode);
                  return true;
                });
                return addresses.length > 0 ? (
                  addresses.map((address, index) => (
                    <tr key={index} className="border-b border-slate-700/50">
                      <td className="py-3 pr-4 text-base font-medium text-white">
                        {formatSentence(
                          [
                            address?.CreditAddress?.StreetAddress,
                            address?.CreditAddress?.City,
                            address?.CreditAddress?.Region,
                            address?.CreditAddress?.PostalCode,
                          ]
                            .filter(Boolean)
                            .join(' '),
                        )}
                      </td>
                      <td className="py-3 text-base font-medium text-white">
                        {formatSentence(
                          address?.CreditAddress?.AddressType ||
                            address?.Origin?.description,
                        )}
                      </td>
                      <td className="py-3 text-base font-medium text-white">
                        {formatSentence(address?.Ownership?.description)}
                      </td>
                      <td className="py-3 text-base font-medium text-white">
                        {formatDateTime(address?.dateReported) || '--'}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="py-3 text-center text-gray-400">
                      No address details available
                    </td>
                  </tr>
                );
              })()}
            </tbody>
          </table>
        </div>
      </DashboardCard>

      {/* Contact Details Card */}
      <DashboardCard title="Contact Details" className="mt-4">
        <div className="scrollbar-custom mt-4 overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="pb-3 text-left text-sm font-medium text-gray-400">
                  Telephone Number Type
                </th>
                <th className="pb-3 text-left text-sm font-medium text-gray-400">
                  Telephone Number
                </th>
                <th className="pb-3 text-left text-sm font-medium text-gray-400">
                  Telephone Extension
                </th>
              </tr>
            </thead>
            <tbody>
              {(() => {
                const rawPhones =
                  EquifaxV3Data?.result?.cibilData?.GetCustomerAssetsResponse
                    ?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport
                    ?.Borrower?.BorrowerTelephone;
                // Ensure phones is always an array
                const phones = Array.isArray(rawPhones)
                  ? rawPhones
                  : rawPhones
                    ? [rawPhones]
                    : [];
                const seenNumbers = new Set<string>();
                const uniquePhones = phones.filter((phone) => {
                  const fixedNumber = isValidIndianMobileNumber(
                    phone?.PhoneNumber?.Number,
                  ).fixedNumber;
                  if (!fixedNumber || seenNumbers.has(fixedNumber)) {
                    return false;
                  }
                  seenNumbers.add(fixedNumber);
                  return true;
                });
                return uniquePhones.length > 0 ? (
                  uniquePhones.map((phone, index) => (
                    <tr key={index} className="border-b border-slate-700/50">
                      <td className="py-3 text-base font-medium text-white">
                        {formatSentence(phone?.PhoneType?.description) ||
                          'Mobile Phone'}
                      </td>
                      <td className="py-3 text-base font-medium text-yellow-500">
                        {isValidIndianMobileNumber(phone?.PhoneNumber?.Number)
                          .fixedNumber || '--'}
                      </td>
                      <td className="py-3 text-base font-medium text-white">
                        {phone?.PhoneNumber?.SerialNumber || '-'}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={3} className="py-3 text-center text-gray-400">
                      No contact details available
                    </td>
                  </tr>
                );
              })()}
            </tbody>
          </table>
        </div>
      </DashboardCard>

      {/* Email Details Card */}
      <DashboardCard title="Email Details" className="mt-4">
        <div className="mt-4">
          {(() => {
            const rawEmails =
              EquifaxV3Data?.result?.cibilData?.GetCustomerAssetsResponse
                ?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport
                ?.Borrower?.EmailAddress;
            // Ensure emails is always an array
            const emails = Array.isArray(rawEmails)
              ? rawEmails
              : rawEmails
                ? [rawEmails]
                : [];
            const seenEmails = new Set<string>();
            const uniqueEmails = emails.filter((email) => {
              const emailLower = email?.Email?.toLowerCase();
              if (!emailLower || seenEmails.has(emailLower)) {
                return false;
              }
              seenEmails.add(emailLower);
              return true;
            });
            return uniqueEmails.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                {uniqueEmails.map((email, index) => (
                  <InfoText2
                    key={index}
                    label={`Email ${index + 1}`}
                    value={email?.Email?.toLowerCase() || '--'}
                    valueClassName="text-yellow-500"
                  />
                ))}
              </div>
            ) : (
              <p className="text-base text-gray-400">
                No Contact Information Reported
              </p>
            );
          })()}
        </div>
      </DashboardCard>

      {/* Employment Details Card */}
      <DashboardCard title="Employment Details" className="mt-4">
        <div className="mt-4">
          {EquifaxV3Data?.result?.cibilData?.GetCustomerAssetsResponse
            ?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport?.Borrower
            ?.Employer ? (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4">
                <InfoText2
                  label="Account Type"
                  value={
                    EquifaxV3Data?.result?.cibilData?.GetCustomerAssetsResponse
                      ?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport
                      ?.Borrower?.Employer?.account || '--'
                  }
                />
                <InfoText2
                  label="Date Reported"
                  value={
                    EquifaxV3Data?.result?.cibilData?.GetCustomerAssetsResponse
                      ?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport
                      ?.Borrower?.Employer?.dateReported || '--'
                  }
                />
                <InfoText2
                  label="Occupation"
                  value={formatSentence(
                    EquifaxV3Data?.result?.cibilData?.GetCustomerAssetsResponse
                      ?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport
                      ?.Borrower?.Employer?.OccupationCode?.description,
                  )}
                />
                <InfoText2
                  label="Income"
                  value={
                    EquifaxV3Data?.result?.cibilData?.GetCustomerAssetsResponse
                      ?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport
                      ?.Borrower?.Employer?.income
                      ? `₹${Number(EquifaxV3Data?.result?.cibilData?.GetCustomerAssetsResponse?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport?.Borrower?.Employer?.income).toLocaleString('en-IN')}`
                      : '--'
                  }
                  valueClassName="text-yellow-500"
                />
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <InfoText2
                  label="Monthly / Annual Income Indicator"
                  value={formatSentence(
                    EquifaxV3Data?.result?.cibilData?.GetCustomerAssetsResponse
                      ?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport
                      ?.Borrower?.Employer?.IncomeFreqIndicator?.description,
                  )}
                />
                <InfoText2
                  label="Net / Gross Income Indicator"
                  value={formatSentence(
                    EquifaxV3Data?.result?.cibilData?.GetCustomerAssetsResponse
                      ?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport
                      ?.Borrower?.Employer?.NetGrossIndicator?.description,
                  )}
                />
              </div>
            </div>
          ) : (
            <p className="text-base text-gray-400">
              No employment details available
            </p>
          )}
        </div>
      </DashboardCard>

      {/* All Accounts Card */}
      <DashboardCard title="All Accounts" className="mt-4">
        {/* Open Accounts Section */}
        <div className="mt-4">
          <div className="mb-4 flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-green-500"></span>
            <span className="text-lg font-semibold text-green-500">
              OPEN ACCOUNTS
            </span>
          </div>

          {ensureArray(
            EquifaxV3Data?.result?.cibilData?.GetCustomerAssetsResponse
              ?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport
              ?.TradeLinePartition,
          ).filter((trade) => {
            const symbol = trade?.Tradeline?.OpenClosed?.symbol;
            const description =
              trade?.Tradeline?.OpenClosed?.description?.toLowerCase() || '';
            // Consider as Open if: symbol is 'O', description includes 'open',
            // OR symbol is empty/undefined (not explicitly closed)
            return (
              symbol === 'O' ||
              description.includes('open') ||
              (!symbol && symbol !== 'C' && !description.includes('closed'))
            );
          }).length > 0 ? (
            ensureArray(
              EquifaxV3Data?.result?.cibilData?.GetCustomerAssetsResponse
                ?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport
                ?.TradeLinePartition,
            )
              .filter((trade) => {
                const symbol = trade?.Tradeline?.OpenClosed?.symbol;
                const description =
                  trade?.Tradeline?.OpenClosed?.description?.toLowerCase() ||
                  '';
                return (
                  symbol === 'O' ||
                  description.includes('open') ||
                  (!symbol && symbol !== 'C' && !description.includes('closed'))
                );
              })
              .map((trade, index) => (
                <div
                  key={index}
                  className="mb-6 rounded-lg border border-slate-700 bg-slate-800/30 p-4"
                >
                  {/* Account Header */}
                  <div className="mb-4 grid grid-cols-2 gap-4 border-b border-slate-700 pb-4 md:grid-cols-4">
                    <InfoText2
                      label="Member Name"
                      value={formatSentence(trade?.Tradeline?.creditorName)}
                    />
                    <InfoText2
                      label="Account Type"
                      value={formatSentence(
                        trade?.Tradeline?.GrantedTrade?.AccountType
                          ?.description || trade?.accountTypeDescription,
                      )}
                    />
                    <InfoText2
                      label="Account Number"
                      value={trade?.Tradeline?.accountNumber || '--'}
                      valueClassName="text-yellow-500"
                    />
                    <InfoText2
                      label="Ownership"
                      value={formatSentence(
                        trade?.Tradeline?.AccountDesignator?.description,
                      )}
                    />
                  </div>

                  {/* Account Details */}
                  <div className="mb-4">
                    <h4 className="mb-3 text-sm font-semibold text-gray-400">
                      ACCOUNT DETAILS
                    </h4>
                    <div className="space-y-2">
                      <div className="flex justify-between border-b border-slate-700/50 py-2">
                        <span className="text-white">Credit Limit</span>
                        <span className="text-white">
                          {trade?.Tradeline?.GrantedTrade?.CreditLimit
                            ? `₹${Number(trade?.Tradeline?.GrantedTrade?.CreditLimit).toLocaleString('en-IN')}`
                            : '-'}
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-slate-700/50 py-2">
                        <span className="text-white">Sanctioned Amount</span>
                        <span className="text-white">
                          {trade?.Tradeline?.highBalance
                            ? `₹${Number(trade?.Tradeline?.highBalance).toLocaleString('en-IN')}`
                            : '-'}
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-slate-700/50 py-2">
                        <span className="text-white">Current Balance</span>
                        <span className="text-white">
                          {trade?.Tradeline?.currentBalance
                            ? `₹${Number(trade?.Tradeline?.currentBalance).toLocaleString('en-IN')}`
                            : '-'}
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-slate-700/50 py-2">
                        <span className="text-white">Cash Limit</span>
                        <span className="text-white">
                          {trade?.Tradeline?.GrantedTrade?.CashLimit
                            ? `₹${Number(trade?.Tradeline?.GrantedTrade?.CashLimit).toLocaleString('en-IN')}`
                            : '-'}
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-slate-700/50 py-2">
                        <span className="text-white">Amount Overdue</span>
                        <span className="text-white">
                          {trade?.Tradeline?.GrantedTrade?.amountPastDue
                            ? `₹${Number(trade?.Tradeline?.GrantedTrade?.amountPastDue).toLocaleString('en-IN')}`
                            : '₹0'}
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-slate-700/50 py-2">
                        <span className="text-white">Rate of Interest</span>
                        <span className="text-white">
                          {trade?.Tradeline?.GrantedTrade?.interestRate
                            ? `${trade?.Tradeline?.GrantedTrade?.interestRate}%`
                            : '-'}
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-slate-700/50 py-2">
                        <span className="text-white">Repayment Tenure</span>
                        <span className="text-white">
                          {trade?.Tradeline?.GrantedTrade?.termMonths || '-'}
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-slate-700/50 py-2">
                        <span className="text-white">EMI Amount</span>
                        <span className="text-white">
                          {trade?.Tradeline?.GrantedTrade?.EMIAmount
                            ? `₹${Number(trade?.Tradeline?.GrantedTrade?.EMIAmount).toLocaleString('en-IN')}`
                            : '-'}
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-slate-700/50 py-2">
                        <span className="text-white">Payment Frequency</span>
                        <span className="text-white">
                          {formatSentence(
                            trade?.Tradeline?.GrantedTrade?.PaymentFrequency
                              ?.description,
                          )}
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-slate-700/50 py-2">
                        <span className="text-white">
                          Actual Payment Amount
                        </span>
                        <span className="text-white">
                          {trade?.Tradeline?.GrantedTrade?.actualPaymentAmount
                            ? `₹${Number(trade?.Tradeline?.GrantedTrade?.actualPaymentAmount).toLocaleString('en-IN')}`
                            : '-'}
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-slate-700/50 py-2">
                        <span className="text-white">
                          Date Opened / Disbursed
                        </span>
                        <span className="text-white">
                          {trade?.Tradeline?.dateOpened || '-'}
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-slate-700/50 py-2">
                        <span className="text-white">Date Closed</span>
                        <span className="text-white">
                          {trade?.Tradeline?.dateAccountStatus || '-'}
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-slate-700/50 py-2">
                        <span className="text-white">Date of Last Payment</span>
                        <span className="text-white">
                          {trade?.Tradeline?.GrantedTrade?.dateLastPayment ||
                            '-'}
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-slate-700/50 py-2">
                        <span className="text-white">
                          Date Reported And Certified
                        </span>
                        <span className="text-white">
                          {trade?.Tradeline?.dateReported || '-'}
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-slate-700/50 py-2">
                        <span className="text-white">Value of Collateral</span>
                        <span className="text-white">
                          {trade?.Tradeline?.GrantedTrade?.collateral
                            ? `₹${Number(trade?.Tradeline?.GrantedTrade?.collateral).toLocaleString('en-IN')}`
                            : '-'}
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-slate-700/50 py-2">
                        <span className="text-white">Type of Collateral</span>
                        <span className="text-white">
                          {formatSentence(
                            trade?.Tradeline?.GrantedTrade?.CollateralType
                              ?.description,
                          )}
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-slate-700/50 py-2">
                        <span className="text-white">
                          Suit - Filed / Wilful Default
                        </span>
                        <span className="text-white">
                          {formatSentence(
                            trade?.Tradeline?.DisputeFlag?.description,
                          )}
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-slate-700/50 py-2">
                        <span className="text-white">
                          Credit Facility Status
                        </span>
                        <span className="text-white">
                          {formatSentence(
                            trade?.Tradeline?.AccountCondition?.description,
                          )}
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-slate-700/50 py-2">
                        <span className="text-white">
                          Written-off Amount (Total)
                        </span>
                        <span className="text-white">
                          {trade?.Tradeline?.writtenOffAmtTotal
                            ? `₹${Number(trade?.Tradeline?.writtenOffAmtTotal).toLocaleString('en-IN')}`
                            : '-'}
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-slate-700/50 py-2">
                        <span className="text-white">
                          Written-off Amount (Principal)
                        </span>
                        <span className="text-white">
                          {trade?.Tradeline?.writtenOffPrincipal
                            ? `₹${Number(trade?.Tradeline?.writtenOffPrincipal).toLocaleString('en-IN')}`
                            : '-'}
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-slate-700/50 py-2">
                        <span className="text-white">Settlement Amount</span>
                        <span className="text-white">
                          {trade?.Tradeline?.settlementAmount
                            ? `₹${Number(trade?.Tradeline?.settlementAmount).toLocaleString('en-IN')}`
                            : '-'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Payment Status */}
                  {trade?.Tradeline?.GrantedTrade?.PayStatusHistory && (
                    <div className="mt-4">
                      <h4 className="mb-3 text-sm font-semibold text-gray-400">
                        PAYMENT STATUS
                      </h4>
                      <div className="mb-4 grid grid-cols-2 gap-4">
                        <InfoText2
                          label="Payment Start Date"
                          value={
                            trade?.Tradeline?.GrantedTrade?.PayStatusHistory
                              ?.startDate || '--'
                          }
                        />
                        <InfoText2
                          label="Payment End Date"
                          value={
                            trade?.Tradeline?.GrantedTrade?.PayStatusHistory
                              ?.endDate || '--'
                          }
                        />
                      </div>

                      {/* Payment History Table */}
                      {trade?.Tradeline?.GrantedTrade?.PayStatusHistory
                        ?.MonthlyPayStatus &&
                        trade?.Tradeline?.GrantedTrade?.PayStatusHistory
                          ?.MonthlyPayStatus.length > 0 && (
                          <div className="scrollbar-custom overflow-x-auto">
                            <p className="mb-2 text-sm text-gray-400">
                              Payment History
                            </p>
                            <table className="w-full text-sm">
                              <thead>
                                <tr className="border-b border-slate-700">
                                  <th className="px-2 py-1 text-left text-gray-400">
                                    Year
                                  </th>
                                  {[
                                    'Dec',
                                    'Nov',
                                    'Oct',
                                    'Sep',
                                    'Aug',
                                    'Jul',
                                    'Jun',
                                    'May',
                                    'Apr',
                                    'Mar',
                                    'Feb',
                                    'Jan',
                                  ].map((month) => (
                                    <th
                                      key={month}
                                      className="px-2 py-1 text-center text-gray-400"
                                    >
                                      {month}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {(() => {
                                  const paymentsByYear: {
                                    [year: string]: {
                                      [month: string]: string;
                                    };
                                  } = {};
                                  trade?.Tradeline?.GrantedTrade?.PayStatusHistory?.MonthlyPayStatus?.forEach(
                                    (payment: {
                                      date: string;
                                      status: string;
                                    }) => {
                                      if (payment?.date) {
                                        const [year, month] =
                                          payment.date.split('-');
                                        if (!paymentsByYear[year]) {
                                          paymentsByYear[year] = {};
                                        }
                                        paymentsByYear[year][month] =
                                          payment.status;
                                      }
                                    },
                                  );
                                  return Object.keys(paymentsByYear)
                                    .sort()
                                    .reverse()
                                    .map((year) => (
                                      <tr
                                        key={year}
                                        className="border-b border-slate-700/50"
                                      >
                                        <td className="px-2 py-1 text-white">
                                          {year}
                                        </td>
                                        {[
                                          '12',
                                          '11',
                                          '10',
                                          '09',
                                          '08',
                                          '07',
                                          '06',
                                          '05',
                                          '04',
                                          '03',
                                          '02',
                                          '01',
                                        ].map((month) => (
                                          <td
                                            key={month}
                                            className="px-2 py-1 text-center text-white"
                                          >
                                            {paymentsByYear[year][month] || ''}
                                          </td>
                                        ))}
                                      </tr>
                                    ));
                                })()}
                              </tbody>
                            </table>
                            <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-gray-400 md:grid-cols-3">
                              <span>STD: Standard</span>
                              <span>SMA: Special Mention Account</span>
                              <span>SUB: Substandard</span>
                              <span>DBT: Doubtful</span>
                              <span>LSS: Loss</span>
                              <span>###: Number of days past due</span>
                              <span>XXX: Not Reported</span>
                            </div>
                          </div>
                        )}
                    </div>
                  )}
                </div>
              ))
          ) : (
            <p className="text-base text-gray-400">
              No Account Information Reported
            </p>
          )}
        </div>

        {/* Closed Accounts Section */}
        <div className="mt-6">
          <div className="mb-4 flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-red-500"></span>
            <span className="text-lg font-semibold text-red-500">
              CLOSED ACCOUNTS
            </span>
          </div>

          {ensureArray(
            EquifaxV3Data?.result?.cibilData?.GetCustomerAssetsResponse
              ?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport
              ?.TradeLinePartition,
          ).filter(
            (trade) =>
              trade?.Tradeline?.OpenClosed?.symbol === 'C' ||
              trade?.Tradeline?.OpenClosed?.description
                ?.toLowerCase()
                .includes('closed'),
          ).length > 0 ? (
            ensureArray(
              EquifaxV3Data?.result?.cibilData?.GetCustomerAssetsResponse
                ?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport
                ?.TradeLinePartition,
            )
              .filter(
                (trade) =>
                  trade?.Tradeline?.OpenClosed?.symbol === 'C' ||
                  trade?.Tradeline?.OpenClosed?.description
                    ?.toLowerCase()
                    .includes('closed'),
              )
              .map((trade, index) => (
                <div
                  key={index}
                  className="mb-6 rounded-lg border border-slate-700 bg-slate-800/30 p-4"
                >
                  {/* Account Header */}
                  <div className="mb-4 grid grid-cols-2 gap-4 border-b border-slate-700 pb-4 md:grid-cols-4">
                    <InfoText2
                      label="Member Name"
                      value={formatSentence(trade?.Tradeline?.creditorName)}
                    />
                    <InfoText2
                      label="Account Type"
                      value={formatSentence(
                        trade?.Tradeline?.GrantedTrade?.AccountType
                          ?.description || trade?.accountTypeDescription,
                      )}
                    />
                    <InfoText2
                      label="Account Number"
                      value={trade?.Tradeline?.accountNumber || '--'}
                      valueClassName="text-yellow-500"
                    />
                    <InfoText2
                      label="Ownership"
                      value={formatSentence(
                        trade?.Tradeline?.AccountDesignator?.description,
                      )}
                    />
                  </div>

                  {/* Account Details - Same structure as Open Accounts */}
                  <div className="mb-4">
                    <h4 className="mb-3 text-sm font-semibold text-gray-400">
                      ACCOUNT DETAILS
                    </h4>
                    <div className="space-y-2">
                      <div className="flex justify-between border-b border-slate-700/50 py-2">
                        <span className="text-white">Credit Limit</span>
                        <span className="text-white">
                          {trade?.Tradeline?.GrantedTrade?.CreditLimit
                            ? `₹${Number(trade?.Tradeline?.GrantedTrade?.CreditLimit).toLocaleString('en-IN')}`
                            : '-'}
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-slate-700/50 py-2">
                        <span className="text-white">Sanctioned Amount</span>
                        <span className="text-white">
                          {trade?.Tradeline?.highBalance
                            ? `₹${Number(trade?.Tradeline?.highBalance).toLocaleString('en-IN')}`
                            : '-'}
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-slate-700/50 py-2">
                        <span className="text-white">Current Balance</span>
                        <span className="text-white">
                          {trade?.Tradeline?.currentBalance
                            ? `₹${Number(trade?.Tradeline?.currentBalance).toLocaleString('en-IN')}`
                            : '-'}
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-slate-700/50 py-2">
                        <span className="text-white">Date Closed</span>
                        <span className="text-white">
                          {trade?.Tradeline?.dateAccountStatus || '-'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
          ) : (
            <p className="text-base text-gray-400">
              No Account Information Reported
            </p>
          )}
        </div>
      </DashboardCard>

      {/* Enquiry Details Card */}
      <DashboardCard title="Enquiry Details" className="mt-4">
        <p className="mb-4 text-sm text-gray-400">
          (e) Indicates the value provided by bank when you applied for a credit
          facility.
        </p>
        <div className="scrollbar-custom overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="pb-3 text-left text-sm font-medium text-gray-400">
                  Member Name
                </th>
                <th className="pb-3 text-left text-sm font-medium text-gray-400">
                  Date Of Enquiry
                </th>
                <th className="pb-3 text-left text-sm font-medium text-gray-400">
                  Enquiry Purpose
                </th>
              </tr>
            </thead>
            <tbody>
              {ensureArray(
                EquifaxV3Data?.result?.cibilData?.GetCustomerAssetsResponse
                  ?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport
                  ?.InquiryPartition,
              ).length > 0 ? (
                ensureArray(
                  EquifaxV3Data?.result?.cibilData?.GetCustomerAssetsResponse
                    ?.GetCustomerAssetsSuccess?.Asset?.TrueLinkCreditReport
                    ?.InquiryPartition,
                ).map((inquiry, index) => (
                  <tr key={index} className="border-b border-slate-700/50">
                    <td className="py-3 text-base font-medium text-white">
                      {formatSentence(inquiry?.Inquiry?.subscriberName)}
                    </td>
                    <td className="py-3 text-base font-medium text-white">
                      {formatDateTime(inquiry?.Inquiry?.inquiryDate || '--')}
                    </td>
                    <td className="py-3 text-base font-medium text-white">
                      {formatSentence(
                        inquiry?.Inquiry?.IndustryCode?.description,
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} className="py-3 text-center text-gray-400">
                    No enquiry details available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </DashboardCard>
    </div>
  );
}
