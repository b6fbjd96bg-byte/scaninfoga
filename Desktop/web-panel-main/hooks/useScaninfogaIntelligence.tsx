import {
  getBefiscAcDtlsFromMobNo,
  getBefiscDLAdvanceData,
  getBefiscEmplymentHistoryData,
  getBefiscEquifaxV3Data,
  getBefiscPanAllInOneData,
  getBefiscPanFromAadhaar,
  getBefiscProfileAdvance,
  getBefiscProfileLookUPData,
  getBefiScSingleUpiData,
  getBefiscUpi,
  getVerifiedUpiHandles,
} from '@/actions/BefiScActions';
import {
  getBefiscUser,
  getDocumentFromBreach,
  getOtherRawAddressesWithDifferentPincode,
  getOtherRawEmails,
  getOtherRawPhoneNumbers,
} from '@/components/custom/functions/befiscUtils';
import { isValidIndianMobileNumber } from '@/components/custom/functions/checkingUtils';
import {
  cleanToCompare,
  formatSentence,
  numberToIndianRuppe,
} from '@/components/custom/functions/formatUtils';
import { get, getClientInfo, post } from '@/lib/api';
import { AddressTracingType } from '@/types/addressTrace';
import {
  EmploymentHistoryType,
  EquifaxV3Type,
  EsicDetailsType,
  GstTurnoverType,
  GstVerificationAdvanceType,
  Mobile360Type,
  MobileToAccountNumberType,
  MobileToDLAdvanceType,
  PanAllInOneType,
  ProfileAdvanceType,
  SingleUpiRes,
  UanProfileLookupType,
  UPIType,
  VehicleSearchType,
  VerifiedUpiHandles,
  VerifyUdyamType,
} from '@/types/BeFiSc';
import { BreachInfoType } from '@/types/BreachInfo';
import { CountScanType } from '@/types/countRequest';
import { DarkWebType, ObjectArrayLeakType } from '@/types/dark-web';
import { GhuntData } from '@/types/ghunt';
import { HoleheType } from '@/types/holhe';
import { HudsonEmailType } from '@/types/hudson';
import { HunterFindType, HunterVerifyType } from '@/types/hunter';
import { JobSeekerType, LeakHunterType } from '@/types/LeakHunter';
import { OlaGeoApiType } from '@/types/ola-geo-api';
import { PayWorldType } from '@/types/payworld';
import { RapidSearchAPIType } from '@/types/rapidAPI';
import { AxiosError } from 'axios';
import {
  createContext,
  useContext,
  ReactNode,
  useState,
  useEffect,
  JSX,
  useRef,
  useMemo,
  useCallback,
} from 'react';
import { toast } from 'sonner';

// Type definitions
export type HudsonDataItem = {
  value: string;
  type: string;
  data: HudsonEmailType | null;
};

export type BreachInfoItem = {
  value: string;
  type: string;
  data: BreachInfoType | null;
};

export type HunterVerifyItem = {
  value: string;
  type: string;
  data: HunterVerifyType | null;
};

export type HunterFindItem = {
  value: string;
  type: string;
  data: HunterFindType | null;
};

export type LeakHunterItem = {
  value: string;
  type: string;
  data: LeakHunterType | null;
};

export type JobSeekerItem = {
  value: string;
  type: string;
  data: JobSeekerType | null;
};

export type HoleheItem = {
  value: string;
  type: string;
  data: HoleheType | null;
};

export type DarkWebItem = {
  value: string;
  type: string;
  data: DarkWebType | null;
};

export type ObjectArrayLeakItem = {
  value: string;
  type: string;
  data: ObjectArrayLeakType | null;
};

export type VehicleDataItem = {
  type: string;
  vehicle_search: VehicleSearchType | null;
  rc_number: string;
};

export type OtherAddressOlaItem = {
  addressData: {
    type: string;
    date_of_reporting: string;
    detailed_address: string;
  };
  olaData: OlaGeoApiType | null;
};

export type RapidApiItem = {
  value: string;
  type: string;
  data: RapidSearchAPIType | null;
};

export type DeepSearchDetails = {
  name: string;
  panAllInOneData: PanAllInOneType | null;
  aadhaarNumber: string | null;
  panNumber: string | null;
  primaryNumber: string | null;
};

export type AlternateNumberItem = {
  number: string;
  type: string;
  verifedUpiList: VerifiedUpiHandles[] | null;
};
export type AlternateEmailItem = {
  email: string;
  type: string;
};
export type AlternateAddressItem = {
  type: string;
  date_of_reporting: string;
  detailed_address: string;
};

export type DeviceDetailsType = {
  topLogins: string[];
  topPasswords: string[];
  infected_Credentials: string;
  alert: 'Alert' | 'No Alert';
  ip: string;
  computerName: string;
  OS: string;
  dateCompromised: string;
  deviceLogo: 'window' | 'mac' | 'android' | null;
  totalIP: string[];
  totalPassword: string[];
  totalEmail: string[];
  securityScore: number;
  totalBreachFields: number;
};

export type OverviewDataItem = {
  title: string;
  value: string | number;
  titleClassname: string;
  valueClassname: string;
  loading?: boolean;
};

export interface SocketContextType {
  // Loading states
  isLoading: boolean;
  isRealtime: boolean;
  upiDetailsLoading: boolean;
  olaGeoApiLoading: boolean;
  otherAddressOlaLoading: boolean;
  breachInfoLoading: boolean;
  ghuntMultipleLoading: boolean;
  _1tabLoading: boolean;
  _2tabLoading: boolean;

  // Deep search popup state
  showDeepSearchPopup: boolean;
  setShowDeepSearchPopup: React.Dispatch<React.SetStateAction<boolean>>;
  handleDeepSearch: (name: string) => Promise<void>;
  handleDeepSearchConfirm: (
    confirmedName: string,
    details: DeepSearchDetails | null,
  ) => Promise<void>;
  deepSearchDetails: DeepSearchDetails | null;

  // Mobile number
  mobileNo: string;
  setMobileNo: React.Dispatch<React.SetStateAction<string>>;
  setisRealtime: React.Dispatch<React.SetStateAction<boolean>>;

  // Primary data
  mobile360Data: Mobile360Type | null;
  profileAdvanceData: ProfileAdvanceType | null;
  panAllInOneData: PanAllInOneType | null;
  EquifaxV3Data: EquifaxV3Type | null;
  esicsData: EsicDetailsType | null;
  verfiyUdyamData: VerifyUdyamType | null;
  gstAdvanceData: GstVerificationAdvanceType | null;
  gstTurnoverData: GstTurnoverType | null;
  mobileToAccountData: MobileToAccountNumberType | null;
  upiDetailsData: UPIType | null;
  payworldData: PayWorldType | null;
  lastScanData: CountScanType | null;
  uanProfileLookupData: UanProfileLookupType | null;
  employmentHistoryData: EmploymentHistoryType | null;
  mobileToDLAdvance: MobileToDLAdvanceType[] | null;
  ecomAddresses: AddressTracingType | null;

  // Location data
  olaGeoApiData: OlaGeoApiType | null;
  otherAdressOlaData: OtherAddressOlaItem[];

  // Vehicle data
  vehiclesData: VehicleDataItem[] | null;

  // Breach/Security data
  breachInfo: BreachInfoItem[];
  hudsonData: HudsonDataItem[];
  hunterVerifyData: HunterVerifyItem[];
  hunterFindData: HunterFindItem[];
  leakHunterData: LeakHunterItem[];
  jobSeekerData: JobSeekerItem[];
  holeheData: HoleheItem[];
  zomatoLeakData: DarkWebItem[];
  coperateLeakData: DarkWebItem[];
  cbseLeakData: DarkWebItem[];
  olxLeakData: ObjectArrayLeakItem[];
  indiaMartLeakData: ObjectArrayLeakItem[];
  rapidApiData: RapidApiItem[];
  ghuntMultipleData: GhuntData[];

  // Device details
  deviceDetails: DeviceDetailsType;

  // Derived/computed data
  breachAddharNumber: string;
  totalFoundNumbers: AlternateNumberItem[];
  totalFoundAddresses: AlternateAddressItem[];
  totalFoundEmails: AlternateEmailItem[];

  overviewData: OverviewDataItem[];

  // Ref values exposed as state
  numbersFound: number;
  addressesFound: number;

  // Actions
  handleSearch: (query: string, searchFilter: string) => Promise<void>;
  handleUanSearch: (uanNumber: string) => Promise<UanProfileLookupType | null>;
  clearOldData: () => void;
  getImageUrl: () => string;
}

const defaultDeviceDetails: DeviceDetailsType = {
  topLogins: [],
  topPasswords: [],
  infected_Credentials: '',
  alert: 'No Alert',
  ip: '',
  computerName: '',
  OS: '',
  dateCompromised: '',
  deviceLogo: null,
  totalIP: [],
  totalPassword: [],
  totalEmail: [],
  securityScore: 0,
  totalBreachFields: 0,
};

const SocketContext = createContext<SocketContextType | undefined>(undefined);

interface SocketProviderProps {
  children: ReactNode;
}

