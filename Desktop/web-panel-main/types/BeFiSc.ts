export interface ChallanType {
  responseStatus: {
    status: boolean;
    message: string;
  };
  responseData: Array<{
    datetime: string;
    data: {
      result: Array<{
        rto: string;
        state: string;
        amount: number;
        number: number;
        pdfUrl: string;
        recieptUrl: string;
        accused_name: string;
        challan_date: string;
        challan_place: string;
        court_challan: boolean;
        upstream_code: string;
        challan_number: string;
        challan_status: string;
        offense_details: string;
        challan_date_time: string;
        offence_details_list: string[];
      }>;
      status: number;
      message: string;
      api_name: string;
      billable: boolean;
      api_category: string;
    };
  }>;
}

export interface RCVerifyType {
  responseStatus: {
    status: boolean;
    message: string;
  };
  responseData: {
    datetime: string;
    data: {
      result: {
        pan: string;
        dl_no: string;
        email: string;
        state: string;
        width: string;
        height: string;
        length: string;
        mobile: string;
        status: string;
        aadhaar: string;
        financer: {
          op_dt: string;
          hp_type: string;
          financer_name: string;
          financer_state: string;
          financer_pincode: string;
          hypothecation_dt: string;
          financer_district: string;
          financer_full_address: string;
          financer_address_line1: string;
          financer_address_line2: string;
          financer_address_line3: string;
        };
        fit_upto: string;
        tax_mode: string;
        voter_id: string;
        ac_fitted: string;
        insurance: {
          opdt: string;
          company: string;
          validFrom: string;
          validTill: string;
          policyNumber: string;
          insurance_company_code: string;
          month_year_remaining_for_insurance_exp: string;
        };
        user_name: string;
        floor_area: string;
        model_code: string;
        state_code: string;
        vehicle_hp: string;
        expiry_date: string;
        father_name: string;
        office_code: string;
        office_name: string;
        passport_no: string;
        sale_amount: string;
        tax_details: {
          reg_no: string;
          rcpt_dt: string;
          rcpt_no: string;
          tax_amt: string;
          tax_fine: string;
          tax_from: string;
          tax_mode: string;
          tax_upto: string;
          collected_by: string;
          payment_mode: string;
        };
        vehicle_age: string;
        audio_fitted: string;
        pucc_details: {
          op_dt: string;
          pucc_no: string;
          pucc_from: string;
          pucc_upto: string;
          pucc_centreno: string;
        };
        vehicle_type: string;
        video_fitted: string;
        annual_income: string;
        engine_number: string;
        purchase_date: string;
        vehicle_color: string;
        chassis_number: string;
        dealer_details: {
          dealer_code: string;
          dealer_name: string;
          dealer_pincode: string;
          dealer_district: string;
          dealer_address_line1: string;
          dealer_address_line2: string;
          dealer_address_line3: string;
        };
        permit_details: string;
        ration_card_no: string;
        reg_type_descr: string;
        imported_vehicle: string;
        owner_code_descr: string;
        vehicle_category: string;
        vehicle_financed: boolean;
        insurance_expired: string;
        norms_description: string;
        registration_date: string;
        vehicle_wheelbase: string;
        vehicle_make_model: string;
        registration_number: string;
        user_present_address: string;
        vehicle_gross_weight: string;
        vehicle_owner_number: number;
        body_type_description: string;
        user_permanent_address: string;
        vehicle_cubic_capacity: string;
        vehicle_stand_capacity: string;
        vehicle_unladen_weight: string;
        vehicle_fitness_expired: string;
        vehicle_fuel_description: string;
        vehicle_seating_capacity: string;
        vehicle_sleeper_capacity: string;
        vehicle_class_description: string;
        vehicle_gross_comb_weight: string;
        vehicle_maker_description: string;
        vehicle_manufactured_date: string;
        vehicle_number_of_cylinders: string;
      };
      status: number;
      message: string;
      api_name: string;
      billable: boolean;
      api_category: string;
    };
  }[];
}

