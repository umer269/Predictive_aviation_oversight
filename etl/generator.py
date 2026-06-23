import json
import random
import os
from datetime import datetime, timedelta

# Constants for operator generation
ORG_TYPES = ["Commercial Airline", "Cargo Operator", "Maintenance (MRO)", "Flight School", "Drone Operator"]
LOCATIONS = [
    {"city": "Chicago", "state": "IL", "region": "Great Lakes"},
    {"city": "Atlanta", "state": "GA", "region": "Southern"},
    {"city": "Dallas", "state": "TX", "region": "Southwest"},
    {"city": "Seattle", "state": "WA", "region": "Northwest"},
    {"city": "New York", "state": "NY", "region": "Eastern"},
    {"city": "Los Angeles", "state": "CA", "region": "Western"},
    {"city": "Miami", "state": "FL", "region": "Southern"},
    {"city": "Denver", "state": "CO", "region": "Rocky Mountain"}
]

OPERATORS = [
    # Commercial
    {"name": "AeroStar Airlines", "type": "Commercial Airline", "fleet_size": 142},
    {"name": "TransNational Air", "type": "Commercial Airline", "fleet_size": 95},
    {"name": "Pacific Coast Airways", "type": "Commercial Airline", "fleet_size": 48},
    {"name": "SkyLine Express", "type": "Commercial Airline", "fleet_size": 64},
    # Cargo
    {"name": "Apex Cargo Logistics", "type": "Cargo Operator", "fleet_size": 35},
    {"name": "Global Freight Wings", "type": "Cargo Operator", "fleet_size": 22},
    {"name": "Swift Delivery Air", "type": "Cargo Operator", "fleet_size": 18},
    # MRO
    {"name": "Horizon Maintenance Hub", "type": "Maintenance (MRO)", "fleet_size": 0},
    {"name": "Summit Aviation Services", "type": "Maintenance (MRO)", "fleet_size": 0},
    {"name": "Precision Aero Works", "type": "Maintenance (MRO)", "fleet_size": 0},
    {"name": "StarAlliance Tech", "type": "Maintenance (MRO)", "fleet_size": 0},
    # Flight School
    {"name": "Eagle Flight Academy", "type": "Flight School", "fleet_size": 25},
    {"name": "Falcon Aviation Training", "type": "Flight School", "fleet_size": 14},
    {"name": "Vanguard Flight Center", "type": "Flight School", "fleet_size": 30},
    # Drone
    {"name": "Skyward Drone Delivery", "type": "Drone Operator", "fleet_size": 120},
    {"name": "Precision Crop Drones", "type": "Drone Operator", "fleet_size": 85},
    {"name": "Helix Survey & Mapping", "type": "Drone Operator", "fleet_size": 40},
    {"name": "Urban Flight Logistics", "type": "Drone Operator", "fleet_size": 55},
    # Add a few mixed ones
    {"name": "BlueRidge Regional Air", "type": "Commercial Airline", "fleet_size": 15},
    {"name": "Centennial Flight School", "type": "Flight School", "fleet_size": 12},
    {"name": "Titan Cargo Services", "type": "Cargo Operator", "fleet_size": 8},
    {"name": "AeroTech Solutions", "type": "Maintenance (MRO)", "fleet_size": 0}
]

FINDING_DESCRIPTIONS = {
    "Critical": [
        "Unapproved non-OEM replacement parts installed on landing gear assembly.",
        "Major structural crack detected in main wing spar during non-destructive testing.",
        "Critical failure in pilot training documentation - flight crew flying with expired type ratings.",
        "Inoperative emergency exit door slides on commercial passenger fleet.",
        "Engine fire suppression systems disabled or out of inspection window."
    ],
    "Major": [
        "Corrosion levels exceeding allowable limits in fuselage skin section 4B.",
        "Incomplete maintenance release sign-offs for C-Check inspection.",
        "Failure to perform mandatory Airworthiness Directive (AD) updates within prescribed timeframe.",
        "Cabin crew communication system malfunctioning on multiple flights.",
        "Improper storage and labeling of hazardous materials in maintenance facility."
    ],
    "Minor": [
        "Outdated paper copy of operations manual in cockpit cabin flight bag.",
        "Minor cabin interior wear: seatbelt webbing frayed on row 14.",
        "Slight hydraulic fluid seepage within limits on nose landing gear strut.",
        "Tool calibration log missing entry for torque wrench serial #8472.",
        "Missing aisle lighting trim pieces near emergency exit rows."
    ]
}

