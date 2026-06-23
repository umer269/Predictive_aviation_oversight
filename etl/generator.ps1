# generator.ps1 - Generates mock raw aviation operator and inspection data
$LOCATIONS = @(
    [PSCustomObject]@{city="Chicago"; state="IL"; region="Great Lakes"},
    [PSCustomObject]@{city="Atlanta"; state="GA"; region="Southern"},
    [PSCustomObject]@{city="Dallas"; state="TX"; region="Southwest"},
    [PSCustomObject]@{city="Seattle"; state="WA"; region="Northwest"},
    [PSCustomObject]@{city="New York"; state="NY"; region="Eastern"},
    [PSCustomObject]@{city="Los Angeles"; state="CA"; region="Western"},
    [PSCustomObject]@{city="Miami"; state="FL"; region="Southern"},
    [PSCustomObject]@{city="Denver"; state="CO"; region="Rocky Mountain"}
)

$OPERATORS = @(
    @{name="AeroStar Airlines"; type="Commercial Airline"; fleet_size=142},
    @{name="TransNational Air"; type="Commercial Airline"; fleet_size=95},
    @{name="Pacific Coast Airways"; type="Commercial Airline"; fleet_size=48},
    @{name="SkyLine Express"; type="Commercial Airline"; fleet_size=64},
    @{name="Apex Cargo Logistics"; type="Cargo Operator"; fleet_size=35},
    @{name="Global Freight Wings"; type="Cargo Operator"; fleet_size=22},
    @{name="Swift Delivery Air"; type="Cargo Operator"; fleet_size=18},
    @{name="Horizon Maintenance Hub"; type="Maintenance (MRO)"; fleet_size=0},
    @{name="Summit Aviation Services"; type="Maintenance (MRO)"; fleet_size=0},
    @{name="Precision Aero Works"; type="Maintenance (MRO)"; fleet_size=0},
    @{name="StarAlliance Tech"; type="Maintenance (MRO)"; fleet_size=0},
    @{name="Eagle Flight Academy"; type="Flight School"; fleet_size=25},
    @{name="Falcon Aviation Training"; type="Flight School"; fleet_size=14},
    @{name="Vanguard Flight Center"; type="Flight School"; fleet_size=30},
    @{name="Skyward Drone Delivery"; type="Drone Operator"; fleet_size=120},
    @{name="Precision Crop Drones"; type="Drone Operator"; fleet_size=85},
    @{name="Helix Survey & Mapping"; type="Drone Operator"; fleet_size=40},
    @{name="Urban Flight Logistics"; type="Drone Operator"; fleet_size=55},
    @{name="BlueRidge Regional Air"; type="Commercial Airline"; fleet_size=15},
    @{name="Centennial Flight School"; type="Flight School"; fleet_size=12},
    @{name="Titan Cargo Services"; type="Cargo Operator"; fleet_size=8},
    @{name="AeroTech Solutions"; type="Maintenance (MRO)"; fleet_size=0}
)

$FINDING_DESCRIPTIONS = @{
    "Critical" = @(
        "Unapproved non-OEM replacement parts installed on landing gear assembly.",
        "Major structural crack detected in main wing spar during non-destructive testing.",
        "Critical failure in pilot training documentation - flight crew flying with expired type ratings.",
        "Inoperative emergency exit door slides on commercial passenger fleet.",
        "Engine fire suppression systems disabled or out of inspection window."
    );
    "Major" = @(
        "Corrosion levels exceeding allowable limits in fuselage skin section 4B.",
        "Incomplete maintenance release sign-offs for C-Check inspection.",
        "Failure to perform mandatory Airworthiness Directive (AD) updates within prescribed timeframe.",
        "Cabin crew communication system malfunctioning on multiple flights.",
        "Improper storage and labeling of hazardous materials in maintenance facility."
    );
    "Minor" = @(
        "Outdated paper copy of operations manual in cockpit cabin flight bag.",
        "Minor cabin interior wear: seatbelt webbing frayed on row 14.",
        "Slight hydraulic fluid seepage within limits on nose landing gear strut.",
        "Tool calibration log missing entry for torque wrench serial #8472.",
        "Missing aisle lighting trim pieces near emergency exit rows."
    )
}

function Generate-Findings($num_findings, $severity_mix, $status_mix) {
    $findings = @()
    for ($i = 0; $i -lt $num_findings; $i++) {
        # Select Severity
        $r = Get-Random -Minimum 0 -Maximum 100
        $severity = "Minor"
        if ($r -lt $severity_mix[0]) {
            $severity = "Critical"
        } elseif ($r -lt ($severity_mix[0] + $severity_mix[1])) {
            $severity = "Major"
        }

        # Select Status
        $r = Get-Random -Minimum 0 -Maximum 100
        $status = "Open"
        if ($r -lt $status_mix[0]) {
            $status = "Resolved"
        } elseif ($r -lt ($status_mix[0] + $status_mix[1])) {
            $status = "Delayed"
        }

        $desc_list = $FINDING_DESCRIPTIONS[$severity]
        $description = Get-Random -InputObject $desc_list

        $days_delayed = 0
        if ($status -eq "Delayed") {
            $days_delayed = Get-Random -Minimum 15 -Maximum 180
        } elseif ($status -eq "Open") {
            $days_delayed = Get-Random -Minimum 1 -Maximum 30
        }

        $findings += [PSCustomObject]@{
            finding_id = "FND-$(Get-Random -Minimum 10000 -Maximum 99999)"
            description = $description
            severity = $severity
            status = $status
            days_delayed = $days_delayed
        }
    }
    return $findings
}