export interface VerifiedUpiHandles {
  upi: string;
  name: string;
  platform: string;
  upi_handle: string;
}

export interface MobileToDLAdvanceType {
  datetime: string;
  data: {
    result: {
      state: string;
      status: string;
      category: string;
      user_dob: string;
      dl_number: string;
      user_image: string;
      expiry_date: string;
      issued_date: string;
      endorse_date: string;
      user_address: {
        pin: string;
        type: string;
        state: string;
        country: string;
        district: string;
        addressLine1: string;
        completeAddress: string;
      }[];
      endorse_number: string;
      status_details: {
        to: string;
        from: string;
        remarks: string;
      };
      user_full_name: string;
      user_blood_group: string;
      father_or_husband: string;
      transport_validity: {
        to: string;
        from: string;
      };
      non_transport_validity: {
        to: string;
        from: string;
      };
      vehicle_category_details: {
        cov: string;
        issueDate: string;
        expiryDate: string;
      }[];
    };
    status: number;
    message: string;
    api_name: string;
    billable: boolean;
    api_category: string;
  };
}

export interface Mobile360Type {
  api_category: 'Fraud Check';
  api_name: 'Mobile 360';
  billable: true;
  message: 'Success';
  status: number;
  mobileNumber: string;
  result: {
    digital_payment_id_info: {
      data: {
        name: string;
        branch: string;
        address: string;
        state: string;
        contact: string;
        city: string;
        centre: string;
        district: string;
        bank: string;
      };
    };
    lpg_info: {
      code: 'SUC';
      data: Array<{
        gas_provider: string;
        name: string;
        consumer_details: {
          consumer_mobile: string;
          consumer_id: string;
          consumer_status: string;
          consumer_type: string;
        };
        address: string;
        distributor_details: {
          distributor_code: string;
          distributor_name: string;
          distributor_contact: string;
          distributor_address: string;
        };
      }>;
    };
    msme_info: {
      code: 'SUC';
      data: Array<{
        udyam_number: string;
        enterprise_name: string;
      }>;
    };
    epfo_info: {
      code: 'SUC';
      data: string[];
    };
    director_pan_info: {
      code: 'SUC';
      data: string[];
    };
    din_info: {
      code: 'SUC';
      data: Array<{
        pan: string;
        data: {
          name: string;
          din: string;
        };
      }>;
    };
    telco_info: {
      code: string;
      data: {
        is_valid: boolean;
        subscriber_status: string;
        connection_status: {
          status_code: string;
          error_code_id: string;
        };
        connection_type: string;
        msisdn: {
          msisdn_country_code: 'IN';
          msisdn: string;
          type: string;
          mnc: string;
          imsi: string;
          mcc: string;
          mcc_mnc: string;
        };
        current_service_provider: {
          network_prefix: string;
          network_name: string;
          network_region: string;
          mcc: string;
          mnc: string;
          country_prefix: string;
          country_code: string;
          country_name: string;
        };
        original_service_provider: {
          network_prefix: string;
          network_name: string;
          network_region: string;
          mcc: string;
          mnc: string;
          country_prefix: string;
          country_code: string;
          country_name: string;
        };
        is_roaming: boolean;
        roaming_service_provider: {
          network_prefix: string;
          network_name: string;
          network_region: string;
          mcc: string;
          mnc: string;
          country_prefix: string;
          country_code: string;
          country_name: string;
        };
      };
    };
    mobile_age_info: {
      code: string;
      data: {
        is_ported: string;
        mobile_age: string;
        number_active: string;
        number_valid: string;
        ported_region: string;
        ported_telecom: string;
        region: string;
        roaming: string;
        telecom: string;
      };
    };
    gst_list: {
      data: string[];
    };
    iec_list: {
      data: [];
    };
    whatsapp_info: {
      data: {
        status: string;
        is_business: string;
      };
    };
    revoke_info: {
      data: {
        revoke_date: string;
        revoke_status: string;
      };
    };
    esic_info: {
      data: {
        ifsc: string;
        name: string;
        mobile: string;
        document: string;
        bank_name: string;
        uan_number: string;
        branch_name: string;
        esic_number: string;
        employer_code: string;
        employer_name: string;
        account_number: string;
        bank_account_status: string;
      }[];
    };
    key_highlights: {
      digital_payment_id_name: string;
      gas_connection_found: string;
      udyam_numbers: string[];
      gst_numbers: string[];
      din_numbers: string[];
      esic_number: string[];
      ie_codes: [];
      connection_type: string;
      whatsapp_business_account_status: string;
      age_of_mobile: string;
      active_status: string;
      revoke_date: string;
    };
  };
}

