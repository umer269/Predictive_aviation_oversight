const OPERATORS_DATA = [
    {
        "operator_id":  "OP-1000",
        "operator_name":  "AeroStar Airlines",
        "organization_type":  "Commercial Airline",
        "fleet_size":  142,
        "city":  "New York",
        "state":  "NY",
        "region":  "Eastern",
        "risk_score":  8,
        "risk_level":  "Green",
        "months_since_last_inspection":  4,
        "last_inspection_date":  "2026-02-23",
        "active_findings_count":  1,
        "critical_active_count":  0,
        "major_active_count":  1,
        "minor_active_count":  0,
        "max_delay_days":  25,
        "xai_reasons":  [
                            {
                                "factor":  "Major Findings",
                                "impact":  "Medium",
                                "text":  "Found 1 major non-conformances (e.g. documentation gaps, minor corrosion) unresolved."
                            }
                        ],
        "findings_trend":  [
                               {
                                   "date":  "2026-02-23",
                                   "total_findings":  4,
                                   "failed_findings":  1
                               },
                               {
                                   "date":  "2025-05-06",
                                   "total_findings":  null,
                                   "failed_findings":  0
                               },
                               {
                                   "date":  "2024-06-29",
                                   "total_findings":  2,
                                   "failed_findings":  0
                               }
                           ],
        "inspections":  [
                            {
                                "inspection_id":  "ISP-990821",
                                "date":  "2026-02-23",
                                "type":  "Follow-up",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-39368",
                                                     "description":  "Corrosion levels exceeding allowable limits in fuselage skin section 4B.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-46180",
                                                     "description":  "Improper storage and labeling of hazardous materials in maintenance facility.",
                                                     "severity":  "Major",
                                                     "status":  "Open",
                                                     "days_delayed":  25
                                                 },
                                                 {
                                                     "finding_id":  "FND-96369",
                                                     "description":  "Slight hydraulic fluid seepage within limits on nose landing gear strut.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-18393",
                                                     "description":  "Minor cabin interior wear: seatbelt webbing frayed on row 14.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            },
                            {
                                "inspection_id":  "ISP-945161",
                                "date":  "2025-05-06",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  {
                                                 "finding_id":  "FND-18941",
                                                 "description":  "Cabin crew communication system malfunctioning on multiple flights.",
                                                 "severity":  "Major",
                                                 "status":  "Resolved",
                                                 "days_delayed":  0
                                             }
                            },
                            {
                                "inspection_id":  "ISP-336585",
                                "date":  "2024-06-29",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-57992",
                                                     "description":  "Unapproved non-OEM replacement parts installed on landing gear assembly.",
                                                     "severity":  "Critical",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-61869",
                                                     "description":  "Failure to perform mandatory Airworthiness Directive (AD) updates within prescribed timeframe.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            },
                            {
                                "inspection_id":  "ISP-759529",
                                "date":  "2023-10-04",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-33359",
                                                     "description":  "Slight hydraulic fluid seepage within limits on nose landing gear strut.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-78483",
                                                     "description":  "Minor cabin interior wear: seatbelt webbing frayed on row 14.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-90777",
                                                     "description":  "Missing aisle lighting trim pieces near emergency exit rows.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            }
                        ]
    },
    {
        "operator_id":  "OP-1001",
        "operator_name":  "TransNational Air",
        "organization_type":  "Commercial Airline",
        "fleet_size":  95,
        "city":  "Los Angeles",
        "state":  "CA",
        "region":  "Western",
        "risk_score":  0,
        "risk_level":  "Green",
        "months_since_last_inspection":  2,
        "last_inspection_date":  "2026-04-24",
        "active_findings_count":  1,
        "critical_active_count":  0,
        "major_active_count":  0,
        "minor_active_count":  0,
        "max_delay_days":  0,
        "xai_reasons":  [
                            {
                                "factor":  "Compliance Record",
                                "impact":  "Low",
                                "text":  "Excellent compliance history with no outstanding corrective actions and regular audit intervals."
                            }
                        ],
        "findings_trend":  [
                               {
                                   "date":  "2026-04-24",
                                   "total_findings":  null,
                                   "failed_findings":  1
                               },
                               {
                                   "date":  "2025-06-08",
                                   "total_findings":  3,
                                   "failed_findings":  0
                               }
                           ],
        "inspections":  [
                            {
                                "inspection_id":  "ISP-940506",
                                "date":  "2026-04-24",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  {

                                             }
                            },
                            {
                                "inspection_id":  "ISP-242850",
                                "date":  "2025-06-08",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-42474",
                                                     "description":  "Minor cabin interior wear: seatbelt webbing frayed on row 14.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-71232",
                                                     "description":  "Tool calibration log missing entry for torque wrench serial #8472.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-62220",
                                                     "description":  "Corrosion levels exceeding allowable limits in fuselage skin section 4B.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            }
                        ]
    },
    {
        "operator_id":  "OP-1002",
        "operator_name":  "Pacific Coast Airways",
        "organization_type":  "Commercial Airline",
        "fleet_size":  48,
        "city":  "Denver",
        "state":  "CO",
        "region":  "Rocky Mountain",
        "risk_score":  0,
        "risk_level":  "Green",
        "months_since_last_inspection":  5,
        "last_inspection_date":  "2026-01-24",
        "active_findings_count":  0,
        "critical_active_count":  0,
        "major_active_count":  0,
        "minor_active_count":  0,
        "max_delay_days":  0,
        "xai_reasons":  [
                            {
                                "factor":  "Compliance Record",
                                "impact":  "Low",
                                "text":  "Excellent compliance history with no outstanding corrective actions and regular audit intervals."
                            }
                        ],
        "findings_trend":  [
                               {
                                   "date":  "2026-01-24",
                                   "total_findings":  3,
                                   "failed_findings":  0
                               },
                               {
                                   "date":  "2025-06-20",
                                   "total_findings":  4,
                                   "failed_findings":  0
                               },
                               {
                                   "date":  "2024-11-19",
                                   "total_findings":  null,
                                   "failed_findings":  0
                               }
                           ],
        "inspections":  [
                            {
                                "inspection_id":  "ISP-210294",
                                "date":  "2026-01-24",
                                "type":  "Special",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-86860",
                                                     "description":  "Critical failure in pilot training documentation - flight crew flying with expired type ratings.",
                                                     "severity":  "Critical",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-25538",
                                                     "description":  "Slight hydraulic fluid seepage within limits on nose landing gear strut.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-87386",
                                                     "description":  "Minor cabin interior wear: seatbelt webbing frayed on row 14.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            },
                            {
                                "inspection_id":  "ISP-915818",
                                "date":  "2025-06-20",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-48187",
                                                     "description":  "Cabin crew communication system malfunctioning on multiple flights.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-80290",
                                                     "description":  "Inoperative emergency exit door slides on commercial passenger fleet.",
                                                     "severity":  "Critical",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-14454",
                                                     "description":  "Minor cabin interior wear: seatbelt webbing frayed on row 14.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-78560",
                                                     "description":  "Outdated paper copy of operations manual in cockpit cabin flight bag.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            },
                            {
                                "inspection_id":  "ISP-125739",
                                "date":  "2024-11-19",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  {
                                                 "finding_id":  "FND-18992",
                                                 "description":  "Minor cabin interior wear: seatbelt webbing frayed on row 14.",
                                                 "severity":  "Minor",
                                                 "status":  "Resolved",
                                                 "days_delayed":  0
                                             }
                            },
                            {
                                "inspection_id":  "ISP-687621",
                                "date":  "2024-04-27",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  {
                                                 "finding_id":  "FND-63675",
                                                 "description":  "Minor cabin interior wear: seatbelt webbing frayed on row 14.",
                                                 "severity":  "Minor",
                                                 "status":  "Resolved",
                                                 "days_delayed":  0
                                             }
                            }
                        ]
    },
    {
        "operator_id":  "OP-1003",
        "operator_name":  "SkyLine Express",
        "organization_type":  "Commercial Airline",
        "fleet_size":  64,
        "city":  "Dallas",
        "state":  "TX",
        "region":  "Southwest",
        "risk_score":  0,
        "risk_level":  "Green",
        "months_since_last_inspection":  1,
        "last_inspection_date":  "2026-05-24",
        "active_findings_count":  0,
        "critical_active_count":  0,
        "major_active_count":  0,
        "minor_active_count":  0,
        "max_delay_days":  0,
        "xai_reasons":  [
                            {
                                "factor":  "Compliance Record",
                                "impact":  "Low",
                                "text":  "Excellent compliance history with no outstanding corrective actions and regular audit intervals."
                            }
                        ],
        "findings_trend":  [
                               {
                                   "date":  "2026-05-24",
                                   "total_findings":  null,
                                   "failed_findings":  0
                               },
                               {
                                   "date":  "2025-10-04",
                                   "total_findings":  5,
                                   "failed_findings":  2
                               },
                               {
                                   "date":  "2025-02-22",
                                   "total_findings":  2,
                                   "failed_findings":  0
                               }
                           ],
        "inspections":  [
                            {
                                "inspection_id":  "ISP-355604",
                                "date":  "2026-05-24",
                                "type":  "Follow-up",
                                "result":  "Pass",
                                "findings":  {
                                                 "finding_id":  "FND-31223",
                                                 "description":  "Slight hydraulic fluid seepage within limits on nose landing gear strut.",
                                                 "severity":  "Minor",
                                                 "status":  "Resolved",
                                                 "days_delayed":  0
                                             }
                            },
                            {
                                "inspection_id":  "ISP-965622",
                                "date":  "2025-10-04",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-13007",
                                                     "description":  "Cabin crew communication system malfunctioning on multiple flights.",
                                                     "severity":  "Major",
                                                     "status":  "Delayed",
                                                     "days_delayed":  35
                                                 },
                                                 {
                                                     "finding_id":  "FND-24457",
                                                     "description":  "Slight hydraulic fluid seepage within limits on nose landing gear strut.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-22830",
                                                     "description":  "Failure to perform mandatory Airworthiness Directive (AD) updates within prescribed timeframe.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-63128",
                                                     "description":  "Minor cabin interior wear: seatbelt webbing frayed on row 14.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-14999",
                                                     "description":  "Missing aisle lighting trim pieces near emergency exit rows.",
                                                     "severity":  "Minor",
                                                     "status":  "Delayed",
                                                     "days_delayed":  151
                                                 }
                                             ]
                            },
                            {
                                "inspection_id":  "ISP-429312",
                                "date":  "2025-02-22",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-85989",
                                                     "description":  "Critical failure in pilot training documentation - flight crew flying with expired type ratings.",
                                                     "severity":  "Critical",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-83600",
                                                     "description":  "Improper storage and labeling of hazardous materials in maintenance facility.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            },
                            {
                                "inspection_id":  "ISP-283218",
                                "date":  "2024-04-26",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  {
                                                 "finding_id":  "FND-71085",
                                                 "description":  "Minor cabin interior wear: seatbelt webbing frayed on row 14.",
                                                 "severity":  "Minor",
                                                 "status":  "Resolved",
                                                 "days_delayed":  0
                                             }
                            }
                        ]
    },
    {
        "operator_id":  "OP-1004",
        "operator_name":  "Apex Cargo Logistics",
        "organization_type":  "Cargo Operator",
        "fleet_size":  35,
        "city":  "New York",
        "state":  "NY",
        "region":  "Eastern",
        "risk_score":  3,
        "risk_level":  "Green",
        "months_since_last_inspection":  1,
        "last_inspection_date":  "2026-05-24",
        "active_findings_count":  0,
        "critical_active_count":  0,
        "major_active_count":  0,
        "minor_active_count":  0,
        "max_delay_days":  0,
        "xai_reasons":  [
                            {
                                "factor":  "Compliance Record",
                                "impact":  "Low",
                                "text":  "Excellent compliance history with no outstanding corrective actions and regular audit intervals."
                            }
                        ],
        "findings_trend":  [
                               {
                                   "date":  "2026-05-24",
                                   "total_findings":  null,
                                   "failed_findings":  0
                               },
                               {
                                   "date":  "2025-10-21",
                                   "total_findings":  4,
                                   "failed_findings":  0
                               },
                               {
                                   "date":  "2024-11-12",
                                   "total_findings":  null,
                                   "failed_findings":  0
                               }
                           ],
        "inspections":  [
                            {
                                "inspection_id":  "ISP-956928",
                                "date":  "2026-05-24",
                                "type":  "Follow-up",
                                "result":  "Pass",
                                "findings":  {
                                                 "finding_id":  "FND-88290",
                                                 "description":  "Slight hydraulic fluid seepage within limits on nose landing gear strut.",
                                                 "severity":  "Minor",
                                                 "status":  "Resolved",
                                                 "days_delayed":  0
                                             }
                            },
                            {
                                "inspection_id":  "ISP-104245",
                                "date":  "2025-10-21",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-67761",
                                                     "description":  "Missing aisle lighting trim pieces near emergency exit rows.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-90653",
                                                     "description":  "Minor cabin interior wear: seatbelt webbing frayed on row 14.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-68790",
                                                     "description":  "Missing aisle lighting trim pieces near emergency exit rows.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-79328",
                                                     "description":  "Tool calibration log missing entry for torque wrench serial #8472.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            },
                            {
                                "inspection_id":  "ISP-605570",
                                "date":  "2024-11-12",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  {
                                                 "finding_id":  "FND-18530",
                                                 "description":  "Tool calibration log missing entry for torque wrench serial #8472.",
                                                 "severity":  "Minor",
                                                 "status":  "Resolved",
                                                 "days_delayed":  0
                                             }
                            }
                        ]
    },
    {
        "operator_id":  "OP-1005",
        "operator_name":  "Global Freight Wings",
        "organization_type":  "Cargo Operator",
        "fleet_size":  22,
        "city":  "Atlanta",
        "state":  "GA",
        "region":  "Southern",
        "risk_score":  14,
        "risk_level":  "Green",
        "months_since_last_inspection":  6,
        "last_inspection_date":  "2025-12-25",
        "active_findings_count":  1,
        "critical_active_count":  0,
        "major_active_count":  1,
        "minor_active_count":  0,
        "max_delay_days":  64,
        "xai_reasons":  [
                            {
                                "factor":  "Major Findings",
                                "impact":  "Medium",
                                "text":  "Found 1 major non-conformances (e.g. documentation gaps, minor corrosion) unresolved."
                            },
                            {
                                "factor":  "Corrective Action Delay",
                                "impact":  "Medium",
                                "text":  "Corrective action plan is overdue. Longest delay is 64 days."
                            }
                        ],
        "findings_trend":  [
                               {
                                   "date":  "2025-12-25",
                                   "total_findings":  5,
                                   "failed_findings":  1
                               },
                               {
                                   "date":  "2025-01-31",
                                   "total_findings":  null,
                                   "failed_findings":  1
                               },
                               {
                                   "date":  "2024-06-08",
                                   "total_findings":  3,
                                   "failed_findings":  0
                               }
                           ],
        "inspections":  [
                            {
                                "inspection_id":  "ISP-587499",
                                "date":  "2025-12-25",
                                "type":  "Special",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-86313",
                                                     "description":  "Corrosion levels exceeding allowable limits in fuselage skin section 4B.",
                                                     "severity":  "Major",
                                                     "status":  "Delayed",
                                                     "days_delayed":  64
                                                 },
                                                 {
                                                     "finding_id":  "FND-75296",
                                                     "description":  "Outdated paper copy of operations manual in cockpit cabin flight bag.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-33819",
                                                     "description":  "Improper storage and labeling of hazardous materials in maintenance facility.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-40049",
                                                     "description":  "Corrosion levels exceeding allowable limits in fuselage skin section 4B.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-41857",
                                                     "description":  "Minor cabin interior wear: seatbelt webbing frayed on row 14.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            },
                            {
                                "inspection_id":  "ISP-548850",
                                "date":  "2025-01-31",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  {

                                             }
                            },
                            {
                                "inspection_id":  "ISP-173648",
                                "date":  "2024-06-08",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-40655",
                                                     "description":  "Slight hydraulic fluid seepage within limits on nose landing gear strut.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-38733",
                                                     "description":  "Missing aisle lighting trim pieces near emergency exit rows.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-41709",
                                                     "description":  "Slight hydraulic fluid seepage within limits on nose landing gear strut.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            },
                            {
                                "inspection_id":  "ISP-398598",
                                "date":  "2023-07-16",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  {

                                             }
                            }
                        ]
    },
    {
        "operator_id":  "OP-1006",
        "operator_name":  "Swift Delivery Air",
        "organization_type":  "Cargo Operator",
        "fleet_size":  18,
        "city":  "Los Angeles",
        "state":  "CA",
        "region":  "Western",
        "risk_score":  100,
        "risk_level":  "Red",
        "months_since_last_inspection":  19,
        "last_inspection_date":  "2024-11-30",
        "active_findings_count":  10,
        "critical_active_count":  5,
        "major_active_count":  5,
        "minor_active_count":  0,
        "max_delay_days":  178,
        "xai_reasons":  [
                            {
                                "factor":  "Critical Findings",
                                "impact":  "High",
                                "text":  "Found 5 critical safety violations (e.g. unapproved parts, training gaps) left unresolved."
                            },
                            {
                                "factor":  "Major Findings",
                                "impact":  "Medium",
                                "text":  "Found 5 major non-conformances (e.g. documentation gaps, minor corrosion) unresolved."
                            },
                            {
                                "factor":  "Corrective Action Delay",
                                "impact":  "High",
                                "text":  "Corrective action plan is overdue. Longest delay is 178 days."
                            },
                            {
                                "factor":  "Inspection Recency",
                                "impact":  "Medium",
                                "text":  "Last audited 19 months ago. Standard surveillance window (12 months) has expired."
                            },
                            {
                                "factor":  "Negative Safety Trend",
                                "impact":  "Medium",
                                "text":  "Regulatory findings increased from 5 to 12 over the last two audits."
                            }
                        ],
        "findings_trend":  [
                               {
                                   "date":  "2024-11-30",
                                   "total_findings":  12,
                                   "failed_findings":  10
                               },
                               {
                                   "date":  "2024-04-04",
                                   "total_findings":  5,
                                   "failed_findings":  0
                               },
                               {
                                   "date":  "2023-08-29",
                                   "total_findings":  2,
                                   "failed_findings":  0
                               }
                           ],
        "inspections":  [
                            {
                                "inspection_id":  "ISP-602666",
                                "date":  "2024-11-30",
                                "type":  "Follow-up",
                                "result":  "Fail",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-26162",
                                                     "description":  "Engine fire suppression systems disabled or out of inspection window.",
                                                     "severity":  "Critical",
                                                     "status":  "Open",
                                                     "days_delayed":  14
                                                 },
                                                 {
                                                     "finding_id":  "FND-99828",
                                                     "description":  "Cabin crew communication system malfunctioning on multiple flights.",
                                                     "severity":  "Major",
                                                     "status":  "Delayed",
                                                     "days_delayed":  31
                                                 },
                                                 {
                                                     "finding_id":  "FND-23537",
                                                     "description":  "Unapproved non-OEM replacement parts installed on landing gear assembly.",
                                                     "severity":  "Critical",
                                                     "status":  "Delayed",
                                                     "days_delayed":  100
                                                 },
                                                 {
                                                     "finding_id":  "FND-48677",
                                                     "description":  "Improper storage and labeling of hazardous materials in maintenance facility.",
                                                     "severity":  "Major",
                                                     "status":  "Delayed",
                                                     "days_delayed":  123
                                                 },
                                                 {
                                                     "finding_id":  "FND-13079",
                                                     "description":  "Unapproved non-OEM replacement parts installed on landing gear assembly.",
                                                     "severity":  "Critical",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-45567",
                                                     "description":  "Corrosion levels exceeding allowable limits in fuselage skin section 4B.",
                                                     "severity":  "Major",
                                                     "status":  "Open",
                                                     "days_delayed":  29
                                                 },
                                                 {
                                                     "finding_id":  "FND-36372",
                                                     "description":  "Failure to perform mandatory Airworthiness Directive (AD) updates within prescribed timeframe.",
                                                     "severity":  "Major",
                                                     "status":  "Delayed",
                                                     "days_delayed":  90
                                                 },
                                                 {
                                                     "finding_id":  "FND-74330",
                                                     "description":  "Major structural crack detected in main wing spar during non-destructive testing.",
                                                     "severity":  "Critical",
                                                     "status":  "Open",
                                                     "days_delayed":  22
                                                 },
                                                 {
                                                     "finding_id":  "FND-76833",
                                                     "description":  "Corrosion levels exceeding allowable limits in fuselage skin section 4B.",
                                                     "severity":  "Major",
                                                     "status":  "Delayed",
                                                     "days_delayed":  85
                                                 },
                                                 {
                                                     "finding_id":  "FND-57959",
                                                     "description":  "Critical failure in pilot training documentation - flight crew flying with expired type ratings.",
                                                     "severity":  "Critical",
                                                     "status":  "Delayed",
                                                     "days_delayed":  178
                                                 },
                                                 {
                                                     "finding_id":  "FND-51279",
                                                     "description":  "Minor cabin interior wear: seatbelt webbing frayed on row 14.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-15150",
                                                     "description":  "Engine fire suppression systems disabled or out of inspection window.",
                                                     "severity":  "Critical",
                                                     "status":  "Delayed",
                                                     "days_delayed":  146
                                                 }
                                             ]
                            },
                            {
                                "inspection_id":  "ISP-835566",
                                "date":  "2024-04-04",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-31099",
                                                     "description":  "Engine fire suppression systems disabled or out of inspection window.",
                                                     "severity":  "Critical",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-87048",
                                                     "description":  "Outdated paper copy of operations manual in cockpit cabin flight bag.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-97894",
                                                     "description":  "Tool calibration log missing entry for torque wrench serial #8472.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-50379",
                                                     "description":  "Minor cabin interior wear: seatbelt webbing frayed on row 14.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-10286",
                                                     "description":  "Improper storage and labeling of hazardous materials in maintenance facility.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            },
                            {
                                "inspection_id":  "ISP-314922",
                                "date":  "2023-08-29",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-83945",
                                                     "description":  "Slight hydraulic fluid seepage within limits on nose landing gear strut.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-50686",
                                                     "description":  "Failure to perform mandatory Airworthiness Directive (AD) updates within prescribed timeframe.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            },
                            {
                                "inspection_id":  "ISP-776280",
                                "date":  "2023-01-08",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  {

                                             }
                            }
                        ]
    },
    {
        "operator_id":  "OP-1007",
        "operator_name":  "Horizon Maintenance Hub",
        "organization_type":  "Maintenance (MRO)",
        "fleet_size":  0,
        "city":  "Denver",
        "state":  "CO",
        "region":  "Rocky Mountain",
        "risk_score":  2,
        "risk_level":  "Green",
        "months_since_last_inspection":  5,
        "last_inspection_date":  "2026-01-24",
        "active_findings_count":  0,
        "critical_active_count":  0,
        "major_active_count":  0,
        "minor_active_count":  0,
        "max_delay_days":  0,
        "xai_reasons":  [
                            {
                                "factor":  "Compliance Record",
                                "impact":  "Low",
                                "text":  "Excellent compliance history with no outstanding corrective actions and regular audit intervals."
                            }
                        ],
        "findings_trend":  [
                               {
                                   "date":  "2026-01-24",
                                   "total_findings":  null,
                                   "failed_findings":  0
                               },
                               {
                                   "date":  "2025-05-15",
                                   "total_findings":  4,
                                   "failed_findings":  0
                               },
                               {
                                   "date":  "2024-08-30",
                                   "total_findings":  2,
                                   "failed_findings":  0
                               }
                           ],
        "inspections":  [
                            {
                                "inspection_id":  "ISP-570489",
                                "date":  "2026-01-24",
                                "type":  "Special",
                                "result":  "Pass",
                                "findings":  {
                                                 "finding_id":  "FND-40997",
                                                 "description":  "Minor cabin interior wear: seatbelt webbing frayed on row 14.",
                                                 "severity":  "Minor",
                                                 "status":  "Resolved",
                                                 "days_delayed":  0
                                             }
                            },
                            {
                                "inspection_id":  "ISP-362286",
                                "date":  "2025-05-15",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-51191",
                                                     "description":  "Critical failure in pilot training documentation - flight crew flying with expired type ratings.",
                                                     "severity":  "Critical",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-95853",
                                                     "description":  "Missing aisle lighting trim pieces near emergency exit rows.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-49468",
                                                     "description":  "Improper storage and labeling of hazardous materials in maintenance facility.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-15636",
                                                     "description":  "Slight hydraulic fluid seepage within limits on nose landing gear strut.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            },
                            {
                                "inspection_id":  "ISP-776040",
                                "date":  "2024-08-30",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-25041",
                                                     "description":  "Unapproved non-OEM replacement parts installed on landing gear assembly.",
                                                     "severity":  "Critical",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-63479",
                                                     "description":  "Outdated paper copy of operations manual in cockpit cabin flight bag.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            }
                        ]
    },
    {
        "operator_id":  "OP-1008",
        "operator_name":  "Summit Aviation Services",
        "organization_type":  "Maintenance (MRO)",
        "fleet_size":  0,
        "city":  "Denver",
        "state":  "CO",
        "region":  "Rocky Mountain",
        "risk_score":  2,
        "risk_level":  "Green",
        "months_since_last_inspection":  7,
        "last_inspection_date":  "2025-11-25",
        "active_findings_count":  0,
        "critical_active_count":  0,
        "major_active_count":  0,
        "minor_active_count":  0,
        "max_delay_days":  0,
        "xai_reasons":  [
                            {
                                "factor":  "Compliance Record",
                                "impact":  "Low",
                                "text":  "Excellent compliance history with no outstanding corrective actions and regular audit intervals."
                            }
                        ],
        "findings_trend":  [
                               {
                                   "date":  "2025-11-25",
                                   "total_findings":  2,
                                   "failed_findings":  0
                               },
                               {
                                   "date":  "2025-04-11",
                                   "total_findings":  null,
                                   "failed_findings":  1
                               },
                               {
                                   "date":  "2024-08-22",
                                   "total_findings":  5,
                                   "failed_findings":  1
                               }
                           ],
        "inspections":  [
                            {
                                "inspection_id":  "ISP-775689",
                                "date":  "2025-11-25",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-58859",
                                                     "description":  "Cabin crew communication system malfunctioning on multiple flights.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-89929",
                                                     "description":  "Inoperative emergency exit door slides on commercial passenger fleet.",
                                                     "severity":  "Critical",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            },
                            {
                                "inspection_id":  "ISP-677099",
                                "date":  "2025-04-11",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  {

                                             }
                            },
                            {
                                "inspection_id":  "ISP-433552",
                                "date":  "2024-08-22",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-68455",
                                                     "description":  "Incomplete maintenance release sign-offs for C-Check inspection.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-23724",
                                                     "description":  "Missing aisle lighting trim pieces near emergency exit rows.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-31301",
                                                     "description":  "Tool calibration log missing entry for torque wrench serial #8472.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-27960",
                                                     "description":  "Missing aisle lighting trim pieces near emergency exit rows.",
                                                     "severity":  "Minor",
                                                     "status":  "Delayed",
                                                     "days_delayed":  73
                                                 },
                                                 {
                                                     "finding_id":  "FND-39047",
                                                     "description":  "Minor cabin interior wear: seatbelt webbing frayed on row 14.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            }
                        ]
    },
    {
        "operator_id":  "OP-1009",
        "operator_name":  "Precision Aero Works",
        "organization_type":  "Maintenance (MRO)",
        "fleet_size":  0,
        "city":  "Dallas",
        "state":  "TX",
        "region":  "Southwest",
        "risk_score":  46,
        "risk_level":  "Yellow",
        "months_since_last_inspection":  13,
        "last_inspection_date":  "2025-05-29",
        "active_findings_count":  5,
        "critical_active_count":  0,
        "major_active_count":  3,
        "minor_active_count":  2,
        "max_delay_days":  163,
        "xai_reasons":  [
                            {
                                "factor":  "Major Findings",
                                "impact":  "Medium",
                                "text":  "Found 3 major non-conformances (e.g. documentation gaps, minor corrosion) unresolved."
                            },
                            {
                                "factor":  "Corrective Action Delay",
                                "impact":  "High",
                                "text":  "Corrective action plan is overdue. Longest delay is 163 days."
                            },
                            {
                                "factor":  "Inspection Recency",
                                "impact":  "Medium",
                                "text":  "Last audited 13 months ago. Standard surveillance window (12 months) has expired."
                            },
                            {
                                "factor":  "Negative Safety Trend",
                                "impact":  "Medium",
                                "text":  "Regulatory findings increased from  to 9 over the last two audits."
                            }
                        ],
        "findings_trend":  [
                               {
                                   "date":  "2025-05-29",
                                   "total_findings":  9,
                                   "failed_findings":  5
                               },
                               {
                                   "date":  "2024-07-21",
                                   "total_findings":  null,
                                   "failed_findings":  1
                               },
                               {
                                   "date":  "2023-08-05",
                                   "total_findings":  4,
                                   "failed_findings":  0
                               }
                           ],
        "inspections":  [
                            {
                                "inspection_id":  "ISP-290403",
                                "date":  "2025-05-29",
                                "type":  "Follow-up",
                                "result":  "Conditional",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-24289",
                                                     "description":  "Failure to perform mandatory Airworthiness Directive (AD) updates within prescribed timeframe.",
                                                     "severity":  "Major",
                                                     "status":  "Delayed",
                                                     "days_delayed":  104
                                                 },
                                                 {
                                                     "finding_id":  "FND-97648",
                                                     "description":  "Improper storage and labeling of hazardous materials in maintenance facility.",
                                                     "severity":  "Major",
                                                     "status":  "Delayed",
                                                     "days_delayed":  98
                                                 },
                                                 {
                                                     "finding_id":  "FND-38159",
                                                     "description":  "Major structural crack detected in main wing spar during non-destructive testing.",
                                                     "severity":  "Critical",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-91356",
                                                     "description":  "Cabin crew communication system malfunctioning on multiple flights.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-42405",
                                                     "description":  "Minor cabin interior wear: seatbelt webbing frayed on row 14.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-79464",
                                                     "description":  "Tool calibration log missing entry for torque wrench serial #8472.",
                                                     "severity":  "Minor",
                                                     "status":  "Delayed",
                                                     "days_delayed":  27
                                                 },
                                                 {
                                                     "finding_id":  "FND-43091",
                                                     "description":  "Incomplete maintenance release sign-offs for C-Check inspection.",
                                                     "severity":  "Major",
                                                     "status":  "Delayed",
                                                     "days_delayed":  163
                                                 },
                                                 {
                                                     "finding_id":  "FND-82540",
                                                     "description":  "Missing aisle lighting trim pieces near emergency exit rows.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-61023",
                                                     "description":  "Slight hydraulic fluid seepage within limits on nose landing gear strut.",
                                                     "severity":  "Minor",
                                                     "status":  "Delayed",
                                                     "days_delayed":  155
                                                 }
                                             ]
                            },
                            {
                                "inspection_id":  "ISP-479349",
                                "date":  "2024-07-21",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  {

                                             }
                            },
                            {
                                "inspection_id":  "ISP-498185",
                                "date":  "2023-08-05",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-20277",
                                                     "description":  "Minor cabin interior wear: seatbelt webbing frayed on row 14.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-41858",
                                                     "description":  "Tool calibration log missing entry for torque wrench serial #8472.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-56445",
                                                     "description":  "Outdated paper copy of operations manual in cockpit cabin flight bag.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-42552",
                                                     "description":  "Tool calibration log missing entry for torque wrench serial #8472.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            }
                        ]
    },
    {
        "operator_id":  "OP-1010",
        "operator_name":  "StarAlliance Tech",
        "organization_type":  "Maintenance (MRO)",
        "fleet_size":  0,
        "city":  "New York",
        "state":  "NY",
        "region":  "Eastern",
        "risk_score":  50,
        "risk_level":  "Yellow",
        "months_since_last_inspection":  14,
        "last_inspection_date":  "2025-04-29",
        "active_findings_count":  3,
        "critical_active_count":  1,
        "major_active_count":  2,
        "minor_active_count":  0,
        "max_delay_days":  171,
        "xai_reasons":  [
                            {
                                "factor":  "Critical Findings",
                                "impact":  "High",
                                "text":  "Found 1 critical safety violations (e.g. unapproved parts, training gaps) left unresolved."
                            },
                            {
                                "factor":  "Major Findings",
                                "impact":  "Medium",
                                "text":  "Found 2 major non-conformances (e.g. documentation gaps, minor corrosion) unresolved."
                            },
                            {
                                "factor":  "Corrective Action Delay",
                                "impact":  "High",
                                "text":  "Corrective action plan is overdue. Longest delay is 171 days."
                            },
                            {
                                "factor":  "Inspection Recency",
                                "impact":  "Medium",
                                "text":  "Last audited 14 months ago. Standard surveillance window (12 months) has expired."
                            },
                            {
                                "factor":  "Negative Safety Trend",
                                "impact":  "Medium",
                                "text":  "Regulatory findings increased from 3 to 6 over the last two audits."
                            }
                        ],
        "findings_trend":  [
                               {
                                   "date":  "2025-04-29",
                                   "total_findings":  6,
                                   "failed_findings":  3
                               },
                               {
                                   "date":  "2024-09-25",
                                   "total_findings":  3,
                                   "failed_findings":  0
                               },
                               {
                                   "date":  "2024-02-15",
                                   "total_findings":  null,
                                   "failed_findings":  1
                               }
                           ],
        "inspections":  [
                            {
                                "inspection_id":  "ISP-727154",
                                "date":  "2025-04-29",
                                "type":  "Follow-up",
                                "result":  "Fail",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-17320",
                                                     "description":  "Major structural crack detected in main wing spar during non-destructive testing.",
                                                     "severity":  "Critical",
                                                     "status":  "Delayed",
                                                     "days_delayed":  71
                                                 },
                                                 {
                                                     "finding_id":  "FND-41155",
                                                     "description":  "Failure to perform mandatory Airworthiness Directive (AD) updates within prescribed timeframe.",
                                                     "severity":  "Major",
                                                     "status":  "Delayed",
                                                     "days_delayed":  84
                                                 },
                                                 {
                                                     "finding_id":  "FND-45685",
                                                     "description":  "Cabin crew communication system malfunctioning on multiple flights.",
                                                     "severity":  "Major",
                                                     "status":  "Delayed",
                                                     "days_delayed":  171
                                                 },
                                                 {
                                                     "finding_id":  "FND-10177",
                                                     "description":  "Incomplete maintenance release sign-offs for C-Check inspection.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-92831",
                                                     "description":  "Corrosion levels exceeding allowable limits in fuselage skin section 4B.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-51755",
                                                     "description":  "Minor cabin interior wear: seatbelt webbing frayed on row 14.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            },
                            {
                                "inspection_id":  "ISP-172473",
                                "date":  "2024-09-25",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-38632",
                                                     "description":  "Major structural crack detected in main wing spar during non-destructive testing.",
                                                     "severity":  "Critical",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-72420",
                                                     "description":  "Incomplete maintenance release sign-offs for C-Check inspection.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-66944",
                                                     "description":  "Major structural crack detected in main wing spar during non-destructive testing.",
                                                     "severity":  "Critical",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            },
                            {
                                "inspection_id":  "ISP-628548",
                                "date":  "2024-02-15",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  {

                                             }
                            },
                            {
                                "inspection_id":  "ISP-390346",
                                "date":  "2023-05-10",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-76705",
                                                     "description":  "Corrosion levels exceeding allowable limits in fuselage skin section 4B.",
                                                     "severity":  "Major",
                                                     "status":  "Delayed",
                                                     "days_delayed":  145
                                                 },
                                                 {
                                                     "finding_id":  "FND-47302",
                                                     "description":  "Improper storage and labeling of hazardous materials in maintenance facility.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-33291",
                                                     "description":  "Inoperative emergency exit door slides on commercial passenger fleet.",
                                                     "severity":  "Critical",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            }
                        ]
    },
    {
        "operator_id":  "OP-1011",
        "operator_name":  "Eagle Flight Academy",
        "organization_type":  "Flight School",
        "fleet_size":  25,
        "city":  "New York",
        "state":  "NY",
        "region":  "Eastern",
        "risk_score":  52,
        "risk_level":  "Yellow",
        "months_since_last_inspection":  17,
        "last_inspection_date":  "2025-01-29",
        "active_findings_count":  4,
        "critical_active_count":  0,
        "major_active_count":  3,
        "minor_active_count":  1,
        "max_delay_days":  179,
        "xai_reasons":  [
                            {
                                "factor":  "Major Findings",
                                "impact":  "Medium",
                                "text":  "Found 3 major non-conformances (e.g. documentation gaps, minor corrosion) unresolved."
                            },
                            {
                                "factor":  "Corrective Action Delay",
                                "impact":  "High",
                                "text":  "Corrective action plan is overdue. Longest delay is 179 days."
                            },
                            {
                                "factor":  "Inspection Recency",
                                "impact":  "Medium",
                                "text":  "Last audited 17 months ago. Standard surveillance window (12 months) has expired."
                            },
                            {
                                "factor":  "Negative Safety Trend",
                                "impact":  "Medium",
                                "text":  "Regulatory findings increased from 2 to 4 over the last two audits."
                            }
                        ],
        "findings_trend":  [
                               {
                                   "date":  "2025-01-29",
                                   "total_findings":  4,
                                   "failed_findings":  4
                               },
                               {
                                   "date":  "2024-05-24",
                                   "total_findings":  2,
                                   "failed_findings":  1
                               }
                           ],
        "inspections":  [
                            {
                                "inspection_id":  "ISP-692161",
                                "date":  "2025-01-29",
                                "type":  "Follow-up",
                                "result":  "Conditional",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-44766",
                                                     "description":  "Cabin crew communication system malfunctioning on multiple flights.",
                                                     "severity":  "Major",
                                                     "status":  "Open",
                                                     "days_delayed":  9
                                                 },
                                                 {
                                                     "finding_id":  "FND-43732",
                                                     "description":  "Cabin crew communication system malfunctioning on multiple flights.",
                                                     "severity":  "Major",
                                                     "status":  "Open",
                                                     "days_delayed":  5
                                                 },
                                                 {
                                                     "finding_id":  "FND-67963",
                                                     "description":  "Cabin crew communication system malfunctioning on multiple flights.",
                                                     "severity":  "Major",
                                                     "status":  "Delayed",
                                                     "days_delayed":  77
                                                 },
                                                 {
                                                     "finding_id":  "FND-85375",
                                                     "description":  "Slight hydraulic fluid seepage within limits on nose landing gear strut.",
                                                     "severity":  "Minor",
                                                     "status":  "Delayed",
                                                     "days_delayed":  179
                                                 }
                                             ]
                            },
                            {
                                "inspection_id":  "ISP-867951",
                                "date":  "2024-05-24",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-14404",
                                                     "description":  "Outdated paper copy of operations manual in cockpit cabin flight bag.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-90465",
                                                     "description":  "Minor cabin interior wear: seatbelt webbing frayed on row 14.",
                                                     "severity":  "Minor",
                                                     "status":  "Delayed",
                                                     "days_delayed":  163
                                                 }
                                             ]
                            }
                        ]
    },
    {
        "operator_id":  "OP-1012",
        "operator_name":  "Falcon Aviation Training",
        "organization_type":  "Flight School",
        "fleet_size":  14,
        "city":  "Atlanta",
        "state":  "GA",
        "region":  "Southern",
        "risk_score":  100,
        "risk_level":  "Red",
        "months_since_last_inspection":  17,
        "last_inspection_date":  "2025-01-29",
        "active_findings_count":  9,
        "critical_active_count":  5,
        "major_active_count":  3,
        "minor_active_count":  1,
        "max_delay_days":  143,
        "xai_reasons":  [
                            {
                                "factor":  "Critical Findings",
                                "impact":  "High",
                                "text":  "Found 5 critical safety violations (e.g. unapproved parts, training gaps) left unresolved."
                            },
                            {
                                "factor":  "Major Findings",
                                "impact":  "Medium",
                                "text":  "Found 3 major non-conformances (e.g. documentation gaps, minor corrosion) unresolved."
                            },
                            {
                                "factor":  "Corrective Action Delay",
                                "impact":  "High",
                                "text":  "Corrective action plan is overdue. Longest delay is 143 days."
                            },
                            {
                                "factor":  "Inspection Recency",
                                "impact":  "Medium",
                                "text":  "Last audited 17 months ago. Standard surveillance window (12 months) has expired."
                            },
                            {
                                "factor":  "Negative Safety Trend",
                                "impact":  "Medium",
                                "text":  "Regulatory findings increased from 4 to 14 over the last two audits."
                            }
                        ],
        "findings_trend":  [
                               {
                                   "date":  "2025-01-29",
                                   "total_findings":  14,
                                   "failed_findings":  9
                               },
                               {
                                   "date":  "2024-04-14",
                                   "total_findings":  4,
                                   "failed_findings":  0
                               }
                           ],
        "inspections":  [
                            {
                                "inspection_id":  "ISP-558494",
                                "date":  "2025-01-29",
                                "type":  "Routine",
                                "result":  "Fail",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-31289",
                                                     "description":  "Incomplete maintenance release sign-offs for C-Check inspection.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-55710",
                                                     "description":  "Critical failure in pilot training documentation - flight crew flying with expired type ratings.",
                                                     "severity":  "Critical",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-89156",
                                                     "description":  "Failure to perform mandatory Airworthiness Directive (AD) updates within prescribed timeframe.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-26435",
                                                     "description":  "Critical failure in pilot training documentation - flight crew flying with expired type ratings.",
                                                     "severity":  "Critical",
                                                     "status":  "Open",
                                                     "days_delayed":  14
                                                 },
                                                 {
                                                     "finding_id":  "FND-33981",
                                                     "description":  "Minor cabin interior wear: seatbelt webbing frayed on row 14.",
                                                     "severity":  "Minor",
                                                     "status":  "Open",
                                                     "days_delayed":  21
                                                 },
                                                 {
                                                     "finding_id":  "FND-12927",
                                                     "description":  "Slight hydraulic fluid seepage within limits on nose landing gear strut.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-60769",
                                                     "description":  "Inoperative emergency exit door slides on commercial passenger fleet.",
                                                     "severity":  "Critical",
                                                     "status":  "Open",
                                                     "days_delayed":  29
                                                 },
                                                 {
                                                     "finding_id":  "FND-24131",
                                                     "description":  "Critical failure in pilot training documentation - flight crew flying with expired type ratings.",
                                                     "severity":  "Critical",
                                                     "status":  "Delayed",
                                                     "days_delayed":  30
                                                 },
                                                 {
                                                     "finding_id":  "FND-18549",
                                                     "description":  "Cabin crew communication system malfunctioning on multiple flights.",
                                                     "severity":  "Major",
                                                     "status":  "Delayed",
                                                     "days_delayed":  143
                                                 },
                                                 {
                                                     "finding_id":  "FND-23374",
                                                     "description":  "Inoperative emergency exit door slides on commercial passenger fleet.",
                                                     "severity":  "Critical",
                                                     "status":  "Delayed",
                                                     "days_delayed":  80
                                                 },
                                                 {
                                                     "finding_id":  "FND-12958",
                                                     "description":  "Cabin crew communication system malfunctioning on multiple flights.",
                                                     "severity":  "Major",
                                                     "status":  "Open",
                                                     "days_delayed":  7
                                                 },
                                                 {
                                                     "finding_id":  "FND-93132",
                                                     "description":  "Unapproved non-OEM replacement parts installed on landing gear assembly.",
                                                     "severity":  "Critical",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-97374",
                                                     "description":  "Improper storage and labeling of hazardous materials in maintenance facility.",
                                                     "severity":  "Major",
                                                     "status":  "Delayed",
                                                     "days_delayed":  29
                                                 },
                                                 {
                                                     "finding_id":  "FND-72925",
                                                     "description":  "Engine fire suppression systems disabled or out of inspection window.",
                                                     "severity":  "Critical",
                                                     "status":  "Delayed",
                                                     "days_delayed":  102
                                                 }
                                             ]
                            },
                            {
                                "inspection_id":  "ISP-285347",
                                "date":  "2024-04-14",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-72062",
                                                     "description":  "Major structural crack detected in main wing spar during non-destructive testing.",
                                                     "severity":  "Critical",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-65143",
                                                     "description":  "Slight hydraulic fluid seepage within limits on nose landing gear strut.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-97512",
                                                     "description":  "Missing aisle lighting trim pieces near emergency exit rows.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-76826",
                                                     "description":  "Major structural crack detected in main wing spar during non-destructive testing.",
                                                     "severity":  "Critical",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            }
                        ]
    },
    {
        "operator_id":  "OP-1013",
        "operator_name":  "Vanguard Flight Center",
        "organization_type":  "Flight School",
        "fleet_size":  30,
        "city":  "Chicago",
        "state":  "IL",
        "region":  "Great Lakes",
        "risk_score":  100,
        "risk_level":  "Red",
        "months_since_last_inspection":  23,
        "last_inspection_date":  "2024-08-02",
        "active_findings_count":  9,
        "critical_active_count":  5,
        "major_active_count":  3,
        "minor_active_count":  1,
        "max_delay_days":  159,
        "xai_reasons":  [
                            {
                                "factor":  "Critical Findings",
                                "impact":  "High",
                                "text":  "Found 5 critical safety violations (e.g. unapproved parts, training gaps) left unresolved."
                            },
                            {
                                "factor":  "Major Findings",
                                "impact":  "Medium",
                                "text":  "Found 3 major non-conformances (e.g. documentation gaps, minor corrosion) unresolved."
                            },
                            {
                                "factor":  "Corrective Action Delay",
                                "impact":  "High",
                                "text":  "Corrective action plan is overdue. Longest delay is 159 days."
                            },
                            {
                                "factor":  "Inspection Recency",
                                "impact":  "Medium",
                                "text":  "Last audited 23 months ago. Standard surveillance window (12 months) has expired."
                            },
                            {
                                "factor":  "Negative Safety Trend",
                                "impact":  "Medium",
                                "text":  "Regulatory findings increased from 5 to 10 over the last two audits."
                            }
                        ],
        "findings_trend":  [
                               {
                                   "date":  "2024-08-02",
                                   "total_findings":  10,
                                   "failed_findings":  9
                               },
                               {
                                   "date":  "2023-11-15",
                                   "total_findings":  5,
                                   "failed_findings":  0
                               },
                               {
                                   "date":  "2023-02-03",
                                   "total_findings":  null,
                                   "failed_findings":  0
                               }
                           ],
        "inspections":  [
                            {
                                "inspection_id":  "ISP-283259",
                                "date":  "2024-08-02",
                                "type":  "Special",
                                "result":  "Fail",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-74760",
                                                     "description":  "Engine fire suppression systems disabled or out of inspection window.",
                                                     "severity":  "Critical",
                                                     "status":  "Delayed",
                                                     "days_delayed":  69
                                                 },
                                                 {
                                                     "finding_id":  "FND-30474",
                                                     "description":  "Failure to perform mandatory Airworthiness Directive (AD) updates within prescribed timeframe.",
                                                     "severity":  "Major",
                                                     "status":  "Delayed",
                                                     "days_delayed":  151
                                                 },
                                                 {
                                                     "finding_id":  "FND-24480",
                                                     "description":  "Slight hydraulic fluid seepage within limits on nose landing gear strut.",
                                                     "severity":  "Minor",
                                                     "status":  "Open",
                                                     "days_delayed":  4
                                                 },
                                                 {
                                                     "finding_id":  "FND-45629",
                                                     "description":  "Corrosion levels exceeding allowable limits in fuselage skin section 4B.",
                                                     "severity":  "Major",
                                                     "status":  "Delayed",
                                                     "days_delayed":  159
                                                 },
                                                 {
                                                     "finding_id":  "FND-20567",
                                                     "description":  "Unapproved non-OEM replacement parts installed on landing gear assembly.",
                                                     "severity":  "Critical",
                                                     "status":  "Delayed",
                                                     "days_delayed":  110
                                                 },
                                                 {
                                                     "finding_id":  "FND-68185",
                                                     "description":  "Inoperative emergency exit door slides on commercial passenger fleet.",
                                                     "severity":  "Critical",
                                                     "status":  "Delayed",
                                                     "days_delayed":  29
                                                 },
                                                 {
                                                     "finding_id":  "FND-65874",
                                                     "description":  "Inoperative emergency exit door slides on commercial passenger fleet.",
                                                     "severity":  "Critical",
                                                     "status":  "Open",
                                                     "days_delayed":  24
                                                 },
                                                 {
                                                     "finding_id":  "FND-37330",
                                                     "description":  "Critical failure in pilot training documentation - flight crew flying with expired type ratings.",
                                                     "severity":  "Critical",
                                                     "status":  "Delayed",
                                                     "days_delayed":  70
                                                 },
                                                 {
                                                     "finding_id":  "FND-93356",
                                                     "description":  "Cabin crew communication system malfunctioning on multiple flights.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-43701",
                                                     "description":  "Improper storage and labeling of hazardous materials in maintenance facility.",
                                                     "severity":  "Major",
                                                     "status":  "Open",
                                                     "days_delayed":  12
                                                 }
                                             ]
                            },
                            {
                                "inspection_id":  "ISP-857464",
                                "date":  "2023-11-15",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-92203",
                                                     "description":  "Minor cabin interior wear: seatbelt webbing frayed on row 14.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-12090",
                                                     "description":  "Corrosion levels exceeding allowable limits in fuselage skin section 4B.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-64072",
                                                     "description":  "Critical failure in pilot training documentation - flight crew flying with expired type ratings.",
                                                     "severity":  "Critical",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-44167",
                                                     "description":  "Tool calibration log missing entry for torque wrench serial #8472.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-33456",
                                                     "description":  "Outdated paper copy of operations manual in cockpit cabin flight bag.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            },
                            {
                                "inspection_id":  "ISP-500329",
                                "date":  "2023-02-03",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  {
                                                 "finding_id":  "FND-26228",
                                                 "description":  "Minor cabin interior wear: seatbelt webbing frayed on row 14.",
                                                 "severity":  "Minor",
                                                 "status":  "Resolved",
                                                 "days_delayed":  0
                                             }
                            },
                            {
                                "inspection_id":  "ISP-435194",
                                "date":  "2022-05-20",
                                "type":  "Routine",
                                "result":  "Fail",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-53391",
                                                     "description":  "Failure to perform mandatory Airworthiness Directive (AD) updates within prescribed timeframe.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-23443",
                                                     "description":  "Slight hydraulic fluid seepage within limits on nose landing gear strut.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-47022",
                                                     "description":  "Tool calibration log missing entry for torque wrench serial #8472.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-20943",
                                                     "description":  "Inoperative emergency exit door slides on commercial passenger fleet.",
                                                     "severity":  "Critical",
                                                     "status":  "Delayed",
                                                     "days_delayed":  115
                                                 },
                                                 {
                                                     "finding_id":  "FND-63617",
                                                     "description":  "Outdated paper copy of operations manual in cockpit cabin flight bag.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            }
                        ]
    },
    {
        "operator_id":  "OP-1014",
        "operator_name":  "Skyward Drone Delivery",
        "organization_type":  "Drone Operator",
        "fleet_size":  120,
        "city":  "Miami",
        "state":  "FL",
        "region":  "Southern",
        "risk_score":  16,
        "risk_level":  "Green",
        "months_since_last_inspection":  13,
        "last_inspection_date":  "2025-05-29",
        "active_findings_count":  2,
        "critical_active_count":  0,
        "major_active_count":  1,
        "minor_active_count":  1,
        "max_delay_days":  22,
        "xai_reasons":  [
                            {
                                "factor":  "Major Findings",
                                "impact":  "Medium",
                                "text":  "Found 1 major non-conformances (e.g. documentation gaps, minor corrosion) unresolved."
                            },
                            {
                                "factor":  "Inspection Recency",
                                "impact":  "Medium",
                                "text":  "Last audited 13 months ago. Standard surveillance window (12 months) has expired."
                            }
                        ],
        "findings_trend":  [
                               {
                                   "date":  "2025-05-29",
                                   "total_findings":  3,
                                   "failed_findings":  2
                               },
                               {
                                   "date":  "2024-10-04",
                                   "total_findings":  3,
                                   "failed_findings":  1
                               },
                               {
                                   "date":  "2024-03-11",
                                   "total_findings":  3,
                                   "failed_findings":  0
                               }
                           ],
        "inspections":  [
                            {
                                "inspection_id":  "ISP-106642",
                                "date":  "2025-05-29",
                                "type":  "Special",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-89984",
                                                     "description":  "Tool calibration log missing entry for torque wrench serial #8472.",
                                                     "severity":  "Minor",
                                                     "status":  "Open",
                                                     "days_delayed":  16
                                                 },
                                                 {
                                                     "finding_id":  "FND-70501",
                                                     "description":  "Corrosion levels exceeding allowable limits in fuselage skin section 4B.",
                                                     "severity":  "Major",
                                                     "status":  "Delayed",
                                                     "days_delayed":  22
                                                 },
                                                 {
                                                     "finding_id":  "FND-10233",
                                                     "description":  "Corrosion levels exceeding allowable limits in fuselage skin section 4B.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            },
                            {
                                "inspection_id":  "ISP-541548",
                                "date":  "2024-10-04",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-30642",
                                                     "description":  "Slight hydraulic fluid seepage within limits on nose landing gear strut.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-58199",
                                                     "description":  "Missing aisle lighting trim pieces near emergency exit rows.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-37060",
                                                     "description":  "Tool calibration log missing entry for torque wrench serial #8472.",
                                                     "severity":  "Minor",
                                                     "status":  "Delayed",
                                                     "days_delayed":  114
                                                 }
                                             ]
                            },
                            {
                                "inspection_id":  "ISP-730377",
                                "date":  "2024-03-11",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-29801",
                                                     "description":  "Outdated paper copy of operations manual in cockpit cabin flight bag.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-70550",
                                                     "description":  "Engine fire suppression systems disabled or out of inspection window.",
                                                     "severity":  "Critical",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-15245",
                                                     "description":  "Unapproved non-OEM replacement parts installed on landing gear assembly.",
                                                     "severity":  "Critical",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            },
                            {
                                "inspection_id":  "ISP-275743",
                                "date":  "2023-06-06",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  {
                                                 "finding_id":  "FND-36071",
                                                 "description":  "Incomplete maintenance release sign-offs for C-Check inspection.",
                                                 "severity":  "Major",
                                                 "status":  "Resolved",
                                                 "days_delayed":  0
                                             }
                            }
                        ]
    },
    {
        "operator_id":  "OP-1015",
        "operator_name":  "Precision Crop Drones",
        "organization_type":  "Drone Operator",
        "fleet_size":  85,
        "city":  "Seattle",
        "state":  "WA",
        "region":  "Northwest",
        "risk_score":  16,
        "risk_level":  "Green",
        "months_since_last_inspection":  13,
        "last_inspection_date":  "2025-05-29",
        "active_findings_count":  1,
        "critical_active_count":  0,
        "major_active_count":  1,
        "minor_active_count":  0,
        "max_delay_days":  50,
        "xai_reasons":  [
                            {
                                "factor":  "Major Findings",
                                "impact":  "Medium",
                                "text":  "Found 1 major non-conformances (e.g. documentation gaps, minor corrosion) unresolved."
                            },
                            {
                                "factor":  "Corrective Action Delay",
                                "impact":  "Medium",
                                "text":  "Corrective action plan is overdue. Longest delay is 50 days."
                            },
                            {
                                "factor":  "Inspection Recency",
                                "impact":  "Medium",
                                "text":  "Last audited 13 months ago. Standard surveillance window (12 months) has expired."
                            }
                        ],
        "findings_trend":  [
                               {
                                   "date":  "2025-05-29",
                                   "total_findings":  2,
                                   "failed_findings":  1
                               },
                               {
                                   "date":  "2024-08-01",
                                   "total_findings":  5,
                                   "failed_findings":  1
                               }
                           ],
        "inspections":  [
                            {
                                "inspection_id":  "ISP-107970",
                                "date":  "2025-05-29",
                                "type":  "Follow-up",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-54287",
                                                     "description":  "Cabin crew communication system malfunctioning on multiple flights.",
                                                     "severity":  "Major",
                                                     "status":  "Delayed",
                                                     "days_delayed":  50
                                                 },
                                                 {
                                                     "finding_id":  "FND-65981",
                                                     "description":  "Missing aisle lighting trim pieces near emergency exit rows.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            },
                            {
                                "inspection_id":  "ISP-774349",
                                "date":  "2024-08-01",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-20493",
                                                     "description":  "Outdated paper copy of operations manual in cockpit cabin flight bag.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-52662",
                                                     "description":  "Incomplete maintenance release sign-offs for C-Check inspection.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-73126",
                                                     "description":  "Incomplete maintenance release sign-offs for C-Check inspection.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-27448",
                                                     "description":  "Outdated paper copy of operations manual in cockpit cabin flight bag.",
                                                     "severity":  "Minor",
                                                     "status":  "Delayed",
                                                     "days_delayed":  165
                                                 },
                                                 {
                                                     "finding_id":  "FND-15234",
                                                     "description":  "Cabin crew communication system malfunctioning on multiple flights.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            }
                        ]
    },
    {
        "operator_id":  "OP-1016",
        "operator_name":  "Helix Survey \u0026 Mapping",
        "organization_type":  "Drone Operator",
        "fleet_size":  40,
        "city":  "Miami",
        "state":  "FL",
        "region":  "Southern",
        "risk_score":  17,
        "risk_level":  "Green",
        "months_since_last_inspection":  9,
        "last_inspection_date":  "2025-09-26",
        "active_findings_count":  1,
        "critical_active_count":  1,
        "major_active_count":  0,
        "minor_active_count":  0,
        "max_delay_days":  16,
        "xai_reasons":  [
                            {
                                "factor":  "Critical Findings",
                                "impact":  "High",
                                "text":  "Found 1 critical safety violations (e.g. unapproved parts, training gaps) left unresolved."
                            }
                        ],
        "findings_trend":  [
                               {
                                   "date":  "2025-09-26",
                                   "total_findings":  2,
                                   "failed_findings":  1
                               },
                               {
                                   "date":  "2025-03-29",
                                   "total_findings":  null,
                                   "failed_findings":  0
                               },
                               {
                                   "date":  "2024-09-02",
                                   "total_findings":  5,
                                   "failed_findings":  0
                               }
                           ],
        "inspections":  [
                            {
                                "inspection_id":  "ISP-710256",
                                "date":  "2025-09-26",
                                "type":  "Special",
                                "result":  "Fail",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-53418",
                                                     "description":  "Critical failure in pilot training documentation - flight crew flying with expired type ratings.",
                                                     "severity":  "Critical",
                                                     "status":  "Open",
                                                     "days_delayed":  16
                                                 },
                                                 {
                                                     "finding_id":  "FND-92490",
                                                     "description":  "Cabin crew communication system malfunctioning on multiple flights.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            },
                            {
                                "inspection_id":  "ISP-203696",
                                "date":  "2025-03-29",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  {
                                                 "finding_id":  "FND-59235",
                                                 "description":  "Tool calibration log missing entry for torque wrench serial #8472.",
                                                 "severity":  "Minor",
                                                 "status":  "Resolved",
                                                 "days_delayed":  0
                                             }
                            },
                            {
                                "inspection_id":  "ISP-405645",
                                "date":  "2024-09-02",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-46638",
                                                     "description":  "Improper storage and labeling of hazardous materials in maintenance facility.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-68081",
                                                     "description":  "Corrosion levels exceeding allowable limits in fuselage skin section 4B.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-86325",
                                                     "description":  "Improper storage and labeling of hazardous materials in maintenance facility.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-34992",
                                                     "description":  "Unapproved non-OEM replacement parts installed on landing gear assembly.",
                                                     "severity":  "Critical",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-92934",
                                                     "description":  "Incomplete maintenance release sign-offs for C-Check inspection.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            },
                            {
                                "inspection_id":  "ISP-967749",
                                "date":  "2023-10-04",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  {

                                             }
                            }
                        ]
    },
    {
        "operator_id":  "OP-1017",
        "operator_name":  "Urban Flight Logistics",
        "organization_type":  "Drone Operator",
        "fleet_size":  55,
        "city":  "Seattle",
        "state":  "WA",
        "region":  "Northwest",
        "risk_score":  60,
        "risk_level":  "Yellow",
        "months_since_last_inspection":  9,
        "last_inspection_date":  "2025-09-26",
        "active_findings_count":  4,
        "critical_active_count":  2,
        "major_active_count":  2,
        "minor_active_count":  0,
        "max_delay_days":  166,
        "xai_reasons":  [
                            {
                                "factor":  "Critical Findings",
                                "impact":  "High",
                                "text":  "Found 2 critical safety violations (e.g. unapproved parts, training gaps) left unresolved."
                            },
                            {
                                "factor":  "Major Findings",
                                "impact":  "Medium",
                                "text":  "Found 2 major non-conformances (e.g. documentation gaps, minor corrosion) unresolved."
                            },
                            {
                                "factor":  "Corrective Action Delay",
                                "impact":  "High",
                                "text":  "Corrective action plan is overdue. Longest delay is 166 days."
                            },
                            {
                                "factor":  "Negative Safety Trend",
                                "impact":  "Medium",
                                "text":  "Regulatory findings increased from  to 5 over the last two audits."
                            }
                        ],
        "findings_trend":  [
                               {
                                   "date":  "2025-09-26",
                                   "total_findings":  5,
                                   "failed_findings":  4
                               },
                               {
                                   "date":  "2025-01-07",
                                   "total_findings":  null,
                                   "failed_findings":  0
                               },
                               {
                                   "date":  "2024-03-21",
                                   "total_findings":  5,
                                   "failed_findings":  0
                               }
                           ],
        "inspections":  [
                            {
                                "inspection_id":  "ISP-510898",
                                "date":  "2025-09-26",
                                "type":  "Follow-up",
                                "result":  "Fail",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-34366",
                                                     "description":  "Improper storage and labeling of hazardous materials in maintenance facility.",
                                                     "severity":  "Major",
                                                     "status":  "Delayed",
                                                     "days_delayed":  120
                                                 },
                                                 {
                                                     "finding_id":  "FND-33212",
                                                     "description":  "Unapproved non-OEM replacement parts installed on landing gear assembly.",
                                                     "severity":  "Critical",
                                                     "status":  "Delayed",
                                                     "days_delayed":  17
                                                 },
                                                 {
                                                     "finding_id":  "FND-33956",
                                                     "description":  "Improper storage and labeling of hazardous materials in maintenance facility.",
                                                     "severity":  "Major",
                                                     "status":  "Delayed",
                                                     "days_delayed":  166
                                                 },
                                                 {
                                                     "finding_id":  "FND-33909",
                                                     "description":  "Engine fire suppression systems disabled or out of inspection window.",
                                                     "severity":  "Critical",
                                                     "status":  "Delayed",
                                                     "days_delayed":  162
                                                 },
                                                 {
                                                     "finding_id":  "FND-21571",
                                                     "description":  "Failure to perform mandatory Airworthiness Directive (AD) updates within prescribed timeframe.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            },
                            {
                                "inspection_id":  "ISP-135483",
                                "date":  "2025-01-07",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  {
                                                 "finding_id":  "FND-82665",
                                                 "description":  "Inoperative emergency exit door slides on commercial passenger fleet.",
                                                 "severity":  "Critical",
                                                 "status":  "Resolved",
                                                 "days_delayed":  0
                                             }
                            },
                            {
                                "inspection_id":  "ISP-213719",
                                "date":  "2024-03-21",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-57075",
                                                     "description":  "Corrosion levels exceeding allowable limits in fuselage skin section 4B.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-82697",
                                                     "description":  "Incomplete maintenance release sign-offs for C-Check inspection.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-70306",
                                                     "description":  "Missing aisle lighting trim pieces near emergency exit rows.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-98026",
                                                     "description":  "Engine fire suppression systems disabled or out of inspection window.",
                                                     "severity":  "Critical",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-15941",
                                                     "description":  "Failure to perform mandatory Airworthiness Directive (AD) updates within prescribed timeframe.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            },
                            {
                                "inspection_id":  "ISP-532478",
                                "date":  "2023-08-05",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  {
                                                 "finding_id":  "FND-28421",
                                                 "description":  "Cabin crew communication system malfunctioning on multiple flights.",
                                                 "severity":  "Major",
                                                 "status":  "Resolved",
                                                 "days_delayed":  0
                                             }
                            }
                        ]
    },
    {
        "operator_id":  "OP-1018",
        "operator_name":  "BlueRidge Regional Air",
        "organization_type":  "Commercial Airline",
        "fleet_size":  15,
        "city":  "Dallas",
        "state":  "TX",
        "region":  "Southwest",
        "risk_score":  0,
        "risk_level":  "Green",
        "months_since_last_inspection":  9,
        "last_inspection_date":  "2025-09-26",
        "active_findings_count":  0,
        "critical_active_count":  0,
        "major_active_count":  0,
        "minor_active_count":  0,
        "max_delay_days":  0,
        "xai_reasons":  [
                            {
                                "factor":  "Compliance Record",
                                "impact":  "Low",
                                "text":  "Excellent compliance history with no outstanding corrective actions and regular audit intervals."
                            }
                        ],
        "findings_trend":  [
                               {
                                   "date":  "2025-09-26",
                                   "total_findings":  null,
                                   "failed_findings":  0
                               },
                               {
                                   "date":  "2024-10-20",
                                   "total_findings":  null,
                                   "failed_findings":  0
                               },
                               {
                                   "date":  "2024-01-08",
                                   "total_findings":  4,
                                   "failed_findings":  0
                               }
                           ],
        "inspections":  [
                            {
                                "inspection_id":  "ISP-621389",
                                "date":  "2025-09-26",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  {
                                                 "finding_id":  "FND-95987",
                                                 "description":  "Incomplete maintenance release sign-offs for C-Check inspection.",
                                                 "severity":  "Major",
                                                 "status":  "Resolved",
                                                 "days_delayed":  0
                                             }
                            },
                            {
                                "inspection_id":  "ISP-231358",
                                "date":  "2024-10-20",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  {
                                                 "finding_id":  "FND-76338",
                                                 "description":  "Incomplete maintenance release sign-offs for C-Check inspection.",
                                                 "severity":  "Major",
                                                 "status":  "Resolved",
                                                 "days_delayed":  0
                                             }
                            },
                            {
                                "inspection_id":  "ISP-649309",
                                "date":  "2024-01-08",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-18620",
                                                     "description":  "Tool calibration log missing entry for torque wrench serial #8472.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-73083",
                                                     "description":  "Missing aisle lighting trim pieces near emergency exit rows.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-67944",
                                                     "description":  "Outdated paper copy of operations manual in cockpit cabin flight bag.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-45212",
                                                     "description":  "Missing aisle lighting trim pieces near emergency exit rows.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            },
                            {
                                "inspection_id":  "ISP-201135",
                                "date":  "2023-04-17",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  {

                                             }
                            }
                        ]
    },
    {
        "operator_id":  "OP-1019",
        "operator_name":  "Centennial Flight School",
        "organization_type":  "Flight School",
        "fleet_size":  12,
        "city":  "Los Angeles",
        "state":  "CA",
        "region":  "Western",
        "risk_score":  4,
        "risk_level":  "Green",
        "months_since_last_inspection":  5,
        "last_inspection_date":  "2026-01-24",
        "active_findings_count":  0,
        "critical_active_count":  0,
        "major_active_count":  0,
        "minor_active_count":  0,
        "max_delay_days":  0,
        "xai_reasons":  [
                            {
                                "factor":  "Compliance Record",
                                "impact":  "Low",
                                "text":  "Excellent compliance history with no outstanding corrective actions and regular audit intervals."
                            }
                        ],
        "findings_trend":  [
                               {
                                   "date":  "2026-01-24",
                                   "total_findings":  null,
                                   "failed_findings":  0
                               },
                               {
                                   "date":  "2025-02-16",
                                   "total_findings":  null,
                                   "failed_findings":  0
                               }
                           ],
        "inspections":  [
                            {
                                "inspection_id":  "ISP-955006",
                                "date":  "2026-01-24",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  {
                                                 "finding_id":  "FND-47746",
                                                 "description":  "Minor cabin interior wear: seatbelt webbing frayed on row 14.",
                                                 "severity":  "Minor",
                                                 "status":  "Resolved",
                                                 "days_delayed":  0
                                             }
                            },
                            {
                                "inspection_id":  "ISP-710967",
                                "date":  "2025-02-16",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  {
                                                 "finding_id":  "FND-75319",
                                                 "description":  "Minor cabin interior wear: seatbelt webbing frayed on row 14.",
                                                 "severity":  "Minor",
                                                 "status":  "Resolved",
                                                 "days_delayed":  0
                                             }
                            }
                        ]
    },
    {
        "operator_id":  "OP-1020",
        "operator_name":  "Titan Cargo Services",
        "organization_type":  "Cargo Operator",
        "fleet_size":  8,
        "city":  "Atlanta",
        "state":  "GA",
        "region":  "Southern",
        "risk_score":  3,
        "risk_level":  "Green",
        "months_since_last_inspection":  6,
        "last_inspection_date":  "2025-12-25",
        "active_findings_count":  0,
        "critical_active_count":  0,
        "major_active_count":  0,
        "minor_active_count":  0,
        "max_delay_days":  0,
        "xai_reasons":  [
                            {
                                "factor":  "Compliance Record",
                                "impact":  "Low",
                                "text":  "Excellent compliance history with no outstanding corrective actions and regular audit intervals."
                            }
                        ],
        "findings_trend":  [
                               {
                                   "date":  "2025-12-25",
                                   "total_findings":  4,
                                   "failed_findings":  0
                               },
                               {
                                   "date":  "2025-05-22",
                                   "total_findings":  null,
                                   "failed_findings":  1
                               },
                               {
                                   "date":  "2024-10-25",
                                   "total_findings":  5,
                                   "failed_findings":  0
                               }
                           ],
        "inspections":  [
                            {
                                "inspection_id":  "ISP-584703",
                                "date":  "2025-12-25",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-48671",
                                                     "description":  "Improper storage and labeling of hazardous materials in maintenance facility.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-45192",
                                                     "description":  "Cabin crew communication system malfunctioning on multiple flights.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-81083",
                                                     "description":  "Minor cabin interior wear: seatbelt webbing frayed on row 14.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-85932",
                                                     "description":  "Tool calibration log missing entry for torque wrench serial #8472.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            },
                            {
                                "inspection_id":  "ISP-496397",
                                "date":  "2025-05-22",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  {

                                             }
                            },
                            {
                                "inspection_id":  "ISP-937308",
                                "date":  "2024-10-25",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-77013",
                                                     "description":  "Slight hydraulic fluid seepage within limits on nose landing gear strut.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-21074",
                                                     "description":  "Corrosion levels exceeding allowable limits in fuselage skin section 4B.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-65046",
                                                     "description":  "Incomplete maintenance release sign-offs for C-Check inspection.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-92190",
                                                     "description":  "Minor cabin interior wear: seatbelt webbing frayed on row 14.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-43307",
                                                     "description":  "Outdated paper copy of operations manual in cockpit cabin flight bag.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            }
                        ]
    },
    {
        "operator_id":  "OP-1021",
        "operator_name":  "AeroTech Solutions",
        "organization_type":  "Maintenance (MRO)",
        "fleet_size":  0,
        "city":  "Miami",
        "state":  "FL",
        "region":  "Southern",
        "risk_score":  82,
        "risk_level":  "Red",
        "months_since_last_inspection":  19,
        "last_inspection_date":  "2024-11-30",
        "active_findings_count":  5,
        "critical_active_count":  4,
        "major_active_count":  1,
        "minor_active_count":  0,
        "max_delay_days":  165,
        "xai_reasons":  [
                            {
                                "factor":  "Critical Findings",
                                "impact":  "High",
                                "text":  "Found 4 critical safety violations (e.g. unapproved parts, training gaps) left unresolved."
                            },
                            {
                                "factor":  "Major Findings",
                                "impact":  "Medium",
                                "text":  "Found 1 major non-conformances (e.g. documentation gaps, minor corrosion) unresolved."
                            },
                            {
                                "factor":  "Corrective Action Delay",
                                "impact":  "High",
                                "text":  "Corrective action plan is overdue. Longest delay is 165 days."
                            },
                            {
                                "factor":  "Inspection Recency",
                                "impact":  "Medium",
                                "text":  "Last audited 19 months ago. Standard surveillance window (12 months) has expired."
                            },
                            {
                                "factor":  "Negative Safety Trend",
                                "impact":  "Medium",
                                "text":  "Regulatory findings increased from 3 to 7 over the last two audits."
                            }
                        ],
        "findings_trend":  [
                               {
                                   "date":  "2024-11-30",
                                   "total_findings":  7,
                                   "failed_findings":  5
                               },
                               {
                                   "date":  "2023-12-19",
                                   "total_findings":  3,
                                   "failed_findings":  0
                               }
                           ],
        "inspections":  [
                            {
                                "inspection_id":  "ISP-777736",
                                "date":  "2024-11-30",
                                "type":  "Follow-up",
                                "result":  "Fail",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-26534",
                                                     "description":  "Inoperative emergency exit door slides on commercial passenger fleet.",
                                                     "severity":  "Critical",
                                                     "status":  "Delayed",
                                                     "days_delayed":  133
                                                 },
                                                 {
                                                     "finding_id":  "FND-11064",
                                                     "description":  "Unapproved non-OEM replacement parts installed on landing gear assembly.",
                                                     "severity":  "Critical",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-71768",
                                                     "description":  "Cabin crew communication system malfunctioning on multiple flights.",
                                                     "severity":  "Major",
                                                     "status":  "Open",
                                                     "days_delayed":  2
                                                 },
                                                 {
                                                     "finding_id":  "FND-25214",
                                                     "description":  "Engine fire suppression systems disabled or out of inspection window.",
                                                     "severity":  "Critical",
                                                     "status":  "Delayed",
                                                     "days_delayed":  121
                                                 },
                                                 {
                                                     "finding_id":  "FND-70461",
                                                     "description":  "Unapproved non-OEM replacement parts installed on landing gear assembly.",
                                                     "severity":  "Critical",
                                                     "status":  "Delayed",
                                                     "days_delayed":  165
                                                 },
                                                 {
                                                     "finding_id":  "FND-62267",
                                                     "description":  "Inoperative emergency exit door slides on commercial passenger fleet.",
                                                     "severity":  "Critical",
                                                     "status":  "Delayed",
                                                     "days_delayed":  44
                                                 },
                                                 {
                                                     "finding_id":  "FND-46423",
                                                     "description":  "Improper storage and labeling of hazardous materials in maintenance facility.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            },
                            {
                                "inspection_id":  "ISP-743525",
                                "date":  "2023-12-19",
                                "type":  "Routine",
                                "result":  "Pass",
                                "findings":  [
                                                 {
                                                     "finding_id":  "FND-81821",
                                                     "description":  "Failure to perform mandatory Airworthiness Directive (AD) updates within prescribed timeframe.",
                                                     "severity":  "Major",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-69269",
                                                     "description":  "Minor cabin interior wear: seatbelt webbing frayed on row 14.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 },
                                                 {
                                                     "finding_id":  "FND-12541",
                                                     "description":  "Outdated paper copy of operations manual in cockpit cabin flight bag.",
                                                     "severity":  "Minor",
                                                     "status":  "Resolved",
                                                     "days_delayed":  0
                                                 }
                                             ]
                            }
                        ]
    }
];
