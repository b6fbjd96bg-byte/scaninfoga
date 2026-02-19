import { VehicleSearchType } from '@/types/BeFiSc';
import React from 'react';
import { DashboardCard } from '../../dashboard/components/DashboardCard';
import InfoText2 from '@/components/custom/components/InfoText2';
import {
  formatDateTime,
  formatSentence,
} from '@/components/custom/functions/formatUtils';
import CustomBadge from './CustomBadge';
import NotFound from '@/components/sub/NotFound';
import {
  Car,
  User,
  Shield,
  Landmark,
  Receipt,
  Fuel,
  Building2,
} from 'lucide-react';
import { getValue } from './CustomBeFiScCard';

interface VehicleCardProps {
  vehicle: VehicleSearchType;
  type: string;
}

function VehicleCard({ vehicle, type }: VehicleCardProps) {
  const result = vehicle.result;

  return (
    <DashboardCard
      notifytitle={`${type}`}
      notifyStyle="text-emerald-500"
      title={`Vehicle: ${result.registration_number}`}
    >
      {/* Vehicle Overview */}
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <CustomBadge value={result.status} />
        <CustomBadge
          value={result.vehicle_type}
          variantToUse="outline"
          isFormat={false}
        />
        <CustomBadge
          value={result.vehicle_fuel_description}
          variantToUse="outline"
          isFormat={false}
        />
        {result.vehicle_age && (
          <CustomBadge
            value={`${result.vehicle_age} old`}
            variantToUse="outline"
            isFormat={false}
          />
        )}
      </div>

      {/* Owner Details Section */}
      <div className="mb-6 rounded-lg border border-slate-700 bg-slate-800/30 p-4">
        <div className="mb-4 flex items-center gap-2">
          <User className="h-5 w-5 text-emerald-500" />
          <h3 className="text-lg font-semibold text-emerald-500">
            Owner Details
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          <InfoText2
            label="Owner Name"
            value={formatSentence(result.user_name)}
          />
          <InfoText2
            label="Father's Name"
            value={formatSentence(result.father_name)}
          />
          <InfoText2
            label="Mobile"
            value={getValue(result.mobile)}
            valueClassName="text-yellow-500"
          />
          <InfoText2 label="Email" value={getValue(result.email)} />
          <InfoText2
            label="PAN"
            value={getValue(result.pan)}
            valueClassName="text-yellow-500"
          />
          <InfoText2 label="Aadhaar" value={getValue(result.aadhaar)} />
          <InfoText2 label="DL No" value={getValue(result.dl_no)} />
          <InfoText2 label="Voter ID" value={getValue(result.voter_id)} />
          <InfoText2
            label="Owner Number"
            value={getValue(result.vehicle_owner_number)}
          />
          <InfoText2
            label="Owner Type"
            value={formatSentence(result.owner_code_descr)}
          />
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <InfoText2
            label="Present Address"
            value={formatSentence(result.user_present_address)}
          />
          <InfoText2
            label="Permanent Address"
            value={formatSentence(result.user_permanent_address)}
          />
        </div>
      </div>

      {/* Vehicle Details Section */}
      <div className="mb-6 rounded-lg border border-slate-700 bg-slate-800/30 p-4">
        <div className="mb-4 flex items-center gap-2">
          <Car className="h-5 w-5 text-emerald-500" />
          <h3 className="text-lg font-semibold text-emerald-500">
            Vehicle Details
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          <InfoText2
            label="Maker"
            value={formatSentence(result.vehicle_maker_description)}
          />
          <InfoText2
            label="Model"
            value={formatSentence(result.vehicle_make_model)}
          />
          <InfoText2
            label="Class"
            value={formatSentence(result.vehicle_class_description)}
          />
          <InfoText2
            label="Body Type"
            value={formatSentence(result.body_type_description)}
          />
          <InfoText2
            label="Fuel Type"
            value={formatSentence(result.vehicle_fuel_description)}
          />
          <InfoText2
            label="Color"
            value={formatSentence(result.vehicle_color)}
          />
          <InfoText2
            label="Engine Number"
            value={getValue(result.engine_number)}
            valueClassName="text-yellow-500"
          />
          <InfoText2
            label="Chassis Number"
            value={getValue(result.chassis_number)}
            valueClassName="text-yellow-500"
          />
          <InfoText2
            label="Registration Date"
            value={formatDateTime(result.registration_date)}
          />
          <InfoText2
            label="Purchase Date"
            value={formatDateTime(result.purchase_date)}
          />
          <InfoText2
            label="Manufactured Date"
            value={formatDateTime(result.vehicle_manufactured_date)}
          />
          <InfoText2
            label="Registration Type"
            value={formatSentence(result.reg_type_descr)}
          />
          <InfoText2
            label="Cubic Capacity"
            value={
              result.vehicle_cubic_capacity
                ? `${result.vehicle_cubic_capacity} cc`
                : '--'
            }
          />
          <InfoText2
            label="No. of Cylinders"
            value={getValue(result.vehicle_number_of_cylinders)}
          />
          <InfoText2
            label="Seating Capacity"
            value={getValue(result.vehicle_seating_capacity)}
          />
          <InfoText2
            label="Sleeper Capacity"
            value={getValue(result.vehicle_sleeper_capacity)}
          />
          <InfoText2
            label="Unladen Weight"
            value={
              result.vehicle_unladen_weight
                ? `${result.vehicle_unladen_weight} kg`
                : '--'
            }
          />
          <InfoText2
            label="Gross Weight"
            value={
              result.vehicle_gross_weight
                ? `${result.vehicle_gross_weight} kg`
                : '--'
            }
          />
          <InfoText2
            label="Wheelbase"
            value={
              result.vehicle_wheelbase ? `${result.vehicle_wheelbase} mm` : '--'
            }
          />
          <InfoText2
            label="Emission Norms"
            value={formatSentence(result.norms_description)}
          />
          <InfoText2 label="HP" value={getValue(result.vehicle_hp)} />
          <InfoText2
            label="Vehicle Category"
            value={formatSentence(result.vehicle_category)}
          />
          <InfoText2
            label="Fitness Valid Upto"
            value={formatDateTime(result.fit_upto)}
          />
          <InfoText2
            label="Fitness Expired"
            value={
              <CustomBadge
                value={result.vehicle_fitness_expired === 'true' ? 'Yes' : 'No'}
              />
            }
          />
        </div>
      </div>

      {/* Insurance Details Section */}
      {result.insurance && (
        <div className="mb-6 rounded-lg border border-slate-700 bg-slate-800/30 p-4">
          <div className="mb-4 flex items-center gap-2">
            <Shield className="h-5 w-5 text-emerald-500" />
            <h3 className="text-lg font-semibold text-emerald-500">
              Insurance Details
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            <InfoText2
              label="Policy Number"
              value={getValue(result.insurance.policyNumber)}
              valueClassName="text-yellow-500"
            />
            <InfoText2
              label="Company"
              value={formatSentence(result.insurance.company)}
            />
            <InfoText2
              label="Valid From"
              value={formatDateTime(result.insurance.validFrom)}
            />
            <InfoText2
              label="Valid Till"
              value={formatDateTime(result.insurance.validTill)}
            />
            <InfoText2
              label="Insurance Expired"
              value={
                <CustomBadge
                  value={result.insurance_expired === 'true' ? 'Yes' : 'No'}
                />
              }
            />
            <InfoText2
              label="Remaining Validity"
              value={getValue(
                result.insurance.month_year_remaining_for_insurance_exp,
              )}
            />
          </div>
        </div>
      )}

      {/* Financer Details Section */}
      {result.financer && result.financer.financer_name && (
        <div className="mb-6 rounded-lg border border-slate-700 bg-slate-800/30 p-4">
          <div className="mb-4 flex items-center gap-2">
            <Landmark className="h-5 w-5 text-emerald-500" />
            <h3 className="text-lg font-semibold text-emerald-500">
              Financer Details
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            <InfoText2
              label="Financer Name"
              value={formatSentence(result.financer.financer_name)}
            />
            <InfoText2
              label="HP Type"
              value={formatSentence(result.financer.hp_type)}
            />
            <InfoText2
              label="Hypothecation Date"
              value={formatDateTime(result.financer.hypothecation_dt)}
            />
            <InfoText2
              label="State"
              value={formatSentence(result.financer.financer_state)}
            />
            <InfoText2
              label="District"
              value={formatSentence(result.financer.financer_district)}
            />
            <InfoText2
              label="Pincode"
              value={getValue(result.financer.financer_pincode)}
            />
          </div>
          <div className="mt-4">
            <InfoText2
              label="Full Address"
              value={formatSentence(result.financer.financer_full_address)}
            />
          </div>
        </div>
      )}

      {/* Tax Details Section */}
      {result.tax_details && result.tax_details.tax_amt && (
        <div className="mb-6 rounded-lg border border-slate-700 bg-slate-800/30 p-4">
          <div className="mb-4 flex items-center gap-2">
            <Receipt className="h-5 w-5 text-emerald-500" />
            <h3 className="text-lg font-semibold text-emerald-500">
              Tax Details
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            <InfoText2
              label="Tax Amount"
              value={
                result.tax_details.tax_amt
                  ? `₹${result.tax_details.tax_amt}`
                  : '--'
              }
              valueClassName="text-yellow-500"
            />
            <InfoText2
              label="Tax Fine"
              value={
                result.tax_details.tax_fine
                  ? `₹${result.tax_details.tax_fine}`
                  : '--'
              }
            />
            <InfoText2
              label="Tax Mode"
              value={formatSentence(result.tax_details.tax_mode)}
            />
            <InfoText2
              label="Payment Mode"
              value={formatSentence(result.tax_details.payment_mode)}
            />
            <InfoText2
              label="Tax From"
              value={formatDateTime(result.tax_details.tax_from)}
            />
            <InfoText2
              label="Tax Upto"
              value={formatDateTime(result.tax_details.tax_upto)}
            />
            <InfoText2
              label="Receipt Date"
              value={formatDateTime(result.tax_details.rcpt_dt)}
            />
            <InfoText2
              label="Receipt No"
              value={getValue(result.tax_details.rcpt_no)}
            />
            <InfoText2
              label="Collected By"
              value={formatSentence(result.tax_details.collected_by)}
            />
          </div>
        </div>
      )}

      {/* PUCC Details Section */}
      {result.pucc_details && result.pucc_details.pucc_no && (
        <div className="mb-6 rounded-lg border border-slate-700 bg-slate-800/30 p-4">
          <div className="mb-4 flex items-center gap-2">
            <Fuel className="h-5 w-5 text-emerald-500" />
            <h3 className="text-lg font-semibold text-emerald-500">
              PUCC Details
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            <InfoText2
              label="PUCC Number"
              value={getValue(result.pucc_details.pucc_no)}
              valueClassName="text-yellow-500"
            />
            <InfoText2
              label="PUCC From"
              value={formatDateTime(result.pucc_details.pucc_from)}
            />
            <InfoText2
              label="PUCC Upto"
              value={formatDateTime(result.pucc_details.pucc_upto)}
            />
            <InfoText2
              label="Center No"
              value={getValue(result.pucc_details.pucc_centreno)}
            />
          </div>
        </div>
      )}

      {/* Dealer Details Section */}
      {result.dealer_details && result.dealer_details.dealer_name && (
        <div className="mb-6 rounded-lg border border-slate-700 bg-slate-800/30 p-4">
          <div className="mb-4 flex items-center gap-2">
            <Building2 className="h-5 w-5 text-emerald-500" />
            <h3 className="text-lg font-semibold text-emerald-500">
              Dealer Details
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            <InfoText2
              label="Dealer Name"
              value={formatSentence(result.dealer_details.dealer_name)}
            />
            <InfoText2
              label="Dealer Code"
              value={getValue(result.dealer_details.dealer_code)}
            />
            <InfoText2
              label="District"
              value={formatSentence(result.dealer_details.dealer_district)}
            />
            <InfoText2
              label="Pincode"
              value={getValue(result.dealer_details.dealer_pincode)}
            />
          </div>
          <div className="mt-4">
            <InfoText2
              label="Address"
              value={formatSentence(
                [
                  result.dealer_details.dealer_address_line1,
                  result.dealer_details.dealer_address_line2,
                  result.dealer_details.dealer_address_line3,
                ]
                  .filter(Boolean)
                  .join(', '),
              )}
            />
          </div>
        </div>
      )}

      {/* RTO Details Section */}
      <div className="rounded-lg border border-slate-700 bg-slate-800/30 p-4">
        <div className="mb-4 flex items-center gap-2">
          <Building2 className="h-5 w-5 text-emerald-500" />
          <h3 className="text-lg font-semibold text-emerald-500">
            RTO Details
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          <InfoText2
            label="Office Name"
            value={formatSentence(result.office_name)}
          />
          <InfoText2 label="Office Code" value={getValue(result.office_code)} />
          <InfoText2 label="State" value={formatSentence(result.state)} />
          <InfoText2 label="State Code" value={getValue(result.state_code)} />
        </div>
      </div>
    </DashboardCard>
  );
}

export default function IntelligenceAssetsTab({
  vehiclesData,
}: {
  vehiclesData:
    | {
        type: string;
        vehicle_search: VehicleSearchType | null;
        rc_number: string;
      }[]
    | null;
}) {
  if (!vehiclesData || vehiclesData.length === 0) {
    return <NotFound value="No Vehicle Assets Found" />;
  }

  return (
    <div className="flex flex-col space-y-4">
      <span className="pl-1 text-lg font-semibold text-yellow-500">
        Total Vehicles: {vehiclesData.length}
      </span>
      {vehiclesData.map((vehicle, index) =>
        vehicle.vehicle_search ? (
          <VehicleCard
            key={vehicle?.vehicle_search?.result?.registration_number || index}
            vehicle={vehicle?.vehicle_search}
            type={vehicle?.type}
          />
        ) : (
          <DashboardCard
            notifytitle={`${vehicle?.type}`}
            notifyStyle="text-emerald-500"
            title={`Vehicle: ${vehicle?.rc_number}`}
          >
            <div className="pl-2 text-neutral-500">
              No Data Available For This Vehicle
            </div>
          </DashboardCard>
        ),
      )}
    </div>
  );
}