export interface RazorPayUpiType {
  responseStatus: {
    status: boolean;
    message: string;
  };
  responseData: {
    count: number;
    datetime_list: string[];
    datetime: string;
    data: {
      UPI: boolean;
      BANK: string;
      CITY: string;
      IFSC: string;
      IMPS: boolean;
      MICR: string;
      NEFT: boolean;
      RTGS: boolean;
      STATE: string;
      SWIFT: string | null;
      BRANCH: string;
      CENTRE: string;
      ADDRESS: string;
      CONTACT: string;
      ISO3166: string;
      BANKCODE: string;
      DISTRICT: string;
    };
  };
}

export interface SingleUpiRes {
  success: boolean;
  upi_handle: string;
  platform: string;
  data: {
    txn_id: string;
    api_category: string;
    api_name: string;
    billable: boolean;
    message: string;
    status: number;
    result: {
      name: string;
      bank: string;
      branch: string;
      center: string;
      district: string;
      state: string;
      address: string;
      contact: string;
      city: string;
    };
    datetime: string;
  };
}

export interface UPIType {
  responseStatus: {
    status: boolean;
    message: string;
  };
  responseData: {
    [upiId: string]: {
      success: boolean;
      upi_handle: string;
      platform: string;
      data: {
        txn_id: string;
        api_category: string;
        api_name: string;
        billable: boolean;
        message: string;
        status: number;
        result: {
          name: string;
          bank: string;
          branch: string;
          center: string;
          district: string;
          state: string;
          address: string;
          contact: string;
          city: string;
        };
        datetime: string;
      };
    };
  };
}

export interface GstVerificationAdvanceType {
  api_category: string;
  api_name: string;
  billable: boolean;
  txn_id: string;
  message: string;
  status: number;
  datetime: string;
  result: {
    aggregate_turn_over: string;
    authorized_signatory: string[];
    business_constitution: string;
    business_details: {
      bzsdtls: {
        gdes: string;
        hsncd: string;
      }[];
      bzgddtls: {
        gdes: string;
        hsncd: string;
      }[];
    };
    business_nature: string[];
    can_flag: string;
    central_jurisdiction: string;
    compliance_rating: string;
    current_registration_status: string;
    filing_status: {
      fy: string;
      taxp: string;
      mof: string;
      dof: string;
      rtntype: string;
      arn: string;
      status: string;
    }[][];
    gstin: string;
    is_field_visit_conducted: string;
    legal_name: string;
    mandate_e_invoice: string;
    other_business_address: Record<string, unknown>;
    primary_business_address: {
      business_nature: string;
      detailed_address: string;
      last_updated_date: string;
      registered_address: string;
    };
    register_cancellation_date: string;
    register_date: string;
    state_jurisdiction: string;
    tax_payer_type: string;
    trade_name: string;
    gross_total_income: string;
    gross_total_income_financial_year: string;
    business_email: string;
    business_mobile: string;
  };
}

