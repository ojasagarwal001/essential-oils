(function(global) {
  global.COMPANY_INFO = {
    name: "India Essential Oils",
    parentCompany: "Mother Herbs Pvt. Ltd.",
    location: "New Delhi, India",
    about: "India Essential Oils is a commercial manufacturing division of Mother Herbs Pvt. Ltd., operating steam distillation plants and botanical processing facilities in New Delhi, India. Established in 2004, we manufacture and export bulk essential oils, cold-pressed carrier oils, oleoresins, floral absolutes, and certified organic extracts. We supply verified B2B formulators, cosmetic manufacturers, pharmaceutical houses, and commercial fragrance brands worldwide. Every production run is distilled without synthetic carriers, mineral oil, or chemical extenders, and batch-verified in our laboratory via Gas Chromatography-Mass Spectrometry (GC-MS).",
    contact: {
      address: "C-39, 2nd Floor, 13th Street, Madhu Vihar, Patparganj, New Delhi - 110092, Delhi, India",
      phone: "+91 8043807715",
      landline: "+91-11-22233301",
      email: "rahul@motherherbs.com",
      salesEmail: "rahul@motherherbs.com",
      indiamart: "https://trustseal.indiamart.com/members/indiaessentialoils/"
    },
    stats: [
      { value: "278+", label: "Botanical Extracts" },
      { value: "9", label: "Product Categories" },
      { value: "25+", label: "Years Experience" },
      { value: "65+", label: "Countries Exported" }
    ]
  };

  global.CERTIFICATIONS = [
    { id: "iso-9001", name: "ISO 9001:2015", issuer: "Quality Management (UKAF/QAMS)", licenseNo: "23UQBJ2932" },
    { id: "gmp", name: "GMP Compliance", issuer: "Good Manufacturing Practices (QAMS)", licenseNo: "23UGBJ3032" },
    { id: "udyam", name: "Udyam MSME Registration", issuer: "Ministry of MSME, Govt. of India", licenseNo: "UDYAM-DL-02-0101578" },
    { id: "incorporation", name: "Certificate of Incorporation", issuer: "Registrar of Companies, Delhi", licenseNo: "U01122DL2006PTC145334" },
    { id: "indiamart", name: "IndiaMART TrustSeal", issuer: "Verified Star B2B Exporter", licenseNo: "IM-TS-981002" }
  ];

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { COMPANY_INFO: global.COMPANY_INFO, CERTIFICATIONS: global.CERTIFICATIONS };
  }
})(typeof window !== "undefined" ? window : globalThis);