function Generate-OperatorData {
    $raw_data = @()
    $current_date = Get-Date "2026-06-23"
    
    for ($i = 0; $i -lt $OPERATORS.Count; $i++) {
        $op_base = $OPERATORS[$i]
        $op_id = "OP-$(1000 + $i)"
        $loc = Get-Random -InputObject $LOCATIONS
        
        # Determine operator profile
        $profiles = @("excellent", "good", "average", "poor", "critical")
        $profile = Get-Random -InputObject $profiles
        
        if ($op_base.type -eq "Commercial Airline") {
            $r = Get-Random -Minimum 1 -Maximum 100
            if ($r -le 50) { $profile = "excellent" }
            elseif ($r -le 80) { $profile = "good" }
            elseif ($r -le 95) { $profile = "average" }
            else { $profile = "poor" }
        } elseif ($op_base.type -eq "Drone Operator") {
            $r = Get-Random -Minimum 1 -Maximum 100
            if ($r -le 10) { $profile = "excellent" }
            elseif ($r -le 40) { $profile = "good" }
            elseif ($r -le 80) { $profile = "average" }
            elseif ($r -le 95) { $profile = "poor" }
            else { $profile = "critical" }
        }

        # Severity and status weights depending on profile
        $severity_mix = @(10, 30, 60) # [Critical, Major, Minor]
        $status_mix = @(70, 20, 10)   # [Resolved, Delayed, Open]
        $findings_min = 0
        $findings_max = 5
        $months_ago = 6

        switch ($profile) {
            "excellent" {
                $months_ago = Get-Random -Minimum 1 -Maximum 6
                $severity_mix = @(5, 15, 80)
                $findings_min = 0; $findings_max = 2
                $status_mix = @(95, 5, 0)
            }
            "good" {
                $months_ago = Get-Random -Minimum 3 -Maximum 10
                $severity_mix = @(10, 25, 65)
                $findings_min = 1; $findings_max = 4
                $status_mix = @(85, 12, 3)
            }
            "average" {
                $months_ago = Get-Random -Minimum 6 -Maximum 14
                $severity_mix = @(15, 35, 50)
                $findings_min = 2; $findings_max = 6
                $status_mix = @(70, 20, 10)
            }
            "poor" {
                $months_ago = Get-Random -Minimum 10 -Maximum 18
                $severity_mix = @(25, 45, 30)
                $findings_min = 4; $findings_max = 10
                $status_mix = @(40, 40, 20)
            }
            "critical" {
                $months_ago = Get-Random -Minimum 12 -Maximum 24
                $severity_mix = @(40, 40, 20)
                $findings_min = 6; $findings_max = 15
                $status_mix = @(20, 50, 30)
            }
        }

        $inspections = @()
        $num_inspections = Get-Random -Minimum 2 -Maximum 5
        $inspection_date = $current_date.AddDays(-$months_ago * 30)

        for ($idx = 0; $idx -lt $num_inspections; $idx++) {
            $date_str = $inspection_date.ToString("yyyy-MM-dd")
            
            $findings = @()
            if ($idx -eq 0) {
                $num_findings = Get-Random -Minimum $findings_min -Maximum ($findings_max + 1)
                $findings = Generate-Findings $num_findings $severity_mix $status_mix
            } else {
                $num_findings = Get-Random -Minimum 0 -Maximum 6
                $findings = Generate-Findings $num_findings @(10, 30, 60) @(90, 8, 2)
            }

            # Result calculation
            $critical_undone = 0
            $major_undone = 0
            foreach ($f in $findings) {
                if ($f.status -ne "Resolved") {
                    if ($f.severity -eq "Critical") { $critical_undone++ }
                    if ($f.severity -eq "Major") { $major_undone++ }
                }
            }

            $result = "Pass"
            if ($critical_undone -gt 0) {
                $result = "Fail"
            } elseif ($major_undone -gt 1 -or $findings.Count -gt 5) {
                $result = "Conditional"
            }

            $inspections += [PSCustomObject]@{
                inspection_id = "ISP-$(Get-Random -Minimum 100000 -Maximum 999999)"
                date = $date_str
                type = if ($idx -eq 0) { Get-Random -InputObject @("Routine", "Special", "Follow-up") } else { "Routine" }
                result = $result
                findings = $findings
            }

            # Step back in time
            $inspection_date = $inspection_date.AddDays(-(Get-Random -Minimum 180 -Maximum 365))
        }

        $raw_data += [PSCustomObject]@{
            operator_id = $op_id
            operator_name = $op_base.name
            organization_type = $op_base.type
            fleet_size = $op_base.fleet_size
            city = $loc.city
            state = $loc.state
            region = $loc.region
            inspections = $inspections
        }
    }
    return $raw_data
}

Write-Host "Generating raw aviation operator and inspection data (PowerShell)..."
$data = Generate-OperatorData

$script_dir = $PSScriptRoot
if (-not $script_dir) { $script_dir = "." }
$output_dir = Join-Path $script_dir "..\data"
if (-not (Test-Path $output_dir)) {
    New-Item -ItemType Directory -Force -Path $output_dir | Out-Null
}
$output_path = Join-Path $output_dir "raw_inspections.json"

# Convert to JSON with high depth (depth 10) to preserve nested arrays/objects
$json_content = ConvertTo-Json $data -Depth 10
Set-Content -Path $output_path -Value $json_content -Encoding utf8

Write-Host "Success! Generated $($data.Count) operators and saved raw data to $output_path"