export interface VerifyUdyamType {
  api_category: string;
  api_name: string;
  billable: boolean;
  txn_id: string;
  message: string;
  status: number;
  datetime: string;
  result: {
    enterprise_name: string;
    organisation_type: string;
    service_type: string;
    gender: string;
    social_category: string;
    date_of_incorporation: string;
    date_of_commencement: string;
    address: {
      flat_no: string;
      building: string;
      village: string;
      block: string;
      street: string;
      district: string;
      city: string;
      state: string;
      pin: string;
    };
    mobile: string;
    email: string;
    plant_details: {
      unit_name: string;
      flat: string;
      building: string;
      village: string;
      block: string;
      road: string;
      district: string;
      city: string;
      state: string;
      pin: string;
    }[];
    enterprise_type: {
      classification_year: string;
      enterprise_type: string;
      classification_date: string;
    }[];
    nic_code: {
      nic_2_digit: string;
      nic_4_digit: string;
      nic_5_digit: string;
      activity: string;
      date: string;
    }[];
    dic: string;
    'msme-dfo': string;
    date_of_udyam_registeration: string;
  };
}

export interface GstTurnoverType {
  api_category: string;
  api_name: string;
  billable: boolean;
  txn_id: string;
  message: string;
  status: number;
  datetime: string;
  result: {
    gst_estimated_total: string;
    gst_filed_total: string;
    year: string;
    filing_date: string;
    pan_estimated_total: string;
    pan_filed_total: string;
    gst_status: string;
    legal_name: string;
    trade_name: string;
    register_date: string;
    tax_payer_type: string;
    authorized_signatory: string[];
    business_nature: string[];
  };
}

export interface EsicDetailsType {
  txn_id: string;
  api_category: string;
  api_name: string;
  billable: boolean;
  message: string;
  status: number;
  datetime: string;
  result: {
    esic_number: string;
    esic_details: {
      gender: string;
      esic_status: string;
      age: string;
      esic_number: string;
      name: string;
      employer_code: string;
      employer_name: string;
      mobile: string;
      uan_number: string;
      bank_name: string;
      branch_name: string;
      bank_account_status: string;
      date_of_birth: string;
      uhid_number: string;
      dispensary_name: string;
      disability_type: string;
      first_date_of_appointment: string;
      registration_date: string;

      employer_details: {
        email: string;
        state: string;
        mobile: string;
        address: string;
        pincode: string;
        district: string;
        employer_code: string;
        employer_name: string;
      };
    }[];
  };
}

export interface Verify_UPI_ID_Type {
  success: boolean;
  data: {
    message: string;
    vpa_holder_name: string;
  };
}

export interface ProfileAdvanceType {
  txn_id: string;
  api_category: string;
  api_name: string;
  billable: boolean;
  message: string;
  status: number;
  datetime: string;
  result: {
    personal_information: {
      full_name: string;
      gender: string;
      age: string;
      date_of_birth: string;
      income: string;
    };
    alternate_phone: {
      serial_number: string;
      value: string;
    }[];
    email: {
      serial_number: string;
      value: string;
    }[];
    address: {
      detailed_address: string;
      city: string;
      state: string;
      pincode: string;
      type: string;
      date_of_reporting: string;
    }[];
    document_data: {
      pan: [
        {
          serial_number: string;
          value: string;
        },
      ];
      voter_id: [
        {
          value: string;
          serial_number: string;
        },
      ];
      driving_license: [
        {
          value: string;
          serial_number: string;
        },
      ];
    };
  };
}

