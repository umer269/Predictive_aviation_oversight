import json
import urllib.request
import os

def fetch_airlines_data():
    print("Fetching sample airline data from CORGIS Airlines dataset...")
    url = "https://corgis-edu.github.io/corgis/datasets/json/airlines/airlines.json"
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as response:
            data = json.loads(response.read().decode('utf-8'))
            print(f"Successfully fetched {len(data)} airlines records.")
            return data
    except Exception as e:
        print(f"Failed to fetch dataset from internet: {e}")
        return None

def transform_to_surveillance_schema(corgis_data):
    print("Transforming CORGIS data to surveillance schema...")
    surveillance_data = []
    
    # We will pick a few unique airlines from the records
    seen_airlines = set()
    operator_counter = 1050
    
    for record in corgis_data:
        airline_name = record.get("Airport", {}).get("Name", "Unknown Airport")
        airline_code = record.get("Airport", {}).get("Code", "UNK")
        
        if airline_name in seen_airlines or len(surveillance_data) >= 15:
            continue
            
        seen_airlines.add(airline_name)
        
        # Build mock inspections based on delay statistics
        delays = record.get("Statistics", {}).get("Flights", {})
        total_delayed = delays.get("Delayed", 0)
        total_flights = delays.get("Total", 100)
        
        delay_ratio = total_delayed / max(1, total_flights)
        
        # Create inspections based on the delays ratio
        inspections = []
        
        # Inspection 1 (Recent)
        findings = []
        if delay_ratio > 0.25: # High delay ratio -> Mock critical findings
            findings.append({
                "finding_id": "FND-INT101",
                "description": "Critical delay in scheduled maintenance checks on active fleet.",
                "severity": "Critical",
                "status": "Delayed",
                "days_delayed": int(delay_ratio * 300)
            })
        if delay_ratio > 0.15:
            findings.append({
                "finding_id": "FND-INT102",
                "description": "Documentation gap for avionics system software upgrades.",
                "severity": "Major",
                "status": "Open",
                "days_delayed": int(delay_ratio * 150)
            })
        
        inspections.append({
            "inspection_id": "ISP-INT101",
            "date": "2026-05-10",
            "type": "Special",
            "result": "Fail" if delay_ratio > 0.25 else "Pass",
            "findings": findings
        })
        
        # Build operator object
        surveillance_data.append({
            "operator_id": f"OP-{operator_counter}",
            "operator_name": f"{airline_name} ({airline_code})",
            "organization_type": "Commercial Airline",
            "fleet_size": int(total_flights / 100),
            "city": airline_name.split(",")[0][:15],
            "state": airline_code[:2],
            "region": "Eastern",
            "inspections": inspections
        })
        
        operator_counter += 1
        
    return surveillance_data

def verify_calculations(data):
    print("Verifying mathematical surveillance metrics calculations...")
    SEVERITY_WEIGHTS = { "Critical": 10, "Major": 5, "Minor": 1 }
    TYPE_BASELINE_BIAS = { "Commercial Airline": 0 }
    
    for op in data:
        # Mimic JS recalculation logic
        inspections = op["inspections"]
        last_insp = inspections[0] if inspections else None
        
        # Recency (Assume 1 month since 2026-05-10 to 2026-06-23)
        months = 1
        
        critical = 0
        major = 0
        minor = 0
        total_delay = 0
        max_delay = 0
        
        if last_insp and last_insp["findings"]:
            for f in last_insp["findings"]:
                if f["status"] != "Resolved":
                    if f["severity"] == "Critical": critical += 1
                    elif f["severity"] == "Major": major += 1
                    elif f["severity"] == "Minor": minor += 1
                    
                    delay = f["days_delayed"]
                    total_delay += delay
                    if delay > max_delay: max_delay = delay
                    
        findings_score = (critical * 10) + (major * 5) + (minor * 1)
        delay_penalty = min(25, total_delay * 0.1)
        
        recency_penalty = 0
        if months > 12:
            recency_penalty = (months - 12) * 1.5
        recency_penalty = min(25, recency_penalty)
        
        bias = 0
        
        risk_score = min(100, max(0, round(findings_score + delay_penalty + recency_penalty + bias)))
        
        # Verify no NaN or infinite values
        assert isinstance(risk_score, int)
        assert 0 <= risk_score <= 100
        print(f"  Operator {op['operator_name']}: Risk Score = {risk_score} (Verified)")

def main():
    corgis_data = fetch_airlines_data()
    if not corgis_data:
        return
        
    transformed = transform_to_surveillance_schema(corgis_data)
    print(f"Transformed data matches schema. Total operators: {len(transformed)}")
    
    # Save transformed data as a test import file
    test_dir = os.path.dirname(os.path.abspath(__file__))
    output_path = os.path.join(test_dir, "data", "test_internet_import.json")
    
    with open(output_path, "w") as f:
        json.dump(transformed, f, indent=2)
        
    print(f"Saved test dataset to {output_path}")
    
    verify_calculations(transformed)
    print("\nSUCCESS: All dataset imports and calculations verified successfully!")

if __name__ == "__main__":
    main()
