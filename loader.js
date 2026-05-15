// All data extracted from Aging_Pipeline_Integrated_rev05.xlsx (LOOKER_* sheets)
// Report date: 14 Jan 2026  (Excel serial 46036)

window.DASH_DATA = {
  project: {
    name: "Aging Pipeline Integrity Assessment — Phase 2",
    client: "PTT Natural Gas (PTTNGR)",
    contractor: "GCME",
    subcontractor: "SBD",
    baseline: "Rev. F1",
    reportDate: "14 Jan 2026",
    reportWeek: 25,
    totalWeeks: 75,
  },

  kpi: {
    planPct: 36.67,
    actualPct: 40.00,
    variancePct: 3.33,
    status: "Ahead",
    groupsTotal: 9,
    groupsAhead: 6,
    groupsOnTrack: 1,
    groupsNotStarted: 2,
    groupsDelayed: 0,
    pipelinesTotal: 28,
    pipelinesDone: 8,
    pipelinesInProgress: 8,
    pipelinesNotStarted: 12,
  },

  // 9 group rows (B–J)
  groups: [
    { g: "B", start: "21 Aug 2025", finish: "15 Jan 2026", days: 147, plan: 100, actual: 100, variance: 0, status: "Ahead",     pipelines: 3, region: "Saraburi" },
    { g: "C", start: "11 Sep 2025", finish: "22 Jan 2026", days: 133, plan: 100, actual: 100, variance: 0, status: "Ahead",     pipelines: 1, region: "Saraburi" },
    { g: "D", start: "11 Sep 2025", finish: "01 Mar 2026", days: 171, plan: 100, actual: 100, variance: 0, status: "Ahead",     pipelines: 4, region: "Nong Khae" },
    { g: "E", start: "17 Dec 2025", finish: "27 May 2026", days: 161, plan: 30,  actual: 30,  variance: 0, status: "On Track",  pipelines: 4, region: "Map Ta Phut" },
    { g: "F", start: "18 May 2026", finish: "09 Oct 2026", days: 144, plan: 0,   actual: 7.5, variance: 7.5, status: "Ahead",   pipelines: 4, region: "Chonburi" },
    { g: "G", start: "02 Jul 2026", finish: "29 Sep 2026", days: 89,  plan: 0,   actual: 7.5, variance: 7.5, status: "Ahead",   pipelines: 2, region: "Laem Chabang" },
    { g: "H", start: "08 Aug 2026", finish: "25 Nov 2026", days: 109, plan: 0,   actual: 15,  variance: 15,  status: "Ahead",   pipelines: 2, region: "Map Ta Phut" },
    { g: "I", start: "20 Jul 2026", finish: "29 Oct 2026", days: 101, plan: 0,   actual: 0,   variance: 0, status: "Not Started", pipelines: 3, region: "Map Ta Phut" },
    { g: "J", start: "08 Aug 2026", finish: "18 Feb 2027", days: 194, plan: 0,   actual: 0,   variance: 0, status: "Not Started", pipelines: 5, region: "Map Ta Phut" },
  ],

  // 28 pipelines with phase status & location
  pipelines: [
    { no:1, code:"B 1/3", group:"B", company:"SCG Ceramics Co.", companyTh:"บริษัท เอสซีจี เซรามิกส์", rc:"RC 67111001",   region:"Saraburi",            lat:14.523, lon:100.862, plan:100, actual:100, status:"Done",        phases:["Done","Done","Done","Done","Done","Done"] },
    { no:2, code:"B 2/3", group:"B", company:"Siam Sanitary Ware", companyTh:"บริษัท สยามซานิทารีแวร์", rc:"RC067111004",   region:"Saraburi",            lat:14.518, lon:100.858, plan:100, actual:100, status:"Done",        phases:["Done","Done","Done","Done","Done","Done"] },
    { no:3, code:"B 3/3", group:"B", company:"Conwood Co., Ltd.", companyTh:"บริษัท คอนวูด จำกัด",     rc:"RC0673600001",  region:"Saraburi",            lat:14.513, lon:100.865, plan:100, actual:100, status:"Done",        phases:["Done","Done","Done","Done","Done","Done"] },
    { no:4, code:"C 1/1", group:"C", company:"Main Pipeline (IZ)", companyTh:"ท่อหลักภายในนิคม",       rc:"RC066112",       region:"Saraburi",            lat:14.527, lon:100.871, plan:100, actual:100, status:"Done",        phases:["Done","Done","Done","Done","Done","Done"] },
    { no:5, code:"D 1/4", group:"D", company:"Nong Khae Ind. Est.", companyTh:"นิคมอุตสาหกรรมหนองแค",  rc:"RC06712",        region:"Nong Khae, Saraburi", lat:14.340, lon:100.869, plan:100, actual:100, status:"Done",        phases:["Done","Done","Done","Done","Done","Done"] },
    { no:6, code:"D 2/4", group:"D", company:"Tile Top Industry", companyTh:"บริษัท ไทล์ท้อป อินดัสตรี้", rc:"RC0671200001", region:"Nong Khae, Saraburi", lat:14.344, lon:100.873, plan:100, actual:100, status:"Done",        phases:["Done","Done","Done","Done","Done","Done"] },
    { no:7, code:"D 3/4", group:"D", company:"Fine Metal Technology", companyTh:"บริษัท ไฟน์ เม็ททัล เทคโนโลยี", rc:"RC0674100001", region:"Nong Khae, Saraburi", lat:14.337, lon:100.866, plan:100, actual:100, status:"Done",        phases:["Done","Done","Done","Done","Done","Done"] },
    { no:8, code:"D 4/4", group:"D", company:"Royal Porcelain Co.", companyTh:"บริษัท รอยัลปอร์ซเลน",  rc:"RC06731101",     region:"Nong Khae, Saraburi", lat:14.332, lon:100.875, plan:100, actual:100, status:"Done",        phases:["Done","Done","Done","Done","Done","Done"] },
    { no:9, code:"E1/4",  group:"E", company:"Kornthai Co., Ltd.", companyTh:"บริษัท กรไทย จำกัด",     rc:"RC401201002",    region:"Map Ta Phut, Rayong", lat:12.682, lon:101.145, plan:30,  actual:30,  status:"In Progress", phases:["Done","Done","Done","Not Started","Not Started","Not Started"] },
    { no:10, code:"E2/4", group:"E", company:"Thai Central Chem.", companyTh:"บริษัท ไทยเซ็นทรัลเคมี จำกัด", rc:"RC4457010102", region:"Map Ta Phut, Rayong", lat:12.688, lon:101.151, plan:30,  actual:30,  status:"In Progress", phases:["Done","Done","Done","Not Started","Not Started","Not Started"] },
    { no:11, code:"E3/4", group:"E", company:"Thai Metal Processing", companyTh:"บริษัท ไทยเมทัลโพรเซสซิ่ง จำกัด", rc:"RC0405110002", region:"Map Ta Phut, Rayong", lat:12.694, lon:101.139, plan:30,  actual:30,  status:"In Progress", phases:["Done","Done","Done","Not Started","Not Started","Not Started"] },
    { no:12, code:"E4/4", group:"E", company:"Thon Inter Co., Ltd.", companyTh:"บริษัท ธนอินเตอร์ จำกัด", rc:"RC0405110102", region:"Map Ta Phut, Rayong", lat:12.678, lon:101.155, plan:30,  actual:30,  status:"In Progress", phases:["Done","Done","Done","Not Started","Not Started","Not Started"] },
    { no:13, code:"F1/4", group:"F", company:"Khao Chong IZ 1979", companyTh:"เขาช่องอุตสาหกรรม 1979", rc:"—", region:"Chonburi", lat:13.157, lon:101.048, plan:0, actual:7.5, status:"In Progress", phases:["In Progress","Not Started","Not Started","Not Started","Not Started","Not Started"] },
    { no:14, code:"F2/4", group:"F", company:"Eastern Chinaware", companyTh:"อีสเทิร์นไชน่าแวร์",      rc:"—", region:"Chonburi", lat:13.162, lon:101.055, plan:0, actual:7.5, status:"In Progress", phases:["In Progress","Not Started","Not Started","Not Started","Not Started","Not Started"] },
    { no:15, code:"F3/4", group:"F", company:"Lixil Co., Ltd.", companyTh:"บริษัท ลิกซิล",            rc:"—", region:"Chonburi", lat:13.153, lon:101.041, plan:0, actual:7.5, status:"In Progress", phases:["In Progress","Not Started","Not Started","Not Started","Not Started","Not Started"] },
    { no:16, code:"F4/4", group:"F", company:"Bangkok Can Co.", companyTh:"บริษัท บางกอกแคน",         rc:"—", region:"Chonburi", lat:13.168, lon:101.042, plan:0, actual:7.5, status:"In Progress", phases:["In Progress","Not Started","Not Started","Not Started","Not Started","Not Started"] },
    { no:17, code:"G1/2", group:"G", company:"Meyer Natural Gas", companyTh:"Meyer Natural Gas",     rc:"RC04311201",     region:"Laem Chabang, Chonburi", lat:13.085, lon:100.887, plan:0, actual:7.5, status:"In Progress", phases:["In Progress","Not Started","Not Started","Not Started","Not Started","Not Started"] },
    { no:18, code:"G2/2", group:"G", company:"PS Metalworks", companyTh:"บริษัท พี เอส เมททอลเวอกส์ จำกัด", rc:"RC0431120103", region:"Laem Chabang, Chonburi", lat:13.079, lon:100.892, plan:0, actual:7.5, status:"In Progress", phases:["In Progress","Not Started","Not Started","Not Started","Not Started","Not Started"] },
    { no:19, code:"H1/2", group:"H", company:"Tata Steel Manufacturing", companyTh:"บริษัท ทาทา สตีล การผลิต", rc:"RC0402110101", region:"Map Ta Phut, Rayong", lat:12.703, lon:101.168, plan:0, actual:15, status:"In Progress", phases:["Done","Not Started","Not Started","Not Started","Not Started","Not Started"] },
    { no:20, code:"H2/2", group:"H", company:"BV3 — ESIE Gate", companyTh:"ESIE GATE",               rc:"RC04023",        region:"Map Ta Phut, Rayong", lat:12.698, lon:101.175, plan:0, actual:15, status:"In Progress", phases:["Done","Not Started","Not Started","Not Started","Not Started","Not Started"] },
    { no:21, code:"I1/3", group:"I", company:"Siam Strip Mill", companyTh:"Siam Strip Mill",         rc:"—", region:"Map Ta Phut, Rayong", lat:12.715, lon:101.162, plan:0, actual:0, status:"Not Started", phases:["Not Started","Not Started","Not Started","Not Started","Not Started","Not Started"] },
    { no:22, code:"I2/3", group:"I", company:"Cotco Co., Ltd.", companyTh:"บริษัท คอทโก้",            rc:"—", region:"Map Ta Phut, Rayong", lat:12.721, lon:101.158, plan:0, actual:0, status:"Not Started", phases:["Not Started","Not Started","Not Started","Not Started","Not Started","Not Started"] },
    { no:23, code:"I3/3", group:"I", company:"Thai Taffeta Co.", companyTh:"บริษัท ไทยแทฟฟิต้า จำกัด", rc:"—", region:"Map Ta Phut, Rayong", lat:12.709, lon:101.170, plan:0, actual:0, status:"Not Started", phases:["Not Started","Not Started","Not Started","Not Started","Not Started","Not Started"] },
    { no:24, code:"J1/5", group:"J", company:"Asia Silicones Monomer", companyTh:"Asia Silicones Monomer", rc:"—", region:"Map Ta Phut, Rayong", lat:12.693, lon:101.182, plan:0, actual:0, status:"Not Started", phases:["Not Started","Not Started","Not Started","Not Started","Not Started","Not Started"] },
    { no:25, code:"J2/5", group:"J", company:"AGC Vinythai", companyTh:"AGC Vinythai",               rc:"—", region:"Map Ta Phut, Rayong", lat:12.697, lon:101.188, plan:0, actual:0, status:"Not Started", phases:["Not Started","Not Started","Not Started","Not Started","Not Started","Not Started"] },
    { no:26, code:"J3/5", group:"J", company:"Map Ta Phut IZ RC03303", companyTh:"นิคมมาบตาพุด RC03303", rc:"RC03303", region:"Map Ta Phut, Rayong", lat:12.701, lon:101.178, plan:0, actual:0, status:"Not Started", phases:["Not Started","Not Started","Not Started","Not Started","Not Started","Not Started"] },
    { no:27, code:"J4/5", group:"J", company:"Map Ta Phut IZ RC03304", companyTh:"นิคมมาบตาพุด RC03304", rc:"RC03304", region:"Map Ta Phut, Rayong", lat:12.705, lon:101.185, plan:0, actual:0, status:"Not Started", phases:["Not Started","Not Started","Not Started","Not Started","Not Started","Not Started"] },
    { no:28, code:"J5/5", group:"J", company:"Map Ta Phut IZ RC03306", companyTh:"นิคมมาบตาพุด RC03306", rc:"RC03306", region:"Map Ta Phut, Rayong", lat:12.688, lon:101.192, plan:0, actual:0, status:"Not Started", phases:["Not Started","Not Started","Not Started","Not Started","Not Started","Not Started"] },
  ],

  // S-curve cumulative %: weeks 1..75
  sCurve: [
    {w:1,p:0.13,a:0},{w:2,p:0.26,a:0},{w:3,p:0.56,a:0},{w:4,p:1.07,a:0.04},{w:5,p:1.58,a:0.48},
    {w:6,p:2.31,a:1.03},{w:7,p:3.05,a:1.66},{w:8,p:3.78,a:2.25},{w:9,p:4.51,a:4.00},{w:10,p:5.24,a:5.52},
    {w:11,p:6.90,a:8.16},{w:12,p:8.56,a:10.29},{w:13,p:10.22,a:12.58},{w:14,p:11.88,a:14.22},{w:15,p:14.31,a:18.70},
    {w:16,p:16.74,a:19.16},{w:17,p:19.41,a:23.83},{w:18,p:21.96,a:25.40},{w:19,p:22.75,a:26.32},{w:20,p:23.53,a:26.89},
    {w:21,p:24.32,a:26.89},{w:22,p:25.09,a:26.89},{w:23,p:25.75,a:26.89},{w:24,p:26.42,a:27.09},{w:25,p:27.98,a:29.77},
    {w:26,p:29.50,a:null},{w:27,p:31.02,a:null},{w:28,p:32.54,a:null},{w:29,p:34.06,a:null},{w:30,p:34.34,a:null},
    {w:31,p:34.51,a:null},{w:32,p:34.69,a:null},{w:33,p:34.87,a:null},{w:34,p:35.04,a:null},{w:35,p:35.17,a:null},
    {w:36,p:35.30,a:null},{w:37,p:35.42,a:null},{w:38,p:35.55,a:null},{w:39,p:35.68,a:null},{w:40,p:35.80,a:null},
    {w:41,p:35.93,a:null},{w:42,p:35.93,a:null},{w:43,p:35.93,a:null},{w:44,p:36.09,a:null},{w:45,p:36.25,a:null},
    {w:46,p:36.61,a:null},{w:47,p:36.96,a:null},{w:48,p:37.32,a:null},{w:49,p:37.68,a:null},{w:50,p:38.15,a:null},
    {w:51,p:38.63,a:null},{w:52,p:39.33,a:null},{w:53,p:40.03,a:null},{w:54,p:42.04,a:null},{w:55,p:44.06,a:null},
    {w:56,p:46.31,a:null},{w:57,p:48.69,a:null},{w:58,p:51.56,a:null},{w:59,p:54.60,a:null},{w:60,p:55.68,a:null},
    {w:61,p:56.76,a:null},{w:62,p:57.78,a:null},{w:63,p:58.79,a:null},{w:64,p:62.08,a:null},{w:65,p:66.18,a:null},
    {w:66,p:70.09,a:null},{w:67,p:73.45,a:null},{w:68,p:76.69,a:null},{w:69,p:79.78,a:null},{w:70,p:81.54,a:null},
    {w:71,p:89.04,a:null},{w:72,p:96.14,a:null},{w:73,p:98.07,a:null},{w:74,p:99.14,a:null},{w:75,p:100.00,a:null},
  ],

  phaseNames: ["Permit + Verify","Drawing","Shoring Calc.","Construction","Re-instatement","Report"],
  phaseWeights: [30, 0, 10, 50, 10, 0], // weights per spec (Drawing & Report are documentation, no weight)
};