export interface MobileToAccountNumberType {
  txn_id: string;
  api_category: string;
  api_name: string;
  billable: boolean;
  message: string;
  status: number;
  datetime: string;
  result: {
    account_details: {
      account_ifsc: string;
      account_number: string;
      amount_deposited: string;
    };
    vpa_details: {
      account_holder_name: string;
      vpa: string;
    };
  };
}
export interface EquifaxV3Type {
  result: {
    htmlUrl: string;
    cibilData: {
      GetCustomerAssetsResponse: {
        ResponseKey: string;
        ResponseStatus: string;
        GetCustomerAssetsSuccess: {
          Asset: {
            Type: string;
            Status: string;
            AssetId: string;
            CreationDate: string;
            ExpirationDate: string;
            SafetyCheckFailure: boolean;
            TrueLinkCreditReport: {
              Frozen: string;
              Message: {
                Code: {
                  rank: string;
                  symbol: string;
                  description: string;
                  abbreviation: string;
                };
                Type: {
                  rank: string;
                  symbol: string;
                  description: string;
                  abbreviation: string;
                };
                text: string;
              };
              Sources: {
                Source: {
                  Bureau: {
                    rank: string;
                    symbol: string;
                    description: string;
                    abbreviation: string;
                  };
                  InquiryDate: string;
                  OriginalData: string;
                };
              };
              Borrower: {
                Birth: {
                  age: string;
                  date: string;
                  Source: {
                    Bureau: {
                      rank: string;
                      symbol: string;
                      description: string;
                      abbreviation: string;
                    };
                    Locale: string;
                    Reference: string;
                    BorrowerKey: string;
                    InquiryDate: string;
                  };
                  BirthDate: {
                    day: string;
                    year: string;
                    month: string;
                  };
                  partitionSet: string;
                };
                Gender: string;
                Employer: {
                  name: string;
                  Source: {
                    Bureau: {
                      rank: string;
                      symbol: string;
                      description: string;
                      abbreviation: string;
                    };
                    Locale: string;
                    Reference: string;
                    BorrowerKey: string;
                    InquiryDate: string;
                  };
                  income: string;
                  account: string;
                  dateReported: string;
                  partitionSet: string;
                  serialNumber: string;
                  CreditAddress: {
                    City: string;
                    Region: string;
                    PostalCode: string;
                    AddressType: string;
                    StreetAddress: string;
                  };
                  OccupationCode: {
                    rank: string;
                    symbol: string;
                    description: string;
                    abbreviation: string;
                  };
                  NetGrossIndicator: {
                    rank: string;
                    symbol: string;
                    description: string;
                    abbreviation: string;
                  };
                  IncomeFreqIndicator: {
                    rank: string;
                    symbol: string;
                    description: string;
                    abbreviation: string;
                  };
                };
                CreditScore: {
                  Source: {
                    Bureau: {
                      rank: string;
                      symbol: string;
                      description: string;
                      abbreviation: string;
                    };
                    Locale: string;
                    Reference: string;
                    BorrowerKey: string;
                    InquiryDate: string;
                  };
                  riskScore: string;
                  scoreName: string;
                  NoScoreReason: {
                    rank: string;
                    symbol: string;
                    description: string;
                    abbreviation: string;
                  };
                  populationRank: string;
                  CreditScoreModel: {
                    rank: string;
                    symbol: string;
                    description: string;
                    abbreviation: string;
                  };
                  CreditScoreFactor: {
                    Factor: {
                      rank: string;
                      symbol: string;
                      description: string;
                      abbreviation: string;
                    };
                    FactorText: string[];
                    bureauCode: string;
                  }[];
                };
                borrowerKey: string;
                BorrowerName: {
                  Name: {
                    Surname: string;
                    Forename: string;
                  };
                  Source: {
                    Bureau: {
                      rank: string;
                      symbol: string;
                      description: string;
                      abbreviation: string;
                    };
                    Locale: string;
                    Reference: string;
                    BorrowerKey: string;
                    InquiryDate: string;
                  };
                  NameType: {
                    rank: string;
                    symbol: string;
                    description: string;
                    abbreviation: string;
                  };
                  partitionSet: string;
                };
                EmailAddress: { Email: string; serialNumber: string }[];
                BorrowerAddress: {
                  Origin: {
                    rank: string;
                    symbol: string;
                    description: string;
                    abbreviation: string;
                  };
                  Source: {
                    Bureau: {
                      rank: string;
                      symbol: string;
                      description: string;
                      abbreviation: string;
                    };
                    Locale: string;
                    Reference: string;
                    BorrowerKey: string;
                    InquiryDate: string;
                  };
                  Dwelling: {
                    rank: string;
                    symbol: string;
                    description: string;
                    abbreviation: string;
                  };
                  Ownership: {
                    rank: string;
                    symbol: string;
                    description: string;
                    abbreviation: string;
                  };
                  enrichMode: string;
                  addressOrder: string;
                  dateReported: string;
                  partitionSet: string;
                  CreditAddress: {
                    City: string;
                    Region: string;
                    PostalCode: string;
                    AddressType: string;
                    SerialNumber: string;
                    StreetAddress: string;
                  };
                }[];
                CreditStatement: {
                  Source: {
                    Bureau: {
                      rank: string;
                      symbol: string;
                      description: string;
                      abbreviation: string;
                    };
                    Locale: string;
                    Reference: string;
                    BorrowerKey: string;
                    InquiryDate: string;
                  };
                  statement: string;
                  dateUpdated: string;
                  StatementType: {
                    rank: string;
                    symbol: string;
                    description: string;
                    abbreviation: string;
                  };
                };
                BorrowerTelephone: {
                  Source: {
                    Bureau: {
                      rank: string;
                      symbol: string;
                      description: string;
                      abbreviation: string;
                    };
                    Locale: string;
                    Reference: string;
                    BorrowerKey: string;
                    InquiryDate: string;
                  };
                  PhoneType: {
                    rank: string;
                    symbol: string;
                    description: string;
                    abbreviation: string;
                  };
                  enrichMode: string;
                  PhoneNumber: {
                    Number: string;
                    SerialNumber: string;
                  };
                  partitionSet: string;
                }[];
                IdentifierPartition: {
                  Identifier: {
                    ID: {
                      Id: string;
                      IdentifierName: string;
                      SerialNumber?: string;
                    };
                    Source: {
                      Bureau: {
                        rank: string;
                        symbol: string;
                        description: string;
                        abbreviation: string;
                      };
                      Locale: string;
                      Reference: string;
                      BorrowerKey: string;
                      InquiryDate: string;
                    };
                    enrichMode?: string;
                  }[];
                };
              };
              ReferenceKey: string;
              FraudIndicator: boolean;
              currentversion: string;
              InquiryPartition: {
                Inquiry: {
                  Source: {
                    Bureau: {
                      rank: string;
                      symbol: string;
                      description: string;
                      abbreviation: string;
                    };
                    Locale: string;
                    Reference: string;
                    BorrowerKey: string;
                    InquiryDate: string;
                  };
                  amount: string;
                  bureau: string;
                  description: string;
                  inquiryDate: string;
                  inquiryType: string;
                  IndustryCode: {
                    rank: string;
                    symbol: string;
                    description: string;
                    abbreviation: string;
                  };
                  enqControlNum: string;
                  subscriberName: string;
                  subscriberNumber: string;
                };
              }[];
              DeceasedIndicator: boolean;
              SafetyCheckPassed: boolean;
              TradeLinePartition: {
                Tradeline: {
                  Source: {
                    Bureau: {
                      rank: string;
                      symbol: string;
                      description: string;
                      abbreviation: string;
                    };
                    Locale: string;
                    Reference: string;
                    BorrowerKey: string;
                    InquiryDate: string;
                  };
                  branch: string;
                  bureau: string;
                  position: string;
                  PayStatus: {
                    rank: string;
                    symbol: string;
                    description: string;
                    abbreviation: string;
                  };
                  OpenClosed: {
                    rank: string;
                    symbol: string;
                    description: string;
                    abbreviation: string;
                  };
                  dateOpened: string;
                  DisputeFlag: {
                    rank: string;
                    symbol: string;
                    description: string;
                    abbreviation: string;
                  };
                  highBalance: string;
                  GrantedTrade: {
                    TermType: {
                      rank: string;
                      symbol: string;
                      description: string;
                      abbreviation: string;
                    };
                    CashLimit: string;
                    EMIAmount: string;
                    CreditType: {
                      rank: string;
                      symbol: string;
                      description: string;
                      abbreviation: string;
                    };
                    collateral: string;
                    termMonths: string;
                    AccountType: {
                      rank: string;
                      symbol: string;
                      description: string;
                      abbreviation: string;
                    };
                    CreditLimit: string;
                    interestRate: string;
                    serialNumber: string;
                    amountPastDue: string;
                    CollateralType: {
                      rank: string;
                      symbol: string;
                      description: string;
                      abbreviation: string;
                    };
                    WorstPayStatus: {
                      rank: string;
                      symbol: string;
                      description: string;
                      abbreviation: string;
                    };
                    PayStatusHistory: {
                      status: string;
                      endDate: string;
                      startDate: string;
                      MonthlyPayStatus: { date: string; status: string }[];
                    };
                    PaymentFrequency: {
                      rank: string;
                      symbol: string;
                      description: string;
                      abbreviation: string;
                    };
                    actualPaymentAmount: string;
                    dateLastPayment?: string;
                  };
                  IndustryCode: {
                    rank: string;
                    symbol: string;
                    description: string;
                    abbreviation: string;
                  };
                  creditorName: string;
                  dateReported: string;
                  accountNumber: string;
                  accountsSoldTo: string;
                  currentBalance: string;
                  subscriberCode: string;
                  thirdPartyName: string;
                  AccountCondition: {
                    rank: string;
                    symbol: string;
                    description: string;
                    abbreviation: string;
                  };
                  noOfParticipants: string;
                  settlementAmount: string;
                  AccountDesignator: {
                    rank: string;
                    symbol: string;
                    description: string;
                    abbreviation: string;
                  };
                  writtenOffAmtTotal: string;
                  writtenOffPrincipal: string;
                  VerificationIndicator: {
                    rank: string;
                    symbol: string;
                    description: string;
                    abbreviation: string;
                  };
                  dateAccountStatus?: string;
                };
                accountTypeSymbol: string;
                accountTypeDescription: string;
                accountTypeAbbreviation: string;
              }[];
            };
          };
        };
      };
    };
    client_id: string;
  };
  status: number;
  txn_id: string;
  message: string;
  api_name: string;
  billable: boolean;
  datetime: string;
  api_category: string;
}

