import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

// Fallback for production builds
const getJsPDF = () => {
  try {
    return jsPDF;
  } catch (error) {
    console.error('jsPDF not available:', error);
    throw new Error('PDF library not loaded');
  }
};

const getHtml2Canvas = () => {
  try {
    return html2canvas;
  } catch (error) {
    console.error('html2canvas not available:', error);
    throw new Error('Canvas library not loaded');
  }
};

// --- Complete API Data Fetching Function ---
const fetchAllReportData = async (mobileNumber: string) => {
  const API_BASE_URL = 'https://api.scaninfoga.com';

  try {
    console.log('Fetching complete data from all APIs...');

    // Individual API calls with error handling
    const fetchWithFallback = async (
      endpoint: string,
      payload: any,
      fallbackData: any,
    ) => {
      try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();
        console.log(`✅ ${endpoint} data fetched successfully`);
        return data;
      } catch (error) {
        console.warn(`⚠️ ${endpoint} failed, using fallback data:`, error);
        return fallbackData;
      }
    };

    // Fallback data for all endpoints
    const fallbackPersonalInfo = {
      name: 'N/A',
      age: 'N/A',
      gender: 'N/A',
      mobile: mobileNumber,
    };
    const fallbackAddressInfo = {
      full_address: 'N/A',
      city: 'N/A',
      state: 'N/A',
    };
    const fallbackDocumentData = { pan_number: 'N/A', aadhaar_linked: 'N/A' };
    const fallbackGstInfo = { gst_number: 'N/A', udyam_number: 'N/A' };
    const fallbackEsicInfo = { uan_number: 'N/A', esic_status: 'N/A' };
    const fallbackFinancialInfo = {
      bank_details: 'N/A',
      loan_details: 'N/A',
      credit_score: 'N/A',
    };
    const fallbackBusinessInfo = {
      business_name: 'N/A',
      gst_status: 'N/A',
      udyam_status: 'N/A',
    };
    const fallbackDigitalInfo = {
      social_media: 'N/A',
      email_accounts: 'N/A',
      digital_footprint: 'N/A',
    };
    const fallbackBreachInfo = {
      breach_count: 'N/A',
      leaked_data: 'N/A',
      compromised_accounts: 'N/A',
    };
    const fallbackGoogleInfo = {
      google_profile: 'N/A',
      google_activity: 'N/A',
      google_services: 'N/A',
    };

    // Saari API calls parallel mein with fallbacks
    const [
      personalInfo,
      addressInfo,
      documentData,
      gstInfo,
      esicInfo,
      financialInfo,
      businessInfo,
      digitalInfo,
      breachInfo,
      googleInfo,
    ] = await Promise.all([
      fetchWithFallback(
        '/api/digital-intelligence/get-personal-info',
        { mobile_number: mobileNumber },
        fallbackPersonalInfo,
      ),
      fetchWithFallback(
        '/api/digital-intelligence/get-address',
        { mobile_number: mobileNumber },
        fallbackAddressInfo,
      ),
      fetchWithFallback(
        '/api/digital-intelligence/get-document-data',
        { mobile_number: mobileNumber },
        fallbackDocumentData,
      ),
      fetchWithFallback(
        '/api/digital-intelligence/get-gst-udyam-iec',
        { mobile_number: mobileNumber },
        fallbackGstInfo,
      ),
      fetchWithFallback(
        '/api/digital-intelligence/get-esic-uan',
        { mobile_number: mobileNumber },
        fallbackEsicInfo,
      ),
      fetchWithFallback(
        '/api/mobile/getAcDtlsFromMobNo',
        { mobile_number: mobileNumber },
        fallbackFinancialInfo,
      ),
      fetchWithFallback(
        '/api/mobile/gstadvance',
        { mobile_number: mobileNumber },
        fallbackBusinessInfo,
      ),
      fetchWithFallback(
        '/api/digital-intelligence/get-alt-email',
        { mobile_number: mobileNumber },
        fallbackDigitalInfo,
      ),
      fetchWithFallback(
        '/api/mobile/breachinfo',
        { mobile_number: mobileNumber },
        fallbackBreachInfo,
      ),
      fetchWithFallback(
        '/api/digital-intelligence/get-alt-mobile-number',
        { mobile_number: mobileNumber },
        fallbackGoogleInfo,
      ),
    ]);

    console.log('All API data processed (some may be fallback data)');
    return {
      personalInfo,
      addressInfo,
      documentData,
      gstInfo,
      esicInfo,
      financialInfo,
      businessInfo,
      digitalInfo,
      breachInfo,
      googleInfo,
    };
  } catch (error) {
    console.error('API data fetch error:', error);
    // Return complete fallback data
    console.log('Using complete fallback data due to API errors');
    return {
      personalInfo: {
        name: 'N/A',
        age: 'N/A',
        gender: 'N/A',
        mobile: mobileNumber,
      },
      addressInfo: { full_address: 'N/A', city: 'N/A', state: 'N/A' },
      documentData: { pan_number: 'N/A', aadhaar_linked: 'N/A' },
      gstInfo: { gst_number: 'N/A', udyam_number: 'N/A' },
      esicInfo: { uan_number: 'N/A', esic_status: 'N/A' },
      financialInfo: {
        bank_details: 'N/A',
        loan_details: 'N/A',
        credit_score: 'N/A',
      },
      businessInfo: {
        business_name: 'N/A',
        gst_status: 'N/A',
        udyam_status: 'N/A',
      },
      digitalInfo: {
        social_media: 'N/A',
        email_accounts: 'N/A',
        digital_footprint: 'N/A',
      },
      breachInfo: {
        breach_count: 'N/A',
        leaked_data: 'N/A',
        compromised_accounts: 'N/A',
      },
      googleInfo: {
        google_profile: 'N/A',
        google_activity: 'N/A',
        google_services: 'N/A',
      },
    };
  }
};

