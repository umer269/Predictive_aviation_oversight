import json
import os
from datetime import datetime

# Reference date for time-based metrics
CURRENT_DATE = datetime(2026, 6, 23)

SEVERITY_WEIGHTS = {
    "Critical": 10,
    "Major": 5,
    "Minor": 1
}

TYPE_BASELINE_BIAS = {
    "Drone Operator": 5,
    "Flight School": 4,
    "Cargo Operator": 3,
    "Maintenance (MRO)": 2,
    "Commercial Airline": 0
}

def parse_date(date_str):
    return datetime.strptime(date_str, "%Y-%m-%d")

def calculate_recency(last_inspection_date):
    if not last_inspection_date:
        return 24 # assume 2 years if never inspected
    delta = CURRENT_DATE - parse_date(last_inspection_date)
    return max(0, int(delta.days / 30))

def run_etl():
    script_dir = os.path.dirname(os.path.abspath(__file__))
    raw_path = os.path.join(script_dir, "..", "data", "raw_inspections.json")
    
    if not os.path.exists(raw_path):
        raise FileNotFoundError(f"Raw data file not found at: {raw_path}. Run generator.py first.")
        
    with open(raw_path, "r", encoding="utf-8-sig") as f:
        operators = json.load(f)
        
    processed_operators = []
    
    for op in operators:
        inspections = op.get("inspections", [])
        
        # Sort inspections by date descending
        inspections.sort(key=lambda x: x["date"], reverse=True)
        
        last_insp = inspections[0] if inspections else None
        last_insp_date = last_insp["date"] if last_insp else None
        
        months_since_last = calculate_recency(last_insp_date)
        
        # Calculate active/open findings metrics
        active_findings = []
        critical_count = 0
        major_count = 0
        minor_count = 0
        total_days_delayed = 0
        max_days_delayed = 0
        
        if last_insp:
            # We look at findings from the most recent inspection that are NOT resolved
            findings_list = last_insp.get("findings", [])
            if isinstance(findings_list, dict):
                findings_list = [findings_list]
            elif not isinstance(findings_list, list):
                findings_list = []
            
            for f in findings_list:
                if f.get("status") != "Resolved":
                    active_findings.append(f)
                    if f.get("severity") == "Critical":
                        critical_count += 1
                    elif f.get("severity") == "Major":
                        major_count += 1
                    elif f.get("severity") == "Minor":
                        minor_count += 1
                        
                    total_days_delayed += f.get("days_delayed", 0)
                    if f.get("days_delayed", 0) > max_days_delayed:
                        max_days_delayed = f.get("days_delayed", 0)

        # 1. Finding Score
        finding_score = (critical_count * SEVERITY_WEIGHTS["Critical"] + 
                         major_count * SEVERITY_WEIGHTS["Major"] + 
                         minor_count * SEVERITY_WEIGHTS["Minor"])
        
        # 2. Delay Penalty
        delay_score = min(25, total_days_delayed * 0.1)
        
        # 3. Recency Penalty (over 12 months)
        recency_penalty = max(0, (months_since_last - 12) * 1.5)
        recency_penalty = min(25, recency_penalty)
        
        # 4. Baseline Bias
        bias = TYPE_BASELINE_BIAS.get(op["organization_type"], 0)
        
        # Calculate overall score (max 100)
        raw_score = finding_score + delay_score + recency_penalty + bias
        risk_score = min(100, int(raw_score))
        
        # Categorize
        if risk_score >= 70:
            risk_level = "Red"
        elif risk_score >= 35:
            risk_level = "Yellow"
        else:
            risk_level = "Green"
            
        # Compute Trend
        # Look at the number of findings in the last 3 inspections
        findings_trend = []
        for insp in inspections[:3]:
            insp_findings = insp.get("findings", [])
            if isinstance(insp_findings, dict):
                insp_findings = [insp_findings]
            elif not isinstance(insp_findings, list):
                insp_findings = []
            findings_trend.append({
                "date": insp["date"],
                "total_findings": len(insp_findings),
                "failed_findings": sum(1 for f in insp_findings if f.get("status") != "Resolved")
            })
            
        # Explainable AI (XAI) Reasons
        xai_reasons = []
        if critical_count > 0:
            xai_reasons.append({
                "factor": "Critical Findings",
                "impact": "High",
                "text": f"Found {critical_count} critical safety violations (e.g. unapproved parts, training gaps) left unresolved."
            })
        if major_count > 0:
            xai_reasons.append({
                "factor": "Major Findings",
                "impact": "Medium",
                "text": f"Found {major_count} major non-conformances (e.g. documentation gaps, minor corrosion) unresolved."
            })
        if max_days_delayed > 30:
            xai_reasons.append({
                "factor": "Corrective Action Delay",
                "impact": "High" if max_days_delayed > 90 else "Medium",
                "text": f"Corrective action plan is overdue. Longest delay is {max_days_delayed} days."
            })
        if months_since_last > 12:
            xai_reasons.append({
                "factor": "Inspection Recency",
                "impact": "Medium",
                "text": f"Last audited {months_since_last} months ago. Standard surveillance window (12 months) has expired."
            })
            
        # Trend check
        if len(findings_trend) >= 2:
            current_findings = findings_trend[0]["total_findings"]
            prev_findings = findings_trend[1]["total_findings"]
            if current_findings > prev_findings and risk_level in ["Red", "Yellow"]:
                xai_reasons.append({
                    "factor": "Negative Safety Trend",
                    "impact": "Medium",
                    "text": f"Regulatory findings increased from {prev_findings} to {current_findings} over the last two audits."
                })
                
        # Default for clean records
        if not xai_reasons:
            xai_reasons.append({
                "factor": "Compliance Record",
                "impact": "Low",
                "text": "Excellent compliance history with no outstanding corrective actions and regular audit intervals."
            })

        processed_operators.append({
            "operator_id": op["operator_id"],
            "operator_name": op["operator_name"],
            "organization_type": op["organization_type"],
            "fleet_size": op["fleet_size"],
            "city": op["city"],
            "state": op["state"],
            "region": op["region"],
            "risk_score": risk_score,
            "risk_level": risk_level,
            "months_since_last_inspection": months_since_last,
            "last_inspection_date": last_insp_date,
            "active_findings_count": len(active_findings),
            "critical_active_count": critical_count,
            "major_active_count": major_count,
            "minor_active_count": minor_count,
            "max_delay_days": max_days_delayed,
            "xai_reasons": xai_reasons,
            "findings_trend": findings_trend,
            "inspections": inspections # Keep historical details for depth
        })

    # Save processed data
    output_dir = os.path.abspath(os.path.join(script_dir, "..", "frontend", "data"))
    os.makedirs(output_dir, exist_ok=True)
    output_path = os.path.join(output_dir, "processed_risk_data.js")
    
    with open(output_path, "w", encoding="utf-8") as f:
        f.write("const OPERATORS_DATA = ")
        json.dump(processed_operators, f, indent=2)
        f.write(";")
        
    print(f"ETL Complete! Processed {len(processed_operators)} operators and output to {output_path}")

if __name__ == "__main__":
    run_etl()