export interface VehicleSearchType {
  txn_id: string;
  api_name: string;
  api_category: string;
  billable: boolean;
  message: string;
  status: number;
  result: {
    registration_number: string;
    registration_date: string;
    vehicle_owner_number: number;
    user_name: string;
    father_name: string;
    user_present_address: string;
    user_permanent_address: string;
    mobile: string;
    email: string;
    pan: string;
    aadhaar: string;
    passport_no: string;
    ration_card_no: string;
    voter_id: string;
    dl_no: string;
    state: string;
    vehicle_class_description: string;
    chassis_number: string;
    engine_number: string;
    vehicle_maker_description: string;
    vehicle_make_model: string;
    body_type_description: string;
    vehicle_number_of_cylinders: string;
    vehicle_seating_capacity: string;
    vehicle_stand_capacity: string;
    vehicle_unladen_weight: string;
    vehicle_fuel_description: string;
    vehicle_color: string;
    norms_description: string;
    vehicle_wheelbase: string;
    vehicle_cubic_capacity: string;
    vehicle_category: string;
    financer: {
      hp_type: string;
      financer_name: string;
      financer_address_line1: string;
      financer_address_line2: string;
      financer_address_line3: string;
      financer_district: string;
      financer_pincode: string;
      financer_state: string;
      financer_full_address: string;
      hypothecation_dt: string;
      op_dt: string;
    };
    insurance: {
      policyNumber: string;
      company: string;
      insurance_company_code: string;
      opdt: string;
      validTill: string;
      validFrom: string;
      month_year_remaining_for_insurance_exp: string;
    };
    fit_upto: string;
    state_code: string;
    status: string;
    vehicle_gross_weight: string;
    vehicle_manufactured_date: string;
    vehicle_sleeper_capacity: string;
    vehicle_type: string;
    insurance_expired: string;
    vehicle_fitness_expired: string;
    vehicle_age: string;
    tax_details: {
      reg_no: string;
      tax_mode: string;
      payment_mode: string;
      tax_amt: string;
      tax_fine: string;
      rcpt_dt: string;
      tax_from: string;
      tax_upto: string;
      collected_by: string;
      rcpt_no: string;
    };
    pucc_details: {
      pucc_from: string;
      pucc_upto: string;
      pucc_centreno: string;
      pucc_no: string;
      op_dt: string;
    };
    vehicle_financed: string;
    expiry_date: string;
    permit_details: string;
    office_code: string;
    office_name: string;
    purchase_date: string;
    owner_code_descr: string;
    reg_type_descr: string;
    model_code: string;
    vehicle_hp: string;
    vehicle_gross_comb_weight: string;
    floor_area: string;
    ac_fitted: string;
    audio_fitted: string;
    video_fitted: string;
    dealer_details: {
      dealer_code: string;
      dealer_name: string;
      dealer_address_line1: string;
      dealer_address_line2: string;
      dealer_address_line3: string;
      dealer_district: string;
      dealer_pincode: string;
    };
    sale_amount: string;
    length: string;
    width: string;
    height: string;
    annual_income: string;
    imported_vehicle: string;
    tax_mode: string;
  };
  datetime: string;
}