export function ScaninfogaIntelligenceProvider({
  children,
}: SocketProviderProps): JSX.Element {
  // Loading states
  const [isLoading, setIsLoading] = useState(false);
  const [isRealtime, setisRealtime] = useState(false);
  const [upiDetailsLoading, setUpiDetailsLoading] = useState(false);
  const [olaGeoApiLoading, setOlaGeoApiLoading] = useState(false);
  const [otherAddressOlaLoading, setOtherAddressOlaLoading] = useState(false);
  const [breachInfoLoading, setBreachInfoLoading] = useState(false);
  const [ghuntMultipleLoading, setGhuntMultipleLoading] = useState(false);
  const [_1tabLoading, set_1tabLoading] = useState(false);
  const [_2tabLoading, set_2tabLoading] = useState(false);

  // Mobile number
  const [mobileNo, setMobileNo] = useState<string>('');

  // Toast ref
  const toastRef = useRef<string | null | number>(null);

  // Ref to prevent duplicate handleDeepSearch calls
  const deepSearchCalledRef = useRef<boolean>(false);

  // Ref to prevent duplicate triggerAadhaarToPan calls
  const aadhaarToPanCalledRef = useRef<boolean>(false);

  // Ref to prevent duplicate breach calls
  const breachCalledRef = useRef<boolean>(false);

  // Refs to track previous values for UPI secondary data effect
  const prevTotalFoundNumbersLengthRef = useRef<{
    length: number;
    upiKeys: string;
  }>({
    length: 0,
    upiKeys: '',
  });

  // Primary data states
  const [mobile360Data, setMobile360Data] = useState<Mobile360Type | null>(
    null,
  );
  const [profileAdvanceData, setProfileAdvanceData] =
    useState<ProfileAdvanceType | null>(null);
  const [panAllInOneData, setPanAllInOneData] =
    useState<PanAllInOneType | null>(null);
  const [EquifaxV3Data, setEquifaxV3Data] = useState<EquifaxV3Type | null>(
    null,
  );
  const [esicsData, setEsicsData] = useState<EsicDetailsType | null>(null);
  const [verfiyUdyamData, setVerfiyUdyamData] =
    useState<VerifyUdyamType | null>(null);
  const [gstAdvanceData, setGstAdvanceData] =
    useState<GstVerificationAdvanceType | null>(null);
  const [gstTurnoverData, setGstTurnoverData] =
    useState<GstTurnoverType | null>(null);
  const [mobileToAccountData, setMobileToAccountData] =
    useState<MobileToAccountNumberType | null>(null);
  const [upiDetailsData, setUpiDetailsData] = useState<UPIType | null>(null);
  const [payworldData, setPayworldData] = useState<PayWorldType | null>(null);
  const [lastScanData, setlastScanData] = useState<CountScanType | null>(null);
  const [uanProfileLookupData, setUanProfileLookupData] =
    useState<UanProfileLookupType | null>(null);
  const [employmentHistoryData, setEmploymentHistoryData] =
    useState<EmploymentHistoryType | null>(null);
  const [mobileToDLAdvance, setMobileToDLAdvance] = useState<
    MobileToDLAdvanceType[] | null
  >(null);
  const [ecomAddresses, setECOMAddresses] = useState<AddressTracingType | null>(
    null,
  );

  // Location data
  const [olaGeoApiData, setOlaGeoApiData] = useState<OlaGeoApiType | null>(
    null,
  );
  const [otherAdressOlaData, setOtherAdressOlaData] = useState<
    OtherAddressOlaItem[]
  >([]);

  // Vehicle data
  const [vehiclesData, setVehiclesData] = useState<VehicleDataItem[] | null>(
    null,
  );

  // Breach/Security data
  const [breachInfo, setBreachInfo] = useState<BreachInfoItem[]>([]);
  const [hudsonData, setHudsonData] = useState<HudsonDataItem[]>([]);
  const [hunterVerifyData, setHunterVerifyData] = useState<HunterVerifyItem[]>(
    [],
  );
  const [hunterFindData, setHunterFindData] = useState<HunterFindItem[]>([]);
  const [leakHunterData, setLeakHunterData] = useState<LeakHunterItem[]>([]);
  const [jobSeekerData, setJobSeekerData] = useState<JobSeekerItem[]>([]);
  const [holeheData, setHoleheData] = useState<HoleheItem[]>([]);
  const [zomatoLeakData, setZomatoLeakData] = useState<DarkWebItem[]>([]);
  const [coperateLeakData, setCoperateLeakData] = useState<DarkWebItem[]>([]);
  const [cbseLeakData, setcbseLeakData] = useState<DarkWebItem[]>([]);
  const [olxLeakData, setolxLeakData] = useState<ObjectArrayLeakItem[]>([]);
  const [indiaMartLeakData, setindiaMartLeakData] = useState<
    ObjectArrayLeakItem[]
  >([]);
  const [rapidApiData, setRapidApiData] = useState<RapidApiItem[]>([]);
  const [ghuntMultipleData, setGhuntMultipleData] = useState<GhuntData[]>([]);

  // Device details
  const [deviceDetails, setDeviceDetails] =
    useState<DeviceDetailsType>(defaultDeviceDetails);

  // Derived data as state
  const [breachAddharNumber, setBreachAddharNumber] = useState<string>('');

  // Alternate numbers and emails and address
  const [totalFoundNumbers, setTotalFoundNumbers] = useState<
    AlternateNumberItem[]
  >([]);
  const [totalFoundEmails, setTotalFoundEmails] = useState<
    AlternateEmailItem[]
  >([]);

  const [totalFoundAddresses, setTotalFoundAddresses] = useState<
    AlternateAddressItem[]
  >([]);

  // Refs converted to state for exposure
  const [numbersFound, setNumbersFound] = useState<number>(0);
  const [addressesFound, setAddressesFound] = useState<number>(0);

  // Deep search popup state
  const [showDeepSearchPopup, setShowDeepSearchPopup] =
    useState<boolean>(false);

  const [deepSearchDetails, setdeepSearchDetails] =
    useState<DeepSearchDetails | null>(null);

  // Overview data using useMemo
  const overviewData = useMemo<OverviewDataItem[]>(() => {
    return [
      {
        title: 'Father Or Husband',
        value: formatSentence(
          panAllInOneData?.result?.fname ||
            mobileToDLAdvance?.[0]?.data?.result?.father_or_husband ||
            uanProfileLookupData?.result?.father_or_husband,
        ),
        titleClassname: '',
        valueClassname: '',
      },
      {
        title: 'Gender',
        value:
          panAllInOneData?.result?.gender ||
          profileAdvanceData?.result?.personal_information?.gender ||
          esicsData?.result?.esic_details[0]?.gender ||
          uanProfileLookupData?.result?.gender ||
          '----',
        titleClassname: '',
        valueClassname: '',
      },
      {
        title: 'Date of Birth',
        value:
          panAllInOneData?.result?.dob ||
          esicsData?.result?.esic_details[0]?.date_of_birth ||
          uanProfileLookupData?.result?.dob ||
          '----',
        titleClassname: '',
        valueClassname: '',
      },
      {
        title: 'Age',
        value:
          profileAdvanceData?.result?.personal_information?.age ||
          esicsData?.result?.esic_details[0]?.age ||
          new Date().getFullYear() -
            Number(uanProfileLookupData?.result?.dob?.split('-')[2]) ||
          '----',
        titleClassname: '',
        valueClassname: '',
      },
      {
        title: 'Alternate Number',
        value: totalFoundNumbers[0]?.number || '----',
        titleClassname: '',
        valueClassname: 'text-yellow-500',
      },
      {
        title: 'Income',
        value: numberToIndianRuppe(
          Number(
            profileAdvanceData?.result?.personal_information?.income || '0',
          ),
        ),
        titleClassname: '',
        valueClassname: 'text-yellow-500',
      },
      {
        title: 'Pan Number',
        value:
          panAllInOneData?.result?.pan_number ||
          profileAdvanceData?.result?.document_data?.pan?.[0]?.value ||
          mobile360Data?.result?.din_info?.data[0]?.pan ||
          uanProfileLookupData?.result?.pan ||
          '----',
        titleClassname: '',
        valueClassname: 'text-blue-400',
      },
      {
        title: 'Aadhaar Number',
        value:
          breachAddharNumber || uanProfileLookupData?.result?.aadhaar || '----',
        titleClassname: '',
        valueClassname: 'text-yellow-500',
        loading: breachInfoLoading,
      },
      {
        title: 'Email Address',
        value: totalFoundEmails[0]?.email || '----',
        titleClassname: '',
        valueClassname: 'max-w-24 text-yellow-500',
      },
      {
        title: 'isSole Proprietor',
        value: panAllInOneData?.result?.is_sole_proprietor?.found || '----',
        titleClassname: '',
        valueClassname: 'max-w-28 text-yellow-500',
      },
      {
        title: 'isDirector',
        value: panAllInOneData?.result?.is_director?.found || '----',
        titleClassname: '',
        valueClassname: 'max-w-28 text-yellow-500',
      },
    ];
  }, [
    panAllInOneData,
    mobileToDLAdvance,
    uanProfileLookupData,
    profileAdvanceData,
    esicsData,
    gstAdvanceData,
    EquifaxV3Data,
    mobileNo,
    mobile360Data,
    breachAddharNumber,
    breachInfoLoading,
    totalFoundAddresses,
    totalFoundEmails,
    totalFoundNumbers,
  ]);

  const getImageUrl = (): string => {
    if (mobileToDLAdvance?.[0]?.data?.result?.user_image) {
      return `data:image/png;base64,${mobileToDLAdvance?.[0]?.data?.result?.user_image}`;
    }

    if (ghuntMultipleData[0]?.profile?.profilePictureUrl) {
      return ghuntMultipleData[0]?.profile.profilePictureUrl;
    }
    const gender = panAllInOneData?.result?.gender;

    if (gender === 'M') {
      return '/male.jpg';
    }
    if (gender === 'F') {
      return '/female.jpg';
    }
    return '/null.png';
  };

  // Clear all data
  const clearOldData = useCallback(() => {
    setdeepSearchDetails(null);
    setTotalFoundAddresses([]);
    setTotalFoundEmails([]);
    setTotalFoundNumbers([]);
    setUanProfileLookupData(null);
    setEmploymentHistoryData(null);
    setMobile360Data(null);
    setVehiclesData(null);
    setVerfiyUdyamData(null);
    setGstAdvanceData(null);
    setGstTurnoverData(null);
    setProfileAdvanceData(null);
    setEsicsData(null);
    setMobileToAccountData(null);
    setEquifaxV3Data(null);
    setPanAllInOneData(null);
    setUpiDetailsData(null);
    setOlaGeoApiData(null);
    setOtherAdressOlaData([]);
    setGhuntMultipleData([]);
    setBreachInfo([]);
    setHunterVerifyData([]);
    setPayworldData(null);
    setLeakHunterData([]);
    setJobSeekerData([]);
    setHudsonData([]);
    setNumbersFound(0);
    setAddressesFound(0);
    setDeviceDetails(defaultDeviceDetails);
    setHoleheData([]);
    setZomatoLeakData([]);
    setCoperateLeakData([]);
    setcbseLeakData([]);
    setolxLeakData([]);
    setindiaMartLeakData([]);
    setECOMAddresses(null);
    setMobileToDLAdvance(null);
    setRapidApiData([]);
    setBreachAddharNumber('');
    setHunterFindData([]);
    setShowDeepSearchPopup(false);
    deepSearchCalledRef.current = false;
    aadhaarToPanCalledRef.current = false;
    prevTotalFoundNumbersLengthRef.current = { length: 0, upiKeys: '' };
    breachCalledRef.current = false;
  }, []);

  // Handle deep search with user-provided name - fetches PAN data and shows confirmation popup
  const handleDeepSearch = useCallback(
    async (foundedName: string | null) => {
      console.log('handleDeepSearch called with name:', foundedName);
      if (!mobileNo) return;
      const { aadhaarNumbers } = getDocumentFromBreach(breachInfo);
      console.log('Aadhaar numbers from breach info:', aadhaarNumbers);
      if (!aadhaarNumbers.length) return;

      for (const aadhaarItem of aadhaarNumbers) {
        const pan = await getBefiscPanFromAadhaar(aadhaarItem);
        if (!pan) continue;

        const panData = await getBefiscPanAllInOneData(pan);
        const pan_full_name = panData?.result?.full_name || null;
        if (!panData || !pan_full_name) continue;

        // skipp if name is provided and does not match
        if (
          foundedName &&
          cleanToCompare(foundedName) !== cleanToCompare(pan_full_name)
        )
          continue;

        const pan_result_mobile = panData?.result?.phone_number || null;
        let primaryNumberToCallWith: string | null = null;
        let matchedAlternateNumber: AlternateNumberItem | null | undefined =
          null;

        if (pan_result_mobile) {
          const firstTwo = pan_result_mobile.slice(0, 2);
          const lastTwo = pan_result_mobile.slice(-2);
          matchedAlternateNumber = totalFoundNumbers?.find((num) => {
            return (
              num.number.startsWith(firstTwo) && num.number.endsWith(lastTwo)
            );
          });
        }

        if (matchedAlternateNumber) {
          if (foundedName) {
            if (cleanToCompare(foundedName) === cleanToCompare(pan_full_name)) {
              primaryNumberToCallWith = matchedAlternateNumber.number;
            }
          } else {
            const mobToBankData = await getBefiscAcDtlsFromMobNo(
              matchedAlternateNumber.number,
              isRealtime,
            );
            const name_got =
              mobToBankData?.result?.vpa_details?.account_holder_name;
            if (cleanToCompare(name_got) === cleanToCompare(pan_full_name)) {
              primaryNumberToCallWith = matchedAlternateNumber.number;
            }
          }
        } else {
          const totalNo = [
            ...totalFoundNumbers,
            { type: 'mobile you entered', number: mobileNo },
          ];

          // Fetch UPI details one by one and stop when match is found
          for (const numItem of totalNo) {
            const upidata = await getBefiscUpi(numItem.number, isRealtime);
            if (!upidata) continue;

            let matchFound = false;
            for (const [, data] of Object.entries(upidata.responseData)) {
              const upi_name = data?.data?.result?.name;
              console.log('Comparing UPI name:', upi_name, 'with', {
                name: foundedName,
                pan_full_name,
              });
              if (upi_name) {
                const nameToCompare = foundedName || pan_full_name;
                if (
                  cleanToCompare(nameToCompare) === cleanToCompare(upi_name)
                ) {
                  primaryNumberToCallWith = numItem.number;
                  matchFound = true;
                  break;
                }
              }
            }
            if (matchFound) break;
          }
        }
        if (!primaryNumberToCallWith) continue;

        const newDetails: DeepSearchDetails = {
          name: foundedName
            ? formatSentence(foundedName)
            : formatSentence(pan_full_name),
          panAllInOneData: panData,
          aadhaarNumber: aadhaarItem,
          panNumber: pan,
          primaryNumber: primaryNumberToCallWith,
        };
        setdeepSearchDetails(newDetails);

        if (!foundedName) {
          setShowDeepSearchPopup(true);
        } else {
          await handleDeepSearchConfirm(`${foundedName}`, newDetails);
        }
        console.log('Deep search details set:', newDetails);
        break; // Exit after first successful match
      }
    },
    [mobileNo, breachInfo, totalFoundNumbers, isRealtime],
  );

  // Handle confirmation - called when user clicks "Yes" on the popup whether the founded name is correct or not
  const handleDeepSearchConfirm = useCallback(
    async (confirmedName: string, details: DeepSearchDetails | null) => {
      if (!details) return;
      // now continue with the deep search

      console.log('confirm hitt deepSearchDetails', details);

      setPanAllInOneData(details?.panAllInOneData || null);
      setBreachAddharNumber(details?.aadhaarNumber || '');

      //  call equifax
      const equifaxV3Data = await getBefiscEquifaxV3Data(
        details?.name || '',
        details?.primaryNumber || '',
        details?.panNumber || '',
        isRealtime,
      );
      setEquifaxV3Data(equifaxV3Data);

      // call mobileToBank
      const mobileToBankData = await getBefiscAcDtlsFromMobNo(
        details?.primaryNumber || '',
        isRealtime,
      );
      setMobileToAccountData(mobileToBankData);

      // call upiDetails
      const upiDetails = await getBefiscUpi(
        details?.primaryNumber || '',
        isRealtime,
      );
      // Merge with existing data instead of overwriting
      setUpiDetailsData((prev) => ({
        responseStatus: upiDetails?.responseStatus ||
          prev?.responseStatus || {
            status: true,
            message: 'Success',
          },
        responseData: {
          ...prev?.responseData,
          ...upiDetails?.responseData,
        },
      }));

      // do not remove line because other address depends on upiDetailsData and mobileToAccountData
      setShowDeepSearchPopup(false);
      toast.success('Deep search confirmed for: ' + confirmedName, {
        id: toastRef.current!,
      });
    },
    [mobileNo, deepSearchDetails, breachInfo, totalFoundNumbers],
  );

  // now after geting all data check for next step if data is not anywhere in befisc apis
  // look for breach contact numbers and validate
  useEffect(() => {
    if (breachInfoLoading) return;
    // Wait for totalFoundNumbers to be populated before calling handleDeepSearch
    if (totalFoundNumbers.length === 0) return;
    // Prevent duplicate calls
    if (deepSearchCalledRef.current) return;

    const lookForData = async () => {
      // if there is no profileAdvance data or no equifaxV3data or no uan then look for breach contact numbers
      if (!EquifaxV3Data && !uanProfileLookupData) {
        console.log(
          'No profileAdvance data or EquifaxV3Data or uanProfileLookupData',
        );
        console.log('totalFoundNumbers:', totalFoundNumbers);
        toast.loading('Deep Searching happening Relax!!!', {
          id: toastRef.current!,
        });

        const foundedName = getBefiscUser({
          mobileToAccountData,
          upiDetailsData,
          mobileToDLAdvance,
          vehiclesData,
        });

        deepSearchCalledRef.current = true;
        setIsLoading(true);
        await handleDeepSearch(foundedName);
        setIsLoading(false);
      }
    };
    lookForData();
  }, [
    breachInfoLoading,
    totalFoundNumbers,
    handleDeepSearch,
    profileAdvanceData,
    EquifaxV3Data,
    uanProfileLookupData,
    mobileToAccountData,
    upiDetailsData,
    vehiclesData,
  ]);

  // perform fetching upi secondary data
  useEffect(() => {
    if (breachInfoLoading || isLoading) return;
    if (totalFoundNumbers.length === 0) return;

    // Check if totalFoundNumbers length actually changed
    const currentLength = totalFoundNumbers.length;
    const lengthChanged =
      currentLength !== prevTotalFoundNumbersLengthRef.current.length;

    // Only run if length changed (not when upiData changes from our own update)
    if (!lengthChanged) {
      console.log('⏭️ [UPI Effect] Skipping - no length change:', {
        currentLength,
        prevLength: prevTotalFoundNumbersLengthRef.current.length,
      });
      return;
    }

    console.log('🚀 [UPI Effect] Running - length changed:', {
      currentLength,
      prevLength: prevTotalFoundNumbersLengthRef.current.length,
    });

    // Update refs before async operation
    prevTotalFoundNumbersLengthRef.current.length = currentLength;

    const fetchData = async () => {
      setUpiDetailsLoading(true);
      const primaryName = getBefiscUser({
        mobileToAccountData,
        upiDetailsData,
        mobileToDLAdvance,
        vehiclesData,
      });
      const existingUpiKeys = Object.keys(upiDetailsData?.responseData || {});
      const allProcessedKeys = new Set<string>(existingUpiKeys);

      console.log('📋 [UPI] Previous upiDetailsData:', upiDetailsData);
      console.log('📋 [UPI] Existing UPI keys:', existingUpiKeys);

      // Step 1: Fetch all verified UPI handles in parallel
      const upiHandlesResults = await Promise.all(
        [
          {
            number: mobileNo,
            type: 'Mobile you entered',
            verifedUpiList: null,
          },
          ...totalFoundNumbers,
        ].map(async (item) => {
          const verifiedUpiHandles = await getVerifiedUpiHandles(item.number);
          console.log('upi handles for', item.number, verifiedUpiHandles);
          return {
            number: item.number,
            type: item.type,
            verifedUpiList: verifiedUpiHandles,
          };
        }),
      );

      const alternateNumberDataToSet: AlternateNumberItem[] = upiHandlesResults;

      // Step 2: Collect all UPIs that need detailed data fetching
      const upisToFetch: string[] = [];
      for (const item of upiHandlesResults) {
        for (const upi of item.verifedUpiList) {
          console.log(
            '🔍 [UPI] Processing UPI:',
            upi.upi,
            'for number:',
            item.number,
          );
          // Skip if this UPI ID already exists or was already processed
          if (allProcessedKeys.has(upi.upi)) {
            console.log(
              '⏭️ [UPI] Skipping (already exists/processed):',
              upi.upi,
            );
            continue;
          }

          if (cleanToCompare(upi.name) === cleanToCompare(primaryName)) {
            // Add to list only if not already in the fetch list
            if (!upisToFetch.includes(upi.upi)) {
              upisToFetch.push(upi.upi);
              allProcessedKeys.add(upi.upi); // Mark as being processed to avoid duplicates
            }
          }
        }
      }

      console.log('🔍 [UPI] UPIs to fetch in parallel:', upisToFetch);

      // Step 3: Fetch all UPI details in parallel
      const upiDetailsResults = await Promise.all(
        upisToFetch.map(async (upiId) => {
          console.log('🔍 [UPI] Fetching new UPI data for:', upiId);
          const verifiedUpiDataItem = await getBefiScSingleUpiData(
            upiId,
            isRealtime,
          );
          return { upiId, data: verifiedUpiDataItem };
        }),
      );

      // Step 4: Merge all results into newUpiData
      const newUpiData: Record<string, SingleUpiRes> = {};
      for (const result of upiDetailsResults) {
        if (result.data) {
          Object.assign(newUpiData, result.data);
          console.log('✅ [UPI] Added new UPI:', result.upiId);
        }
      }

      console.log('📦 [UPI] New UPI data to add:', newUpiData);
      console.log('📦 [UPI] New UPI keys:', Object.keys(newUpiData));

      // Only update state if there's new data to add
      if (Object.keys(newUpiData).length > 0) {
        setUpiDetailsData((prev) => {
          const updatedData = {
            ...prev,
            responseStatus: prev?.responseStatus || {
              status: true,
              message: 'Success',
            },
            responseData: {
              ...prev?.responseData,
              ...newUpiData,
            },
          };
          // Update ref with new keys after state update
          prevTotalFoundNumbersLengthRef.current.upiKeys = Object.keys(
            updatedData.responseData || {},
          )
            .sort()
            .join(',');
          console.log('🎯 [UPI] Final updated upiDetailsData:', updatedData);
          return updatedData;
        });
      }
      console.log(
        '📦 [UPI] New alternateNumberDataToSet:',
        alternateNumberDataToSet,
      );
      // Preserve previous items and merge with new verifedUpiList data
      setTotalFoundNumbers((prev) => {
        const newDataMap = new Map(
          alternateNumberDataToSet.map((item) => [item.number, item]),
        );
        return prev.map((item) => newDataMap.get(item.number) || item);
      });
      setUpiDetailsLoading(false);
    };
    fetchData();
  }, [totalFoundNumbers, upiDetailsData]);

  // Device details and score calculation effect
  useEffect(() => {
    if (breachInfoLoading) return;

    set_1tabLoading(true);
    let score = 100;
    const totalPasswords: string[] = [];
    const totalEmails: string[] = [];

    let totalBreachFields = 0;
    const totalIp: string[] = [];

    totalFoundEmails?.forEach((item) => totalEmails.push(item?.email));
    score -= totalEmails.length;

    if (hudsonData?.length > 0) {
      hudsonData?.forEach((item) => {
        item?.data?.responseData?.stealers?.forEach((steal) => {
          if (steal?.top_logins) {
            score -= steal?.top_logins?.length;
          }
          if (steal?.top_passwords) {
            score -= steal?.top_passwords?.length;
          }
          if (steal?.malware_path && steal?.malware_path?.length > 2) {
            score -= 10;
          }
        });
      });
    }

    if (hunterFindData?.length > 0) {
      hunterFindData?.forEach((item) => {
        if (
          item?.data?.responseData &&
          item?.data?.responseData?.data?.data?.company
        ) {
          score -= 5;
        }
      });
    }

    if (leakHunterData?.length > 0) {
      leakHunterData?.forEach((item) => {
        if (
          item?.data?.responseData?.password &&
          item?.data?.responseData?.password?.length > 0
        ) {
          score -= 10;
          item?.data?.responseData?.password?.forEach((pwd) =>
            totalPasswords.push(pwd),
          );
        }
      });
    }

    if (jobSeekerData.length > 0) {
      jobSeekerData?.forEach((item) => {
        if (item?.data?.responseData) {
          score -= Object.keys(item?.data?.responseData).length * 5;
        }
      });
    }

    if (hunterVerifyData?.length > 0) {
      hunterVerifyData?.forEach((item) => {
        if (item?.data?.responseData?.data?.data?.sources?.length || 0 > 0) {
          score -=
            (item?.data?.responseData?.data?.data?.sources?.length || 0) * 5;
        }
      });
    }

    if (hudsonData.length > 0) {
      set_2tabLoading(true);
      hudsonData.forEach((item) => {
        if (
          item?.data?.responseData?.stealers &&
          item?.data?.responseData?.stealers?.length > 0
        ) {
          item?.data?.responseData?.stealers?.forEach((steal) => {
            if (steal?.computer_name && steal?.computer_name?.length > 2) {
              let deviceLogo: 'window' | 'mac' | 'android' | null = null;
              if (steal?.operating_system?.toLowerCase().includes('mac')) {
                deviceLogo = 'mac';
              }
              if (steal?.operating_system?.toLowerCase().includes('window')) {
                deviceLogo = 'window';
              }
              if (steal?.operating_system?.length > 2 && !deviceLogo) {
                deviceLogo = 'android';
              }
              setDeviceDetails((prev) => ({
                ...prev,
                topPasswords: steal?.top_passwords || [],
                topLogins: steal?.top_logins || [],
                infected_Credentials: steal?.malware_path || '',
                alert: 'Alert',
                ip: steal?.ip,
                deviceLogo,
                computerName: steal?.computer_name,
                OS: steal?.operating_system,
                dateCompromised: steal?.date_compromised,
              }));
            }
          });
        }
      });
      set_2tabLoading(false);
    }

    setDeviceDetails((prev) => ({
      ...prev,
      totalIP: totalIp,
      totalPassword: totalPasswords,
      totalEmail: totalEmails,
      securityScore: score,
      totalBreachFields,
    }));

    if (totalIp.length > 0) {
      const fetchByIP = async () => {
        try {
          const results = await Promise.allSettled(
            totalIp.map((ip) =>
              post('/api/hudson/search-by-ip', {
                ip,
                realtimeData: isRealtime,
              }),
            ),
          );
          const hudsonDataa: HudsonDataItem[] = [];
          results.forEach((item, index) => {
            if (item.status === 'fulfilled') {
              hudsonDataa.push({
                value: totalIp[index],
                type: 'Breach IP',
                data: item.value,
              });
            }
          });
          setHudsonData((prev) => [...prev, ...hudsonDataa]);
        } catch (error) {
          // Handle error silently
        }
      };
      fetchByIP();
    }

    setTimeout(() => {
      set_1tabLoading(false);
    }, 1000);
  }, [
    breachInfo,
    breachInfoLoading,
    totalFoundAddresses,
    totalFoundEmails,
    totalFoundNumbers,
  ]);

  const setAllOnLoading = useCallback(() => {
    setIsLoading(true);
    setUpiDetailsLoading(true);
  }, []);

  const triggerAadhaarToPan = useCallback(
    async (aadhaarNumber: string) => {
      let panCardNumber =
        profileAdvanceData?.result?.document_data?.pan?.[0]?.value ||
        mobile360Data?.result?.din_info?.data[0]?.pan ||
        mobile360Data?.result?.director_pan_info?.data[0] ||
        uanProfileLookupData?.result?.pan;

      if (!panCardNumber) {
        try {
          const aadhaarToPanResponse = await post(
            '/api/mobile/aadhaar-to-pan',
            {
              aadhaar: aadhaarNumber,
              realtimeData: isRealtime,
            },
          );
          panCardNumber = aadhaarToPanResponse?.responseData?.result?.pan || '';

          if (
            aadhaarToPanResponse?.responseData?.status === 1 &&
            panCardNumber
          ) {
            try {
              const panAllInOne = await post('/api/mobile/panallinone', {
                pan_number: panCardNumber,
                realtimeData: isRealtime,
              });
              if (panAllInOne.responseData?.status === 1) {
                setBreachAddharNumber(
                  panAllInOne?.responseData?.result?.masked_aadhaar,
                );
                setPanAllInOneData(panAllInOne.responseData);
              }
            } catch (error) {
              // Handle error silently
            }

            const bankName =
              mobile360Data?.result?.digital_payment_id_info?.data?.name ||
              uanProfileLookupData?.result?.bank_name ||
              'Bank';

            if (panCardNumber && bankName) {
              try {
                const EquifaxData = await post('/api/mobile/equifaxv3', {
                  mobile: mobileNo,
                  name: bankName,
                  pan: panCardNumber,
                  realtimeData: isRealtime,
                });
                if (
                  EquifaxData.responseData?.status === 1 ||
                  EquifaxData.responseData?.status === 2
                ) {
                  setEquifaxV3Data(EquifaxData.responseData);
                }
              } catch (error) {
                // Handle error silently
              }
            }
          }
        } catch (error) {
          // Handle error silently
        }
      }
    },
    [profileAdvanceData, mobile360Data, uanProfileLookupData, mobileNo],
  );

  const handleUanSearch = useCallback(
    async (uanNumber: string): Promise<UanProfileLookupType | null> => {
      const employmentHistoryResponse = await getBefiscEmplymentHistoryData(
        uanNumber,
        isRealtime,
      );
      if (employmentHistoryResponse) {
        setEmploymentHistoryData(employmentHistoryResponse);
      }

      const profileLookupResponse = await getBefiscProfileLookUPData(
        uanNumber,
        isRealtime,
      );
      if (profileLookupResponse) {
        setUanProfileLookupData(profileLookupResponse);
        return profileLookupResponse;
      }
      return null;
    },
    [isRealtime, mobile360Data],
  );

  // Aadhar number validation from breach info effect and set Alternate numbers and email, address

  useEffect(() => {
    // Aadhaar to PAN lookup - only when breach info is available
    if (breachInfo?.length > 0 && !breachInfoLoading) {
      const result = getOtherRawPhoneNumbers(
        esicsData,
        gstAdvanceData,
        EquifaxV3Data,
        profileAdvanceData,
        mobileNo,
        false,
        panAllInOneData,
        breachInfo,
      );
      // Preserve existing verifedUpiList data when updating totalFoundNumbers
      setTotalFoundNumbers((prev) => {
        const prevMap = new Map(
          prev.map((item) => [item.number, item.verifedUpiList]),
        );
        return result.map((item) => ({
          ...item,
          verifedUpiList: prevMap.get(item.number) || [],
        }));
      });

      const emails = getOtherRawEmails(
        esicsData,
        gstAdvanceData,
        EquifaxV3Data,
        profileAdvanceData,
        '',
        panAllInOneData,
        breachInfo,
      );
      setTotalFoundEmails(emails);

      const addresses = getOtherRawAddressesWithDifferentPincode(
        esicsData,
        gstAdvanceData,
        profileAdvanceData,
        EquifaxV3Data,
        '',
        panAllInOneData,
        mobileToDLAdvance,
      );
      setTotalFoundAddresses(addresses);

      const lastFourDigitsAaddhar =
        panAllInOneData?.result?.masked_aadhaar?.slice(-4) || null;

      const { aadhaarNumbers } = getDocumentFromBreach(breachInfo);
      if (lastFourDigitsAaddhar && aadhaarNumbers) {
        aadhaarNumbers.forEach((aadhaar) => {
          if (aadhaar?.slice(-4) === lastFourDigitsAaddhar) {
            setBreachAddharNumber(aadhaar);
            if (!aadhaarToPanCalledRef.current) {
              aadhaarToPanCalledRef.current = true;
              triggerAadhaarToPan(aadhaar);
            }
          }
        });
      }
    }
  }, [
    breachInfo,
    breachInfoLoading,
    deepSearchDetails,
    profileAdvanceData,
    EquifaxV3Data,
    panAllInOneData,
    esicsData,
    gstAdvanceData,
    mobileToDLAdvance,
  ]);

  // Main mobile360Data effect - calls other APIs
  useEffect(() => {
    if (mobile360Data) {
      const callOtherAPIs = async () => {
        const uanNumber = mobile360Data?.result?.epfo_info?.data?.[0] || '';
        let uanprofileWithoutSetStateType: UanProfileLookupType | null = null;

        if (uanNumber) {
          uanprofileWithoutSetStateType = await handleUanSearch(uanNumber);
        }

        // Mobile to DL advance
        const dlAdvanceResponse = await getBefiscDLAdvanceData(mobileNo);
        setMobileToDLAdvance(dlAdvanceResponse);

        // ECOM address
        try {
          const ecomResponse = await post(
            '/api/mobile/address-trace-full-data',
            {
              mobile: mobileNo,
            },
          );
          if (
            ecomResponse.responseData &&
            ecomResponse.responseData.length > 0
          ) {
            setECOMAddresses(ecomResponse);
          }
        } catch (error) {
          // Handle error silently
        }

        // Payworld API
        try {
          const payworldResponse = await post(
            '/api/secondary/payworld-all-data',
            {
              sender_mobile: mobileNo,
            },
          );
          if (
            payworldResponse.responseData &&
            Object.keys(payworldResponse.responseData)?.length > 0
          ) {
            setPayworldData(payworldResponse);
          }
        } catch (error) {
          // Handle error silently
        }

        // Count API
        try {
          const res = await get(
            `/api/mobile/mobile-count?mobile_number=${mobileNo}`,
          );
          setlastScanData(res);
        } catch (error) {
          // Handle error silently
        }

        // Profile advance
        let profileAdvanceResponse = await getBefiscProfileAdvance(
          mobileNo,
          isRealtime,
        );
        setProfileAdvanceData(profileAdvanceResponse);

        const panNumber =
          profileAdvanceResponse?.result?.document_data?.pan?.[0]?.value ||
          mobile360Data?.result?.din_info?.data[0]?.pan ||
          mobile360Data?.result?.director_pan_info?.data[0] ||
          uanprofileWithoutSetStateType?.result?.pan;

        if (panNumber) {
          const panAllInOne = await getBefiscPanAllInOneData(
            panNumber,
            isRealtime,
          );
          setBreachAddharNumber(panAllInOne?.result?.masked_aadhaar || '');
          setPanAllInOneData(panAllInOne);
        }

        const bankName =
          mobile360Data?.result?.digital_payment_id_info?.data?.name ||
          uanprofileWithoutSetStateType?.result?.bank_name ||
          'Bank';

        if (panNumber && bankName) {
          const EquifaxData = await getBefiscEquifaxV3Data(
            bankName,
            mobileNo,
            panNumber,
            isRealtime,
          );

          setEquifaxV3Data(EquifaxData);
        }

        // ESIC info
        const EsicsArray = mobile360Data.result?.key_highlights?.esic_number;
        if (EsicsArray?.length > 0) {
          try {
            const EsicsInfo = await post('/api/mobile/esicsearch', {
              esic_number: EsicsArray[0],
              realtimeData: isRealtime,
            });
            if (
              Number(EsicsInfo.responseData?.status) === 1 ||
              Number(EsicsInfo.responseData?.status) === 2
            ) {
              setEsicsData(EsicsInfo.responseData);
            }
          } catch (error) {
            // Handle error silently
          }
        }

        // Udyam verification
        try {
          const udyamNumberArray =
            mobile360Data.result?.key_highlights?.udyam_numbers;
          if (udyamNumberArray?.length > 0) {
            const UdyamData = await post('/api/mobile/verifyudyam', {
              registration_no: udyamNumberArray[0],
              realtimeData: isRealtime,
            });
            if (Number(UdyamData.responseData?.status) === 1) {
              setVerfiyUdyamData(UdyamData.responseData);
            }
          }
        } catch (error) {
          // Handle error silently
        }

        // GST advance
        try {
          const gstAdvanceNumberArray =
            mobile360Data.result?.key_highlights?.gst_numbers;
          if (gstAdvanceNumberArray?.length > 0) {
            const GSTDATA = await post('/api/mobile/gstadvance', {
              gst_no: gstAdvanceNumberArray[0],
              realtimeData: isRealtime,
            });
            if (Number(GSTDATA.responseData?.status) === 1) {
              setGstAdvanceData(GSTDATA.responseData);
            }

            const GstTurnover = await post('/api/mobile/gstturnover', {
              gst_no: gstAdvanceNumberArray[0],
              realtimeData: isRealtime,
              year: '2024-25',
            });
            if (
              Number(GstTurnover.responseData?.status) === 1 ||
              Number(GstTurnover.responseData?.status) === 2
            ) {
              setGstTurnoverData(GstTurnover.responseData);
            }
          }
        } catch (error) {
          // Handle error silently
        }

        // Mobile to account
        const ActDetails = await getBefiscAcDtlsFromMobNo(mobileNo, isRealtime);
        if (ActDetails) {
          setMobileToAccountData(ActDetails);
        }

        setIsLoading(false);
        toast.success('Fetced', { id: toastRef.current! });

        // UPI details
        const UpiDetails = await getBefiscUpi(mobileNo, isRealtime);
        if (UpiDetails) {
          // Merge with existing data instead of overwriting
          setUpiDetailsData((prev) => ({
            responseStatus: UpiDetails?.responseStatus ||
              prev?.responseStatus || {
                status: true,
                message: 'Success',
              },
            responseData: {
              ...prev?.responseData,
              ...UpiDetails?.responseData,
            },
          }));
        }

        setUpiDetailsLoading(false);
        setisRealtime(false);
      };
      callOtherAPIs();
    }
  }, [mobile360Data]);

  // Vehicle search effect
  useEffect(() => {
    if (!breachInfoLoading && mobile360Data) {
      const callVehicle = async () => {
        const rcNumbers: { rc_number: string; type: string }[] = [];
        let numbers = totalFoundNumbers.filter(
          (item) => item.type !== 'Mobile obtained from leak data',
        );
        if (numbers.length > 0) {
          try {
            setUpiDetailsLoading(true);
            const results = await Promise.allSettled(
              numbers.map((item) =>
                post('/api/mobile/mobile-to-rc', {
                  mobile: item.number,
                  realtimeData: isRealtime,
                }),
              ),
            );
            results.forEach((result, index) => {
              if (result.status === 'fulfilled') {
                if (
                  (result?.value?.responseData?.result?.rc_list?.length || 0) >
                  0
                ) {
                  result?.value?.responseData?.result?.rc_list?.forEach(
                    (item: { rc_number: string }) => {
                      rcNumbers.push({
                        rc_number: item?.rc_number,
                        type: `${numbers[index]?.number}: ${numbers[index]?.type}`,
                      });
                    },
                  );
                }
              }
            });
          } catch (error) {
            // Handle error silently
          } finally {
            setUpiDetailsLoading(false);
          }
        }

        const vehicleResults: VehicleDataItem[] = [];

        if (rcNumbers.length > 0) {
          try {
            const results = await Promise.allSettled(
              rcNumbers.map((rc) =>
                post('/api/mobile/vehicle-search', {
                  vehicle_number: rc.rc_number,
                  realtimeData: isRealtime,
                }),
              ),
            );
            results.forEach((result, index) => {
              if (result.status === 'fulfilled') {
                vehicleResults.push({
                  type: `${rcNumbers[index]?.type}`,
                  vehicle_search: result.value?.responseData || null,
                  rc_number: rcNumbers[index]?.rc_number,
                });
              } else {
                vehicleResults.push({
                  type: rcNumbers[index]?.type,
                  vehicle_search: null,
                  rc_number: rcNumbers[index]?.rc_number,
                });
              }
            });
          } catch (error) {
            // Handle error silently
          }
        }
        setVehiclesData(vehicleResults);
      };
      callVehicle();
    }
  }, [breachInfoLoading, totalFoundNumbers]);

  // Location API effect
  useEffect(() => {
    const callGeoApi = async () => {
      setOlaGeoApiLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 500));

      if (!breachInfoLoading && mobile360Data) {
        const clientInfo = getClientInfo();
        setOlaGeoApiLoading(true);

        try {
          if (
            totalFoundAddresses.length > 0 &&
            totalFoundAddresses[0].detailed_address.length > 5
          ) {
            const imageData = await post('/api/auth/getmap', {
              userLng: clientInfo?.longitude,
              userLat: clientInfo?.latitude,
              address: totalFoundAddresses[0].detailed_address,
            });
            setOlaGeoApiData(imageData);
          } else if (totalFoundAddresses.length > 0) {
            const imageData = await post('/api/auth/getmap', {
              userLng: clientInfo?.longitude,
              userLat: clientInfo?.latitude,
              address: totalFoundAddresses[0].detailed_address,
            });
            setOlaGeoApiData(imageData);
          }
        } catch (error) {
          if (error instanceof AxiosError) {
            toast.error('Map!! Failed');
          }
        } finally {
          setOlaGeoApiLoading(false);
        }
      }
    };
    callGeoApi();
  }, [breachInfoLoading, totalFoundAddresses]);

  // Other address API effect
  useEffect(() => {
    const callOtherAddressApis = async () => {
      if (!isLoading && mobile360Data) {
        const clientInfo = getClientInfo();

        if (totalFoundAddresses.length > 0) {
          setOtherAddressOlaLoading(true);
          try {
            // remove 0 index address then
            const results = await Promise.all(
              totalFoundAddresses.slice(1).map((addressObj) =>
                post('/api/auth/getmap', {
                  userLng: clientInfo.longitude,
                  userLat: clientInfo.latitude,
                  address: addressObj.detailed_address,
                }),
              ),
            );
            const updatedData = results.map((result, index) => ({
              olaData: result,
              addressData: totalFoundAddresses[index],
            }));
            setOtherAdressOlaData(updatedData);
            setOtherAddressOlaLoading(false);
          } catch (error) {
            setOtherAddressOlaLoading(false);
          }
        }
      }
    };
    callOtherAddressApis();
  }, [breachInfoLoading, totalFoundAddresses]);

  // Breach info API effect
  useEffect(() => {
    const callBreachInfoApi = async () => {
      // Guard: prevent re-running if already loading or already have breach data
      if (!isLoading && mobile360Data && !breachCalledRef.current) {
        // Use getOtherRawEmails and getOtherRawPhoneNumbers instead of hook-based functions
        const otherEmails = getOtherRawEmails(
          esicsData,
          gstAdvanceData,
          EquifaxV3Data,
          profileAdvanceData,
          '',
          panAllInOneData,
        );

        const otherNumber = getOtherRawPhoneNumbers(
          esicsData,
          gstAdvanceData,
          EquifaxV3Data,
          profileAdvanceData,
          mobileNo,
          true,
          panAllInOneData,
        );
        if (otherNumber.length > 0 || otherEmails.length > 0) {
          setBreachInfoLoading(true);

          const holehe: HoleheItem[] = [];
          // Holehe API
          try {
            const results = await Promise.allSettled(
              otherEmails.map((email) =>
                post('/api/holehe/email_used_only', { email: email?.email }),
              ),
            );
            results.forEach((result, index) => {
              holehe.push({
                value: otherEmails[index]?.email,
                type: otherEmails[index]?.type,
                data: result.status === 'fulfilled' ? result.value : null,
              });
            });
            setHoleheData(holehe);
          } catch (error) {
            // Handle error silently
          }

          const finalArray: BreachInfoItem[] = [];

          if (otherEmails.length > 0) {
            // IndiaMart leaks
            const indiaMarkLeak: ObjectArrayLeakItem[] = [];
            try {
              const emailResults = await Promise.allSettled(
                otherEmails.map((email) =>
                  post('/api/leak-data/get-india-mart', {
                    request_body: email?.email,
                  }),
                ),
              );
              emailResults.forEach((result, index) => {
                indiaMarkLeak.push({
                  value: otherEmails[index]?.email,
                  type: otherEmails[index]?.type,
                  data: result.status === 'fulfilled' ? result.value : null,
                });
              });
            } catch (error) {
              // Handle error silently
            }
            try {
              const numberResults = await Promise.allSettled(
                otherNumber.map((number) =>
                  post('/api/leak-data/get-india-mart', {
                    request_body: number.number,
                  }),
                ),
              );
              numberResults.forEach((result, index) => {
                indiaMarkLeak.push({
                  value: otherNumber[index]?.number,
                  type: otherNumber[index]?.type,
                  data: result.status === 'fulfilled' ? result.value : null,
                });
              });
            } catch (error) {
              // Handle error silently
            }
            setindiaMartLeakData(indiaMarkLeak);
            // Hudson email
            const hudsonDataa: HudsonDataItem[] = [];
            try {
              const results = await Promise.allSettled(
                otherEmails.map((email) =>
                  post('/api/hudson/search-by-email', {
                    email: email?.email,
                    realtimeData: isRealtime,
                  }),
                ),
              );
              results.forEach((result, index) => {
                hudsonDataa.push({
                  value: otherEmails[index]?.email,
                  type: otherEmails[index]?.type,
                  data: result.status === 'fulfilled' ? result.value : null,
                });
              });
              setHudsonData(hudsonDataa);
            } catch (error) {
              // Handle error silently
            }

            // Leak hunter password
            const leakHunterResults: LeakHunterItem[] = [];
            try {
              const results = await Promise.allSettled(
                otherEmails.map((email) =>
                  post('/api/leak-data/get-password', { email: email?.email }),
                ),
              );
              results.forEach((result, index) => {
                leakHunterResults.push({
                  value: otherEmails[index]?.email,
                  type: otherEmails[index]?.type,
                  data: result.status === 'fulfilled' ? result.value : null,
                });
              });
              setLeakHunterData(leakHunterResults);
            } catch (error) {
              // Handle error silently
            }

            // Hunter verify
            const hunterData: HunterVerifyItem[] = [];
            try {
              const results = await Promise.allSettled(
                otherEmails.map((email) =>
                  post('/api/mobile/hunterverify', {
                    email: email?.email,
                    realtimeData: isRealtime,
                  }),
                ),
              );
              results.forEach((result, index) => {
                hunterData.push({
                  value: otherEmails[index]?.email,
                  type: otherEmails[index]?.type,
                  data: result.status === 'fulfilled' ? result.value : null,
                });
              });
              setHunterVerifyData(hunterData);
            } catch (error) {
              // Handle error silently
            }

            // Hunter find
            const hunterFind: HunterFindItem[] = [];
            try {
              const results = await Promise.allSettled(
                otherEmails.map((email) =>
                  post('/api/mobile/hunterfind', {
                    email: email?.email,
                    realtimeData: isRealtime,
                  }),
                ),
              );
              results.forEach((result, index) => {
                hunterFind.push({
                  value: otherEmails[index]?.email,
                  type: otherEmails[index]?.type,
                  data: result.status === 'fulfilled' ? result.value : null,
                });
              });
              setHunterFindData(hunterFind);
            } catch (error) {
              // Handle error silently
            }

            // Breach info for emails
            try {
              const results = await Promise.allSettled(
                otherEmails.map((email) =>
                  post('/api/mobile/breachinfo', {
                    request_body: email?.email,
                    realtimeData: isRealtime,
                  }),
                ),
              );
              results.forEach((result, index) => {
                finalArray.push({
                  value: otherEmails[index]?.email,
                  type: otherEmails[index]?.type,
                  data: result.status === 'fulfilled' ? result?.value : null,
                });
              });
            } catch (error) {
              // Handle error silently
            }
          }

          if (otherNumber.length > 0) {
            // OLX leaks
            const olxLeak: ObjectArrayLeakItem[] = [];
            try {
              const results = await Promise.allSettled(
                otherNumber.map((number) =>
                  post('/api/leak-data/get-olx', { mobile: number.number }),
                ),
              );
              results.forEach((result, index) => {
                olxLeak.push({
                  value: otherNumber[index]?.number,
                  type: otherNumber[index]?.type,
                  data: result.status === 'fulfilled' ? result.value : null,
                });
              });
              setolxLeakData(olxLeak);
            } catch (error) {
              // Handle error silently
            }

            // CBSE leaks
            const cbseLeak: DarkWebItem[] = [];
            try {
              const results = await Promise.allSettled(
                otherNumber.map((number) =>
                  post('/api/leak-data/get-cbse', { mobile: number.number }),
                ),
              );
              results.forEach((result, index) => {
                cbseLeak.push({
                  value: otherNumber[index]?.number,
                  type: otherNumber[index]?.type,
                  data: result.status === 'fulfilled' ? result.value : null,
                });
              });
              setcbseLeakData(cbseLeak);
            } catch (error) {
              // Handle error silently
            }

            // Corporate leaks
            const coperateLeak: DarkWebItem[] = [];
            try {
              const results = await Promise.allSettled(
                otherNumber.map((number) =>
                  post('/api/leak-data/get-corporate', {
                    mobile: number.number,
                  }),
                ),
              );
              results.forEach((result, index) => {
                coperateLeak.push({
                  value: otherNumber[index]?.number,
                  type: otherNumber[index]?.type,
                  data: result.status === 'fulfilled' ? result.value : null,
                });
              });
              setCoperateLeakData(coperateLeak);
            } catch (error) {
              // Handle error silently
            }

            // Zomato leaks
            const zomatoLeak: DarkWebItem[] = [];
            try {
              const results = await Promise.allSettled(
                otherNumber.map((number) =>
                  post('/api/leak-data/get-zomato', { mobile: number.number }),
                ),
              );
              results.forEach((result, index) => {
                zomatoLeak.push({
                  value: otherNumber[index]?.number,
                  type: otherNumber[index]?.type,
                  data: result.status === 'fulfilled' ? result.value : null,
                });
              });
              setZomatoLeakData(zomatoLeak);
            } catch (error) {
              // Handle error silently
            }

            // Job seeker
            const jobSeeker: JobSeekerItem[] = [];
            try {
              const results = await Promise.allSettled(
                otherNumber.map((number) =>
                  post('/api/leak-data/get-jobseeker', {
                    mobile: number.number,
                  }),
                ),
              );
              results.forEach((result, index) => {
                jobSeeker.push({
                  value: otherNumber[index]?.number,
                  type: otherNumber[index]?.type,
                  data: result.status === 'fulfilled' ? result?.value : null,
                });
              });
              setJobSeekerData(jobSeeker);
            } catch (error) {
              // Handle error silently
            }

            // Breach info with +91 prefix
            const numbersWithPrefix = [...otherNumber];
            otherNumber.forEach((number) => {
              if (number?.number?.length === 10) {
                numbersWithPrefix.push({
                  number: '+91' + number.number,
                  type: number.type,
                });
              }
            });

            try {
              const results = await Promise.allSettled(
                numbersWithPrefix.map((number) =>
                  post('/api/mobile/breachinfo', {
                    request_body: number.number,
                    realtimeData: isRealtime,
                  }),
                ),
              );
              results.forEach((result, index) => {
                finalArray.push({
                  value: numbersWithPrefix[index]?.number,
                  type: numbersWithPrefix[index]?.type,
                  data: result.status === 'fulfilled' ? result?.value : null,
                });
              });
            } catch (error) {
              // Handle error silently
            }
          }

          const numbersDetected = getOtherRawPhoneNumbers(
            esicsData,
            gstAdvanceData,
            EquifaxV3Data,
            profileAdvanceData,
            mobileNo,
            false,
            panAllInOneData,
            finalArray,
          );
          const moreNumbersToCall: {
            number: string;
            type: string;
          }[] = [];

          let alreadySeenNumbers = new Set();
          numbersDetected.forEach((item) => {
            if (
              alreadySeenNumbers.has(item.number) ||
              otherNumber.some((existing) => existing.number === item.number)
            ) {
              return;
            }
            alreadySeenNumbers.add(item.number);
            moreNumbersToCall.push({
              number: item.number,
              type: item.type,
            });
            moreNumbersToCall.push({
              number: '+91' + item.number,
              type: item.type,
            });
          });

          setNumbersFound(otherNumber.length + moreNumbersToCall.length);
          try {
            const results = await Promise.allSettled(
              moreNumbersToCall.map((number) =>
                post('/api/mobile/breachinfo', {
                  request_body: number.number,
                  realtimeData: isRealtime,
                }),
              ),
            );
            results.forEach((result, index) => {
              finalArray.push({
                value: moreNumbersToCall[index]?.number,
                type: moreNumbersToCall[index]?.type,
                data: result.status === 'fulfilled' ? result?.value : null,
              });
            });
          } catch (error) {}

          // const emailsDetected = getOtherRawEmails(
          //   esicsData,
          //   gstAdvanceData,
          //   EquifaxV3Data,
          //   profileAdvanceData,
          //   '',
          //   panAllInOneData,
          //   finalArray,
          // );

          // Rapid API search
          // if (emailsDetected.length > 0 || numbersDetected.length > 0) {
          //   const rapidApiResults: RapidApiItem[] = [];
          //   const queries = [
          //     "AND 'email' OR 'address'",
          //     'intex:',
          //     'filetype:pdf OR filetype:doc',
          //   ];

          //   try {
          //     const flatPromises: Promise<RapidSearchAPIType>[] = [];
          //     numbersDetected.forEach((number) => {
          //       queries.forEach((query, index) => {
          //         const q =
          //           index === 1
          //             ? `${query}'${number?.number}'`
          //             : `'${number?.number} '${query}`;
          //         flatPromises.push(
          //           post('/api/secondary/rapid-search', { query: q }),
          //         );
          //       });
          //     });
          //     const numberResults = await Promise.allSettled(flatPromises);
          //     numberResults.forEach((result, index) => {
          //       const correspondingIndex = Math.floor(index / queries.length);
          //       rapidApiResults.push({
          //         value: numbersDetected[correspondingIndex]?.number,
          //         type: numbersDetected[correspondingIndex]?.type,
          //         data:
          //           result.status === 'fulfilled'
          //             ? (result.value as RapidSearchAPIType)
          //             : null,
          //       });
          //     });
          //   } catch (error) {
          //     // Handle error silently
          //   }

          //   try {
          //     const flatPromises2: Promise<RapidSearchAPIType>[] = [];
          //     emailsDetected.forEach((email) => {
          //       queries.forEach((query, index) => {
          //         const q =
          //           index === 1
          //             ? `${query}'${email?.email}'`
          //             : `'${email?.email} '${query}`;
          //         flatPromises2.push(
          //           post('/api/secondary/rapid-search', { query: q }),
          //         );
          //       });
          //     });
          //     const emailsResult = await Promise.allSettled(flatPromises2);
          //     emailsResult.forEach((result, index) => {
          //       const correspondingIndex = Math.floor(index / queries.length);
          //       rapidApiResults.push({
          //         value: emailsDetected[correspondingIndex]?.email,
          //         type: emailsDetected[correspondingIndex]?.type,
          //         data:
          //           result.status === 'fulfilled'
          //             ? (result.value as RapidSearchAPIType)
          //             : null,
          //       });
          //     });
          //   } catch (error) {
          //     // Handle error silently
          //   }
          //   setRapidApiData(rapidApiResults);
          // }
          breachCalledRef.current = true;
          setBreachInfo(finalArray);
          setBreachInfoLoading(false);
        }
      }
    };
    callBreachInfoApi();
  }, [isLoading, mobile360Data]);

  // Ghunt API effect
  useEffect(() => {
    const callGhuntApis = async () => {
      if (!breachInfoLoading) {
        if (totalFoundEmails.length > 0) {
          setGhuntMultipleLoading(true);
          try {
            const results = await Promise.allSettled(
              totalFoundEmails.map((email) =>
                post('/api/ghunt/getEmailDetails', { email: email?.email }),
              ),
            );
            const ghuntData: GhuntData[] = [];
            results.forEach((result) => {
              if (result.status === 'fulfilled') {
                ghuntData.push(result.value?.responseData);
              }
            });
            setGhuntMultipleData(ghuntData);
            setGhuntMultipleLoading(false);
          } catch (error) {
            setGhuntMultipleLoading(false);
          }
        }
      }
    };
    callGhuntApis();
  }, [totalFoundEmails, breachInfoLoading]);

  // Main search handler
  const handleSearch = useCallback(
    async (query: string, _searchFilter: string) => {
      clearOldData();
      if (query.length < 1) {
        return;
      }

      const isValid = isValidIndianMobileNumber(query);
      if (!isValid.result) {
        toast.error(`Invalid mobile ${query.slice(0, 15)}`, { duration: 800 });
        return;
      }
      setMobileNo(isValid.fixedNumber);

      setAllOnLoading();
      let mobile360R: null | { responseData: Mobile360Type } = null;

      try {
        const toastId = toast.loading('fetching data...');
        toastRef.current = toastId;

        const MAXDURATION = 10 * 1000;
        const RETRYINTERVAL = 2000;
        const startTime = Date.now();

        const tryFetch = async () => {
          toast.loading('fetching data...', { id: toastId });
          try {
            const Mobile360Data = await post('/api/mobile/getMobile360Dtls', {
              mobile_number: isValid.fixedNumber,
              realtimeData: isRealtime,
            });
            if (Number(Mobile360Data.responseData?.status) === 1) {
              setMobile360Data(Mobile360Data.responseData);
              mobile360R = Mobile360Data;
              return true;
            }
            mobile360R = null;
            return false;
          } catch (error) {
            if (error instanceof AxiosError) {
              if (error.status === 402) {
                toast.error('Insufficent balance api call failed');
                return true;
              }
            }
            return false;
          }
        };

        const retryUntilSuccess = async () => {
          return new Promise<void>((resolve) => {
            const attempt = async () => {
              const success = await tryFetch();
              if (success || Date.now() - startTime >= MAXDURATION) {
                if (!success) {
                  toast.error('Server Timeout. Try again after some time', {
                    id: toastId,
                  });
                }
                resolve();
              } else {
                toast.loading('API server is not responding', { id: toastId });
                setTimeout(attempt, RETRYINTERVAL);
              }
            };
            attempt();
          });
        };

        await retryUntilSuccess();

        if (!mobile360R) {
          console.log('API failed, loading dummy data for testing...');
          setIsLoading(false);
          toast.success('Using test data since API is not available', {
            id: toastId,
          });
          return;
        }
      } catch (err) {
        if (err instanceof AxiosError) {
          toast.error('Something went wrong');
          return;
        }
        toast.error('Something went wrong');
        setIsLoading(false);
      }
    },
    [clearOldData, setAllOnLoading, isRealtime],
  );

  // Context value
  const contextValue = useMemo<SocketContextType>(
    () => ({
      // Loading states
      isLoading,
      isRealtime,
      upiDetailsLoading,
      olaGeoApiLoading,
      otherAddressOlaLoading,
      breachInfoLoading,
      ghuntMultipleLoading,
      _1tabLoading,
      _2tabLoading,

      // Deep search popup state
      showDeepSearchPopup,
      setShowDeepSearchPopup,
      handleDeepSearch,
      handleDeepSearchConfirm,
      deepSearchDetails,

      // Mobile number
      mobileNo,
      setMobileNo,
      setisRealtime,

      // Primary data
      mobile360Data,
      profileAdvanceData,
      panAllInOneData,
      EquifaxV3Data,
      esicsData,
      verfiyUdyamData,
      gstAdvanceData,
      gstTurnoverData,
      mobileToAccountData,
      upiDetailsData,
      payworldData,
      lastScanData,
      uanProfileLookupData,
      employmentHistoryData,
      mobileToDLAdvance,
      ecomAddresses,

      // Location data
      olaGeoApiData,
      otherAdressOlaData,

      // Vehicle data
      vehiclesData,

      // Breach/Security data
      breachInfo,
      hudsonData,
      hunterVerifyData,
      hunterFindData,
      leakHunterData,
      jobSeekerData,
      holeheData,
      zomatoLeakData,
      coperateLeakData,
      cbseLeakData,
      olxLeakData,
      indiaMartLeakData,
      rapidApiData,
      ghuntMultipleData,

      // Device details
      deviceDetails,

      // Derived/computed data
      breachAddharNumber,
      totalFoundNumbers,
      totalFoundAddresses,
      totalFoundEmails,

      overviewData,

      // Ref values exposed as state
      numbersFound,
      addressesFound,

      // Actions
      handleSearch,
      handleUanSearch,
      clearOldData,
      getImageUrl,
    }),
    [
      isLoading,
      isRealtime,
      upiDetailsLoading,
      olaGeoApiLoading,
      otherAddressOlaLoading,
      breachInfoLoading,
      ghuntMultipleLoading,
      _1tabLoading,
      _2tabLoading,
      showDeepSearchPopup,
      handleDeepSearch,
      handleDeepSearchConfirm,
      deepSearchDetails,
      mobileNo,
      mobile360Data,
      profileAdvanceData,
      panAllInOneData,
      EquifaxV3Data,
      esicsData,
      verfiyUdyamData,
      gstAdvanceData,
      gstTurnoverData,
      mobileToAccountData,
      upiDetailsData,
      payworldData,
      lastScanData,
      uanProfileLookupData,
      employmentHistoryData,
      mobileToDLAdvance,
      ecomAddresses,
      olaGeoApiData,
      otherAdressOlaData,
      vehiclesData,
      breachInfo,
      hudsonData,
      hunterVerifyData,
      hunterFindData,
      leakHunterData,
      jobSeekerData,
      holeheData,
      zomatoLeakData,
      coperateLeakData,
      cbseLeakData,
      olxLeakData,
      indiaMartLeakData,
      rapidApiData,
      ghuntMultipleData,
      deviceDetails,
      breachAddharNumber,
      totalFoundNumbers,
      totalFoundAddresses,
      totalFoundEmails,
      overviewData,
      numbersFound,
      addressesFound,
      handleSearch,
      handleUanSearch,
      clearOldData,
      getImageUrl,
    ],
  );

  return (
    <SocketContext.Provider value={contextValue}>
      {children}
    </SocketContext.Provider>
  );
}

export function useScaninfogaIntelligence() {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error(
      'useScaninfogaIntelligence must be used within a ScaninfogaIntelligenceProvider',
    );
  }
  return context;
}
