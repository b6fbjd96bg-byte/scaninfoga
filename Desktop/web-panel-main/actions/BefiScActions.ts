import { post } from '@/lib/api';
import {
  EmploymentHistoryType,
  EquifaxV3Type,
  MobileToAccountNumberType,
  MobileToDLAdvanceType,
  PanAllInOneType,
  ProfileAdvanceType,
  SingleUpiRes,
  UanProfileLookupType,
  UPIType,
  VerifiedUpiHandles,
} from '@/types/BeFiSc';

export async function getBefiscPanFromAadhaar(
  aadhaarNumber: string,
): Promise<string | null> {
  try {
    let panCardNumber = null;
    const aadhaarToPanResponse = await post('/api/mobile/aadhaar-to-pan', {
      aadhaar: aadhaarNumber,
      realtimeData: false,
    });
    panCardNumber = aadhaarToPanResponse?.responseData?.result?.pan || '';
    if (panCardNumber) {
      return panCardNumber;
    }
    return null;
  } catch (error) {
    return null;
  }
}

export async function getBefiscAcDtlsFromMobNo(
  mobileNo: string,
  realtimeData: boolean,
): Promise<MobileToAccountNumberType | null> {
  try {
    const mobileToAcResponse = await post('/api/mobile/getAcDtlsFromMobNo', {
      mobile_number: mobileNo,
      realtimeData,
    });
    if (mobileToAcResponse?.responseData?.status === 1) {
      return mobileToAcResponse.responseData;
    }
    return null;
  } catch (error) {
    return null;
  }
}

export async function getBefiscProfileAdvance(
  mobileNo: string,
  realtimeData: boolean,
): Promise<ProfileAdvanceType | null> {
  try {
    const ProfileAdvanceRes = await post('/api/mobile/profileadvance', {
      mobile_number: mobileNo,
      realtimeData,
    });
    if (Number(ProfileAdvanceRes.responseData?.status) === 1) {
      return ProfileAdvanceRes.responseData;
    }
    return null;
  } catch (error) {
    return null;
  }
}

export async function getBefiscUpi(
  mobileNo: string,
  realtimeData: boolean = false,
): Promise<UPIType | null> {
  try {
    const UpiDetails = await post('/api/mobile/digitalpayment', {
      mobile_number: mobileNo,
      realtimeData,
    });
    if (UpiDetails.responseStatus?.status === true) {
      return UpiDetails as UPIType;
    }
    return null;
  } catch (error) {
    return null;
  }
}

export async function getBefiscPanAllInOneData(
  pan: string,
  realtimeData: boolean = false,
): Promise<PanAllInOneType | null> {
  try {
    const panResponse = await post('/api/mobile/panallinone', {
      pan_number: pan,
      realtimeData,
    });
    if (panResponse?.responseData?.status === 1) {
      return panResponse.responseData as PanAllInOneType;
    }
    return null;
  } catch (error) {
    return null;
  }
}

export async function getVerifiedUpiHandles(
  mobile_number: string,
  realtimeData: boolean = false,
): Promise<VerifiedUpiHandles[] | []> {
  try {
    const res = await post('/api/mobile/get-verify-upi-handles', {
      mobile_number,
      realtimeData,
    });
    if (res?.responseStatus?.status) {
      return res?.responseData as VerifiedUpiHandles[];
    }
    return [];
  } catch (error) {
    return [];
  }
}

export async function getBefiScSingleUpiData(
  upi_id: string,
  realtimeData: boolean = false,
): Promise<SingleUpiRes | null> {
  try {
    const res = await post('/api/mobile/upi-digital-payment', {
      upi_id,
      realtimeData,
    });
    if (res?.responseStatus?.status) {
      return res?.responseData as SingleUpiRes;
    }
    return null;
  } catch (error) {
    return null;
  }
}

export async function getBefiscEquifaxV3Data(
  name: string,
  mobile: string,
  pan: string,
  realtimeData: boolean = false,
): Promise<EquifaxV3Type | null> {
  try {
    const equifaxRes = await post('/api/mobile/equifaxv3', {
      name,
      mobile,
      pan,
      realtimeData,
    });
    if (
      equifaxRes.responseData?.status === 1 ||
      equifaxRes.responseData?.status === 2
    ) {
      return equifaxRes.responseData as EquifaxV3Type;
    }
    return null;
  } catch (error) {
    return null;
  }
}

export async function getBefiscDLAdvanceData(
  mobile: string,
): Promise<MobileToDLAdvanceType[] | null> {
  try {
    const dlAdvanceResponse = await post(
      '/api/mobile/mobile-to-dl-advance-full-data',
      { mobile },
    );
    if (dlAdvanceResponse?.responseData) {
      return dlAdvanceResponse?.responseData as MobileToDLAdvanceType[];
    }
    return null;
  } catch (error) {
    return null;
  }
}

export async function getBefiscEmplymentHistoryData(
  uanNumber: string,
  isRealtime: boolean,
): Promise<EmploymentHistoryType | null> {
  try {
    const employmentHistoryResponse = await post(
      '/api/mobile/employment-history',
      {
        uan: uanNumber,
        realtimeData: isRealtime,
      },
    );
    if (
      employmentHistoryResponse?.responseData?.status === 1 ||
      employmentHistoryResponse?.responseData?.status === 2
    ) {
      return employmentHistoryResponse?.responseData as EmploymentHistoryType;
    }
    return null;
  } catch (error) {
    return null;
  }
}

export async function getBefiscProfileLookUPData(
  uanNumber: string,
  isRealtime: boolean,
): Promise<UanProfileLookupType | null> {
  try {
    const profileLookupResponse = await post(
      '/api/mobile/employment-profile-lookup',
      {
        uan: uanNumber,
        realtimeData: isRealtime,
      },
    );
    if (
      profileLookupResponse?.responseData?.status === 1 ||
      profileLookupResponse?.responseData?.status === 2
    ) {
      return profileLookupResponse?.responseData as UanProfileLookupType;
    }
    return null;
  } catch (error) {
    return null;
    // Handle error silently
  }
}