export interface EmploymentHistoryType {
  api_category: string;
  api_name: string;
  billable: boolean;
  message: string;
  status: number;
  result: {
    uan: string;
    name: string;
    guardian_name: string;
    employment_history: {
      establishment_name: string;
      member_id: string;
      date_of_joining: string;
      date_of_exit: string;
    }[];
  };
  datetime: string;
}

export interface UanProfileLookupType {
  api_category: string;
  api_name: string;
  billable: boolean;
  message: string;
  status: number;
  result: {
    est_details: {
      incrop_ADDRESS2: string;
      incrop_ADDRESS1: string;
      est_ID: string;
      est_NAME: string;
      state_NAME: string;
      incrop_CITY: string;
    };
    aadhaar: string;
    bank_account_number: string;
    ifsc: string;
    name: string;
    father_or_husband_name: string;
    father_or_husband: string;
    bank_name: string;
    bank_location: string;
    gender: string;
    pan: string;
    mobile: string;
    member_ID: string;
    email: string | null;
    dob: string;
    doj_EPF: string;
    doj_EPS: string;
    doe_EPS: string | null;
    doe_EPF: string | null;
  };
  datetime: string;
}

export interface PanAllInOneType {
  status: number;
  txn_id: string;
  message: string;
  api_name: string;
  billable: boolean;
  datetime: string;
  api_category: string;
  result: {
    dob: string;
    tax: boolean;
    email: string | null;
    fname: string;
    gender: string;
    address: {
      zip: string;
      city: string;
      full: string;
      state: string;
      line_1: string;
      line_2: string;
      country: string;
      street_name: string;
    };
    category: string;
    din_info: {
      din: string;
      company_list: any[];
      dinAllocationDate: string;
    };
    full_name: string;
    less_info: boolean;
    pan_number: string;
    is_director: {
      info: any[];
      found: string;
    };
    phone_number: string | null;
    aadhaar_linked: boolean;
    masked_aadhaar: string;
    full_name_split: [string, string, string];
    is_sole_proprietor: {
      info: any[];
      found: string;
    };
  };
}

export interface UanHistoryType {
  txnId: string;
  apiCategory: string;
  apiName: string;
  billable: boolean;
  message: string;
  status: number;
  datetime: string;
  result: {
    name: string;
    dob: string;
    employmentHistory: {
      companyName: string;
      companyAddress: string;
    }[];
  };
}