def generate_findings(num_findings, severity_mix, status_mix):
    findings = []
    for _ in range(num_findings):
        severity = random.choices(["Critical", "Major", "Minor"], weights=severity_mix, k=1)[0]
        status = random.choices(["Resolved", "Delayed", "Open"], weights=status_mix, k=1)[0]
        
        description = random.choice(FINDING_DESCRIPTIONS[severity])
        
        days_delayed = 0
        if status in ["Delayed", "Open"]:
            days_delayed = random.randint(15, 180) if status == "Delayed" else random.randint(1, 30)
            
        findings.append({
            "finding_id": f"FND-{random.randint(10000, 99999)}",
            "description": description,
            "severity": severity,
            "status": status,
            "days_delayed": days_delayed
        })
    return findings

def generate_operator_data():
    raw_data = []
    
    # Use fixed current date to anchor calculation
    current_date = datetime(2026, 6, 23)
    
    for i, op_base in enumerate(OPERATORS):
        op_id = f"OP-{1000 + i}"
        loc = random.choice(LOCATIONS)
        
        # Decide how "clean" or "problematic" this operator is to create a realistic distribution
        # Some are high risk, some medium, some low.
        operator_profile = random.choice(["excellent", "good", "average", "poor", "critical"])
        
        if op_base["type"] == "Commercial Airline":
            # Airlines are usually heavily regulated and have cleaner records but when they fail, it's big.
            operator_profile = random.choices(["excellent", "good", "average", "poor"], weights=[50, 30, 15, 5])[0]
        elif op_base["type"] == "Drone Operator":
            # Drones have newer operations, often higher minor findings.
            operator_profile = random.choices(["excellent", "good", "average", "poor", "critical"], weights=[10, 30, 40, 15, 5])[0]

        # Determine last inspection recency
        if operator_profile == "excellent":
            months_ago = random.randint(1, 6)
            severity_mix = [5, 15, 80] # mostly minor
            findings_range = (0, 2)
            status_mix = [95, 5, 0] # almost always resolved
        elif operator_profile == "good":
            months_ago = random.randint(3, 10)
            severity_mix = [10, 25, 65]
            findings_range = (1, 4)
            status_mix = [85, 12, 3]
        elif operator_profile == "average":
            months_ago = random.randint(6, 14)
            severity_mix = [15, 35, 50]
            findings_range = (2, 6)
            status_mix = [70, 20, 10]
        elif operator_profile == "poor":
            months_ago = random.randint(10, 18)
            severity_mix = [25, 45, 30]
            findings_range = (4, 10)
            status_mix = [40, 40, 20]
        else: # critical
            months_ago = random.randint(12, 24)
            severity_mix = [40, 40, 20]
            findings_range = (6, 15)
            status_mix = [20, 50, 30]

        # Generate inspections
        inspections = []
        num_inspections = random.randint(2, 5)
        
        # Start inspections in the past
        inspection_date = current_date - timedelta(days=months_ago * 30)
        
        for idx in range(num_inspections):
            # Calculate dates backwards
            date_str = inspection_date.strftime("%Y-%m-%d")
            
            # First one (most recent) is based on operator profile
            if idx == 0:
                num_findings = random.randint(*findings_range)
                findings = generate_findings(num_findings, severity_mix, status_mix)
            else:
                # Past inspections are generally randomized, mostly resolved
                num_findings = random.randint(0, 5)
                findings = generate_findings(num_findings, [10, 30, 60], [90, 8, 2])
            
            # If there are critical/major open/delayed findings, the result might be Conditional or Fail
            critical_undone = sum(1 for f in findings if f["severity"] == "Critical" and f["status"] != "Resolved")
            major_undone = sum(1 for f in findings if f["severity"] == "Major" and f["status"] != "Resolved")
            
            if critical_undone > 0:
                result = "Fail"
            elif major_undone > 1 or len(findings) > 5:
                result = "Conditional"
            else:
                result = "Pass"
                
            inspections.append({
                "inspection_id": f"ISP-{random.randint(100000, 999999)}",
                "date": date_str,
                "type": "Routine" if idx > 0 else random.choice(["Routine", "Special", "Follow-up"]),
                "result": result,
                "findings": findings
            })
            
            # Go back in time for the next inspection (between 6 to 12 months)
            inspection_date = inspection_date - timedelta(days=random.randint(180, 365))

        # Build operator package
        raw_data.append({
            "operator_id": op_id,
            "operator_name": op_base["name"],
            "organization_type": op_base["type"],
            "fleet_size": op_base["fleet_size"],
            "city": loc["city"],
            "state": loc["state"],
            "region": loc["region"],
            "inspections": inspections
        })
        
    return raw_data

def main():
    print("Generating raw aviation operator and inspection data...")
    data = generate_operator_data()
    
    # Save raw data to a json file
    output_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "data"))
    os.makedirs(output_dir, exist_ok=True)
    output_path = os.path.join(output_dir, "raw_inspections.json")
    
    with open(output_path, "w") as f:
        json.dump(data, f, indent=2)
        
    print(f"Success! Generated {len(data)} operators and saved raw data to {output_path}")

if __name__ == "__main__":
    main()