// --- Static Pages Generator (Original UI) ---
const generateStaticPages = (
  userName: string,
  userMobile: string,
  currentDate: string,
  currentTime: string,
) => {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>ScanInfoga Intelligence Report</title><style>@page { size: A4; margin: 0; background: #020817 !important; } * { margin: 0; padding: 0; box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; color-adjust: exact !important; } body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; background: #020817 !important; color: #ffffff; width: 210mm; min-height: 297mm; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; color-adjust: exact !important; margin: 0 !important; padding: 0 !important; } html { background: #020817 !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; color-adjust: exact !important; margin: 0 !important; padding: 0 !important; } .pdf-header { width: 100%; background: #020817 !important; padding: 20px 40px; border-bottom: 2px solid #10b981; display: flex; justify-content: space-between; align-items: center; min-height: 100px; max-height: 100px; overflow: hidden; margin-bottom: 20px; } .header-left { width: 300px; display: flex; align-items: center; justify-content: flex-start; } .header-title-left { color: #10b981; font-size: 18px; font-weight: bold; text-align: left; line-height: 1.4; } .header-center { flex: 1; display: flex; justify-content: center; align-items: center; } .logo-img { width: 150px; height: 60px; border-radius: 10px; object-fit: contain; display: block; margin: 0 auto; } .header-right { width: 200px; text-align: right; color: #94a3b8; } .user-info { font-size: 16px; font-weight: bold; color: #ffffff; margin-bottom: 5px; } .datetime-info { font-size: 14px; color: #64748b; } .confidentiality-notice { width: 100%; background: #020817 !important; padding: 20px 40px; margin-bottom: 20px; } .notice-container { max-width: 100%; margin: 0; text-align: left; } .notice-title { font-size: 14px; font-weight: bold; color: #10b981; margin-bottom: 8px; text-align: left; } .notice-subtitle { font-size: 12px; font-weight: normal; color: #d1d5db; margin-bottom: 8px; text-align: left; } .notice-content { font-size: 11px; color: #d1d5db; line-height: 1.4; text-align: justify; word-wrap: break-word; } .terms-conditions-front { width: 100%; background: #020817 !important; padding: 20px 40px; margin-top: 0px; page-break-inside: avoid; } .terms-content { max-width: 100%; margin: 0; text-align: left; } .term-section { margin-bottom: 20px; padding: 15px 20px; border-left: 3px solid #374151; background: #0e1421; border-radius: 4px; margin-bottom: 20px; text-align: left; page-break-inside: avoid; } .term-section h3 { font-size: 14px; font-weight: bold; color: #34d399; margin-bottom: 12px; text-align: left; } .term-section p { font-size: 11px; color: #d1d5db; line-height: 1.6; margin-bottom: 8px; text-align: justify; word-wrap: break-word; page-break-inside: avoid; } .tab-page { width: 100%; background: #020817 !important; padding: 20px 40px; min-height: auto; margin: 0 !important; } .tab-page:last-child { min-height: 100vh; padding-bottom: 40px; } .tab-title { font-size: 24px; font-weight: bold; color: #10b981; margin-bottom: 20px; text-align: center; border-bottom: 2px solid #10b981; padding-bottom: 10px; } .tab-image { width: 100%; max-width: 100%; height: auto; border-radius: 8px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); background: #020817 !important; display: block; } .page-break { page-break-before: always !important; break-before: page !important; } .avoid-break { page-break-inside: avoid; } .force-break { page-break-before: always; } .cin-number { text-align: center; color: #e2e8f0; font-size: 14px; margin: 10px 0; font-weight: 600; }</style></head><body><div class="pdf-header"><div class="header-left"><div class="header-title-left">ScanInfoga — OSINT<br>& Threat Intelligence Report</div></div><div class="header-center"><img src="/logo/1.png" alt="ScanInfoga Logo" class="logo-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" /><div style="width: 150px; height: 60px; background: #10b981; border-radius: 10px; display: none; align-items: center; justify-content: center; font-size: 24px; font-weight: bold; color: #0e1421;">ScanInfoga</div></div><div class="header-right"><div class="user-info"><strong>${userName}</strong><br>Mobile: ${userMobile}</div><div class="datetime-info">${currentDate} | ${currentTime}</div></div></div><div class="cin-number">CIN: U62010GJ2024PTC154040</div><div class="confidentiality-notice"><div class="notice-container"><div class="notice-title">Conditions of Use & Confidentiality Notice:</div><div class="notice-subtitle">Confidential — For Authorized Law Enforcement / Authorized Agencies Only</div><div class="notice-content">This report and its contents are intended solely for legitimate investigative purposes by duly authorized law-enforcement officers, government agencies, or other entities lawfully empowered to receive such information under applicable Indian law. Distribution of this report or its contents through public channels (including but not to WhatsApp, Telegram, public social media, or public mailing lists) is strictly prohibited.</div></div></div><div class="terms-conditions-front"><div class="terms-content"><div class="term-section avoid-break"><h3>1. Permitted Use</h3><p>1.1. The information in this report may only be used for bona fide investigative, intelligence, or enforcement activities permitted under applicable Indian law.</p><p>1.2. Recipients must obtain any required legal authorization (warrants, court orders, or explicit statutory authority) or the subject's informed consent before using or acting on any personal data contained herein.</p></div><div class="term-section avoid-break"><h3>2. Scope & Sources</h3><p>2.1. This report documents a subject's digital footprint derived only from publicly available sources and legally verified corporate OSINT tools.</p><p>2.2. Types of information that may be included (where available and legally collectible) include: banking information, GST data, PAN records, Aadhaar-related public indicators, voter ID details, driving licence indicators, EPFO indicators, known data-breach listings, social media profiles and activity, telco metadata indicators, e-commerce traces, dark-web references discovered through lawful means, and other lawfully obtainable intelligence.</p><p>2.3. No unlawful, leaked, hacked or otherwise unauthorized data has been used or included in this report.</p></div><div class="term-section avoid-break"><h3>3. Sensitive Data, Privacy & Regulatory Compliance</h3><p>3.1. Recipients must handle all personal and sensitive information in strict compliance with the Information Technology Act, 2000, the Digital Personal Data Protection Act, 2023 (and any subsequent privacy laws or rules), and any other applicable statutes, rules, or directives.</p><p>3.2. Appropriate safeguards must be applied to protect confidentiality, integrity, and access control of the data. Minimization, purpose limitation, and secure handling practices are required.</p></div><div class="term-section avoid-break"><h3>4. Data Handling and Storage</h3><p>4.1. ScanInfoga acts as an intermediary data processor/collector and does not retain copies of raw source material beyond the retention period explicitly agreed in the engagement unless otherwise stated in the contract. (If your contract requires different retention or storage arrangements, follow the contract.)</p><p>4.2. Recipients are responsible for secure storage, documented access control, and lawful disposal of any exported or printed portions of this report.</p></div></div></div><div class="page-break" style="page-break-before: always; height: 0; margin: 0; padding: 0; display: block; clear: both;"></div><div class="terms-conditions-front"><div class="terms-content"><div class="term-section force-break avoid-break"><h3>5. Authorization & Consent Responsibility</h3><p>5.1. It is the responsibility of the recipient organization to ensure legal authorization or explicit consent has been obtained prior to using, disseminating, or acting on the data in this report. ScanInfoga does not provide legal determinations and recommends consultation with legal counsel or judicial authorities when in doubt.</p></div></div></div><div class="page-break"></div><div class="terms-conditions-front force-break"><div class="terms-content"><div class="term-section avoid-break"><h3>6. Prohibitions</h3><p>6.1. Recipients shall not:</p><p>Redistribute, publish, or disclose this report or its contents to unauthorized third parties or public fora.</p><p>Use the data for non-investigative commercial profiling, marketing, discrimination, harassment, or any unlawful purpose.</p><p>Attempt to obtain, reconstruct, or compel disclosure of data that is not publicly available through unlawful means.</p></div><div class="term-section avoid-break"><h3>7. Accuracy, Limitations & Liability</h3><p>7.1. OSINT findings are derived from open sources and automated tools; while ScanInfoga applies reasonable verification methods, we do not guarantee accuracy, completeness, or currentness of every data point.</p><p>7.2. ScanInfoga disclaims all liability for decisions, actions, or consequences that arise from reliance on this report. Recipients should corroborate critical facts through independent, authoritative sources and official records before taking enforcement or legal action.</p></div><div class="term-section avoid-break"><h3>8. Chain of Custody & Evidence Use</h3><p>8.1. This report is not by itself proof of wrongdoing. If intended for evidentiary use, recipients must collect and preserve evidence in accordance with applicable procedural rules so it may be admissible in court (including appropriate chain-of-custody procedures).</p></div><div class="term-section avoid-break"><h3>9. Reporting Misuse</h3><p>9.1. Any suspected misuse or unlawful disclosure of this report must be reported immediately to ScanInfoga's designated contact listed in the engagement letter or to the following: security@scaninfoga.com. ScanInfoga will cooperate with lawful investigations into misuse.</p></div><div class="term-section avoid-break"><h3>10. Audit & Compliance</h3><p>10.1. ScanInfoga reserves the right to request proof of the recipient's lawful authority to receive the report and to suspend or terminate delivery if authorization or lawful purpose cannot be demonstrated.</p><p>10.2. Continued receipt or use of ScanInfoga reports constitutes acceptance of these conditions.</p></div><div class="term-section avoid-break"><h3>11. Governing Law</h3><p>11.1. These terms are governed by the laws of India. Any disputes arising from use or dissemination of this report shall be subject to the exclusive jurisdiction of competent courts in India.</p></div></div></div></body></html>`;
};

// --- Complete HTML Template Generator ---
const generateReportHTML = (
  reportData: any,
  userName: string,
  userMobile: string,
  currentDate: string,
  currentTime: string,
) => {
  const styles = `
    <style>
      @page { size: A4; margin: 0; background: #020817 !important; }
      * { margin: 0; padding: 0; box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; color-adjust: exact !important; }
            body {
        margin: 0; 
        font-family: 'Inter', sans-serif; 
        background-color: #020817 !important; 
        color: #e2e8f0; 
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
        width: 210mm;
        min-height: 297mm;
        min-height: 100vh;
      }
      html {
        background-color: #020817 !important;
        min-height: 100vh;
      }
      .report-page { 
        width: 210mm; 
        min-height: 297mm; 
        padding: 20px; 
        box-sizing: border-box; 
        background-color: #020817 !important;
        page-break-inside: avoid;
        max-width: 210mm;
        overflow: visible;
        height: auto;
      }
      .dynamicContent {
        background-color: #020817 !important;
        min-height: 100vh;
              width: 100%;
      }
      .section { 
        margin-bottom: 40px; 
        page-break-inside: avoid;
              width: 100%;
        min-width: 100%;
        box-sizing: border-box;
        break-inside: avoid;
        orphans: 5;
        widows: 5;
        min-height: 120px;
        page-break-before: auto;
        page-break-after: avoid;
      }
      .section-title { 
        font-size: 22px; 
              font-weight: bold;
              color: #10b981;
        border-bottom: 2px solid #374151; 
        padding-bottom: 12px; 
        margin-bottom: 20px; 
        page-break-after: avoid;
      }
      .grid { 
        display: block; 
        width: 100%;
        min-width: 100%;
        page-break-inside: avoid;
      }
      .item { 
        background-color: #020817; 
        padding: 15px; 
        border-radius: 4px; 
        page-break-inside: avoid;
        margin-bottom: 10px;
        border: 1px solid #374151;
        width: 100%;
        min-width: 100%;
        box-sizing: border-box;
        display: block;
        float: left;
        width: 48%;
        margin-right: 2%;
        min-height: 60px;
        page-break-before: auto;
        page-break-after: avoid;
      }
      .item-label { 
              font-size: 14px;
        color: #94a3b8; 
              margin-bottom: 8px;
        font-weight: 600;
      }
      .item-value { 
        font-size: 16px; 
        font-weight: 600; 
        color: #e2e8f0; 
        line-height: 1.6;
        page-break-inside: avoid;
        orphans: 2;
        widows: 2;
      }
      .header { 
        text-align: center; 
        margin-bottom: 30px; 
        padding: 20px; 
        background-color: #020817; 
        border-radius: 8px; 
        page-break-inside: avoid;
      }
      .header h1 { 
              color: #10b981;
        margin: 0; 
        font-size: 28px; 
      }
      .header p { 
        color: #94a3b8; 
        margin: 5px 0; 
      }
      .page-break { page-break-before: always !important; break-before: page !important; }
      .avoid-break { page-break-inside: avoid; }
      .force-break { page-break-before: always; }
    </style>
  `;

  // All sections HTML
  const personalInfoHTML = `
    <div class="section">
      <h2 class="section-title">Personal Information</h2>
      <div class="grid">
        <div class="item">
          <div class="item-label">Name</div>
          <div class="item-value">${reportData.personalInfo?.name || 'N/A'}</div>
              </div>
        <div class="item">
          <div class="item-label">Age</div>
          <div class="item-value">${reportData.personalInfo?.age || 'N/A'}</div>
            </div>
        <div class="item">
          <div class="item-label">Gender</div>
          <div class="item-value">${reportData.personalInfo?.gender || 'N/A'}</div>
            </div>
        <div class="item">
          <div class="item-label">Mobile</div>
          <div class="item-value">${reportData.personalInfo?.mobile || 'N/A'}</div>
              </div>
            </div>
          </div>
  `;

  const addressInfoHTML = `
    <div class="section">
      <h2 class="section-title">Address Details</h2>
      <div class="grid">
        <div class="item" style="grid-column: span 2;">
          <div class="item-label">Full Address</div>
          <div class="item-value">${reportData.addressInfo?.full_address || 'N/A'}</div>
        </div>
        <div class="item">
          <div class="item-label">City</div>
          <div class="item-value">${reportData.addressInfo?.city || 'N/A'}</div>
        </div>
        <div class="item">
          <div class="item-label">State</div>
          <div class="item-value">${reportData.addressInfo?.state || 'N/A'}</div>
              </div>
            </div>
          </div>
  `;

  const documentInfoHTML = `
    <div class="section">
      <h2 class="section-title">Document Information</h2>
      <div class="grid">
        <div class="item">
          <div class="item-label">PAN Number</div>
          <div class="item-value">${reportData.documentData?.pan_number || 'N/A'}</div>
        </div>
        <div class="item">
          <div class="item-label">Aadhaar Linked</div>
          <div class="item-value">${reportData.documentData?.aadhaar_linked || 'N/A'}</div>
        </div>
      </div>
              </div>
  `;

  const financialInfoHTML = `
    <div class="section">
      <h2 class="section-title">Financial Information</h2>
      <div class="grid">
        <div class="item">
          <div class="item-label">Bank Details</div>
          <div class="item-value">${reportData.financialInfo?.bank_details || 'N/A'}</div>
        </div>
        <div class="item">
          <div class="item-label">Loan Details</div>
          <div class="item-value">${reportData.financialInfo?.loan_details || 'N/A'}</div>
        </div>
        <div class="item">
          <div class="item-label">Credit Score</div>
          <div class="item-value">${reportData.financialInfo?.credit_score || 'N/A'}</div>
        </div>
              </div>
              </div>
  `;

  const businessInfoHTML = `
    <div class="section">
      <h2 class="section-title">Business Information</h2>
      <div class="grid">
        <div class="item">
          <div class="item-label">Business Name</div>
          <div class="item-value">${reportData.businessInfo?.business_name || 'N/A'}</div>
        </div>
        <div class="item">
          <div class="item-label">GST Status</div>
          <div class="item-value">${reportData.businessInfo?.gst_status || 'N/A'}</div>
        </div>
        <div class="item">
          <div class="item-label">Udyam Status</div>
          <div class="item-value">${reportData.businessInfo?.udyam_status || 'N/A'}</div>
        </div>
      </div>
              </div>
  `;

  const digitalInfoHTML = `
    <div class="section">
      <h2 class="section-title">Digital Footprint</h2>
      <div class="grid">
        <div class="item">
          <div class="item-label">Social Media</div>
          <div class="item-value">${reportData.digitalInfo?.social_media || 'N/A'}</div>
        </div>
        <div class="item">
          <div class="item-label">Email Accounts</div>
          <div class="item-value">${reportData.digitalInfo?.email_accounts || 'N/A'}</div>
              </div>
        <div class="item">
          <div class="item-label">Digital Footprint</div>
          <div class="item-value">${reportData.digitalInfo?.digital_footprint || 'N/A'}</div>
            </div>
          </div>
              </div>
  `;

  const breachInfoHTML = `
    <div class="section">
      <h2 class="section-title">Breach Information</h2>
      <div class="grid">
        <div class="item">
          <div class="item-label">Breach Count</div>
          <div class="item-value">${reportData.breachInfo?.breach_count || 'N/A'}</div>
        </div>
        <div class="item">
          <div class="item-label">Leaked Data</div>
          <div class="item-value">${reportData.breachInfo?.leaked_data || 'N/A'}</div>
        </div>
        <div class="item">
          <div class="item-label">Compromised Accounts</div>
          <div class="item-value">${reportData.breachInfo?.compromised_accounts || 'N/A'}</div>
        </div>
              </div>
              </div>
  `;

  const googleInfoHTML = `
    <div class="section">
      <h2 class="section-title">Google Profile</h2>
      <div class="grid">
        <div class="item">
          <div class="item-label">Google Profile</div>
          <div class="item-value">${reportData.googleInfo?.google_profile || 'N/A'}</div>
        </div>
        <div class="item">
          <div class="item-label">Google Activity</div>
          <div class="item-value">${reportData.googleInfo?.google_activity || 'N/A'}</div>
              </div>
        <div class="item">
          <div class="item-label">Google Services</div>
          <div class="item-value">${reportData.googleInfo?.google_services || 'N/A'}</div>
              </div>
              </div>
            </div>
  `;

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        ${styles}
      </head>
      <body>
        <div class="report-page">
      

          ${personalInfoHTML}
          ${addressInfoHTML}
          ${documentInfoHTML}
          ${financialInfoHTML}
          ${businessInfoHTML}
          ${digitalInfoHTML}
          ${breachInfoHTML}
          ${googleInfoHTML}
          </div>
        </body>
      </html>
    `;
};

// --- Main Export Function ---
export const exportToPDF = async (
  mobileNumber: string,
  userName: string,
  filename: string,
  existingData?: any, // Optional existing data from UI
) => {
  let hiddenContainer: HTMLDivElement | null = null;

  try {
    console.log('Starting PDF generation...');

    // Check if we're in browser environment
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      throw new Error('PDF export can only be used in browser environment');
    }

    // Check if required libraries are available
    const jsPDFLib = getJsPDF();
    const html2canvasLib = getHtml2Canvas();

    // Hidden container create karte hain
    hiddenContainer = document.createElement('div');
    hiddenContainer.style.position = 'absolute';
    hiddenContainer.style.left = '-9999px';
    hiddenContainer.style.top = '-9999px';
    hiddenContainer.style.width = '210mm';
    hiddenContainer.style.minWidth = '210mm';
    hiddenContainer.style.maxWidth = '210mm';
    hiddenContainer.style.backgroundColor = '#020817';
    hiddenContainer.style.color = '#e2e8f0';
    hiddenContainer.style.overflow = 'visible';
    hiddenContainer.style.boxSizing = 'border-box';
    hiddenContainer.style.minHeight = '100vh';
    hiddenContainer.style.fontFamily = 'Inter, sans-serif';
    hiddenContainer.style.lineHeight = '1.5';
    hiddenContainer.style.display = 'block';
    hiddenContainer.style.position = 'relative';
    hiddenContainer.style.whiteSpace = 'normal';
    hiddenContainer.style.wordWrap = 'break-word';
    document.body.appendChild(hiddenContainer);

    // Step 1: Use existing data or create fallback
    console.log('Preparing report data...');
    let reportData = existingData || {
      personalInfo: {
        name: userName || 'N/A',
        age: 'N/A',
        gender: 'N/A',
        mobile: mobileNumber,
      },
      addressInfo: { full_address: 'N/A', city: 'N/A', state: 'N/A' },
      documentData: { pan_number: 'N/A', aadhaar_linked: 'N/A' },
      gstInfo: { gst_number: 'N/A', udyam_number: 'N/A' },
      esicInfo: { uan_number: 'N/A', esic_status: 'N/A' },
      financialInfo: {
        bank_details: 'N/A',
        loan_details: 'N/A',
        credit_score: 'N/A',
      },
      businessInfo: {
        business_name: 'N/A',
        gst_status: 'N/A',
        udyam_status: 'N/A',
      },
      digitalInfo: {
        social_media: 'N/A',
        email_accounts: 'N/A',
        digital_footprint: 'N/A',
      },
      breachInfo: {
        breach_count: 'N/A',
        leaked_data: 'N/A',
        compromised_accounts: 'N/A',
      },
      googleInfo: {
        google_profile: 'N/A',
        google_activity: 'N/A',
        google_services: 'N/A',
      },
    };

    // Current date/time
    const now = new Date();
    const currentDate = now.toLocaleDateString('en-GB');
    const currentTime = now.toLocaleTimeString('en-GB', {
      hour12: true,
      hour: '2-digit',
      minute: '2-digit',
    });

    // Step 2: Generate HTML content
    console.log('Generating HTML content...');
    const staticPagesHTML = generateStaticPages(
      userName,
      mobileNumber,
      currentDate,
      currentTime,
    );
    const reportHTML = generateReportHTML(
      reportData,
      userName,
      mobileNumber,
      currentDate,
      currentTime,
    );

    // Step 3: Inject HTML into hidden container
    console.log('Injecting HTML into container...');
    hiddenContainer.innerHTML = staticPagesHTML + reportHTML;

    // Wait for content to render
    await new Promise((resolve) => setTimeout(resolve, 4000));
    console.log('Content rendered successfully');

    // Step 4: Capture screenshot
    console.log('Capturing screenshot...');
    const canvas = await html2canvasLib(hiddenContainer, {
      useCORS: true,
      allowTaint: true,
      logging: false,
      scale: 1,
      backgroundColor: '#020817',
      removeContainer: false,
      imageTimeout: 0,
      width: 794, // A4 width in pixels
      height: hiddenContainer.scrollHeight,
    });
    console.log('Screenshot captured successfully');

    // Step 5: Generate PDF
    console.log('Generating PDF...');
    const pdf = new jsPDFLib('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * pdfWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    // Add first page
    pdf.addImage(
      canvas.toDataURL('image/png'),
      'PNG',
      0,
      position,
      imgWidth,
      imgHeight,
    );
    heightLeft -= pdfHeight;

    // Add additional pages if needed
    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.setFillColor(2, 8, 23); // #020817
      pdf.rect(0, 0, pdfWidth, pdfHeight, 'F'); // Fill background
      pdf.addImage(
        canvas.toDataURL('image/png'),
        'PNG',
        0,
        position,
        imgWidth,
        imgHeight,
      );
      heightLeft -= pdfHeight;
    }

    // Save PDF
    pdf.save(filename);
    console.log('✅ PDF generated and downloaded successfully!');
  } catch (error) {
    console.error('❌ PDF Export Error:', error);
    throw new Error(
      `Failed to generate PDF: ${error instanceof Error ? error.message : 'Unknown error'}`,
    );
  } finally {
    // Cleanup
    if (hiddenContainer && document.body.contains(hiddenContainer)) {
      document.body.removeChild(hiddenContainer);
    }
  }
};

// --- Helper Function for User Info ---
export const getUserInfo = (mobile360Data: any, panAllInOneData: any) => {
  const userName =
    mobile360Data?.result?.digital_payment_id_info?.data?.name ||
    panAllInOneData?.result?.full_name ||
    'User';

  return {
    userName,
    userMobile: mobile360Data?.result?.mobile_number || 'N/A',
  };
};
