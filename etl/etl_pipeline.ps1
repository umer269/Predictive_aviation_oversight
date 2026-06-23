# etl_pipeline.ps1 - Ingests raw inspection data and calculates predictive risk metrics
$CURRENT_DATE = Get-Date "2026-06-23"

$SEVERITY_WEIGHTS = @{
    "Critical" = 10
    "Major" = 5
    "Minor" = 1
}

$TYPE_BASELINE_BIAS = @{
    "Drone Operator" = 5
    "Flight School" = 4
    "Cargo Operator" = 3
    "Maintenance (MRO)" = 2
    "Commercial Airline" = 0
}

function Calculate-Recency($last_date_str) {
    if (-not $last_date_str) {
        return 24
    }
    $last_date = Get-Date $last_date_str
    $ts = $CURRENT_DATE - $last_date
    $months = [Math]::Max(0, [int]($ts.Days / 30))
    return $months
}

function Run-ETL {
    $script_dir = $PSScriptRoot
    if (-not $script_dir) { $script_dir = "." }
    $raw_path = Join-Path $script_dir "..\data\raw_inspections.json"
    
    if (-not (Test-Path $raw_path)) {
        Write-Error "Raw inspections file not found at: $raw_path. Run generator.ps1 first."
        return
    }

    $raw_json = Get-Content -Raw -Path $raw_path
    $operators = ConvertFrom-Json $raw_json
    
    $processed_operators = @()
    
    foreach ($op in $operators) {
        $inspections = @($op.inspections)
        
        # Sort inspections by date descending
        $sorted_inspections = $inspections | Sort-Object -Property date -Descending
        
        $last_insp = $null
        $last_insp_date = $null
        if ($sorted_inspections.Count -gt 0) {
            $last_insp = $sorted_inspections[0]
            $last_insp_date = $last_insp.date
        }
        
        $months_since_last = Calculate-Recency $last_insp_date
        
        $active_findings = @()
        $critical_count = 0
        $major_count = 0
        $minor_count = 0
        $total_days_delayed = 0
        $max_days_delayed = 0
        
        if ($last_insp -and $last_insp.findings) {
            foreach ($f in $last_insp.findings) {
                if ($f.status -ne "Resolved") {
                    $active_findings += $f
                    switch ($f.severity) {
                        "Critical" { $critical_count++ }
                        "Major" { $major_count++ }
                        "Minor" { $minor_count++ }
                    }
                    $total_days_delayed += $f.days_delayed
                    if ($f.days_delayed -gt $max_days_delayed) {
                        $max_days_delayed = $f.days_delayed
                    }
                }
            }
        }
        
        # Risk Component Scores
        $finding_score = ($critical_count * $SEVERITY_WEIGHTS["Critical"]) + `
                         ($major_count * $SEVERITY_WEIGHTS["Major"]) + `
                         ($minor_count * $SEVERITY_WEIGHTS["Minor"])
                         
        $delay_score = [Math]::Min(25.0, $total_days_delayed * 0.1)
        
        $recency_penalty = 0.0
        if ($months_since_last -gt 12) {
            $recency_penalty = ($months_since_last - 12) * 1.5
        }
        $recency_penalty = [Math]::Min(25.0, $recency_penalty)
        
        $bias = 0
        if ($TYPE_BASELINE_BIAS.ContainsKey($op.organization_type)) {
            $bias = $TYPE_BASELINE_BIAS[$op.organization_type]
        }
        
        $raw_score = $finding_score + $delay_score + $recency_penalty + $bias
        $risk_score = [Math]::Min(100, [int]$raw_score)
        
        $risk_level = "Green"
        if ($risk_score -ge 70) {
            $risk_level = "Red"
        } elseif ($risk_score -ge 35) {
            $risk_level = "Yellow"
        }
        
        # Calculate Trend (top 3 inspections)
        $findings_trend = @()
        $limit = [Math]::Min(3, $sorted_inspections.Count)
        for ($k = 0; $k -lt $limit; $k++) {
            $insp = $sorted_inspections[$k]
            $total_f = 0
            $failed_f = 0
            if ($insp.findings) {
                $total_f = $insp.findings.Count
                foreach ($f in $insp.findings) {
                    if ($f.status -ne "Resolved") { $failed_f++ }
                }
            }
            $findings_trend += [PSCustomObject]@{
                date = $insp.date
                total_findings = $total_f
                failed_findings = $failed_f
            }
        }
        
        # Explainable AI (XAI) Reasons
        $xai_reasons = @()
        if ($critical_count -gt 0) {
            $xai_reasons += [PSCustomObject]@{
                factor = "Critical Findings"
                impact = "High"
                text = "Found $critical_count critical safety violations (e.g. unapproved parts, training gaps) left unresolved."
            }
        }
        if ($major_count -gt 0) {
            $xai_reasons += [PSCustomObject]@{
                factor = "Major Findings"
                impact = "Medium"
                text = "Found $major_count major non-conformances (e.g. documentation gaps, minor corrosion) unresolved."
            }
        }
        if ($max_days_delayed -gt 30) {
            $impact_level = "Medium"
            if ($max_days_delayed -gt 90) { $impact_level = "High" }
            $xai_reasons += [PSCustomObject]@{
                factor = "Corrective Action Delay"
                impact = $impact_level
                text = "Corrective action plan is overdue. Longest delay is $max_days_delayed days."
            }
        }
        if ($months_since_last -gt 12) {
            $xai_reasons += [PSCustomObject]@{
                factor = "Inspection Recency"
                impact = "Medium"
                text = "Last audited $months_since_last months ago. Standard surveillance window (12 months) has expired."
            }
        }
        
        # Trend check
        if ($findings_trend.Count -ge 2) {
            $current_findings = $findings_trend[0].total_findings
            $prev_findings = $findings_trend[1].total_findings
            if ($current_findings -gt $prev_findings -and $risk_level -ne "Green") {
                $xai_reasons += [PSCustomObject]@{
                    factor = "Negative Safety Trend"
                    impact = "Medium"
                    text = "Regulatory findings increased from $prev_findings to $current_findings over the last two audits."
                }
            }
        }
        
        if ($xai_reasons.Count -eq 0) {
            $xai_reasons += [PSCustomObject]@{
                factor = "Compliance Record"
                impact = "Low"
                text = "Excellent compliance history with no outstanding corrective actions and regular audit intervals."
            }
        }
        
        $processed_operators += [PSCustomObject]@{
            operator_id = $op.operator_id
            operator_name = $op.operator_name
            organization_type = $op.organization_type
            fleet_size = $op.fleet_size
            city = $op.city
            state = $op.state
            region = $op.region
            risk_score = $risk_score
            risk_level = $risk_level
            months_since_last_inspection = $months_since_last
            last_inspection_date = $last_insp_date
            active_findings_count = $active_findings.Count
            critical_active_count = $critical_count
            major_active_count = $major_count
            minor_active_count = $minor_count
            max_delay_days = $max_days_delayed
            xai_reasons = $xai_reasons
            findings_trend = $findings_trend
            inspections = $sorted_inspections
        }
    }
    
    $output_dir = Join-Path $script_dir "..\frontend\data"
    if (-not (Test-Path $output_dir)) {
        New-Item -ItemType Directory -Force -Path $output_dir | Out-Null
    }
    $output_path = Join-Path $output_dir "processed_risk_data.js"
    
    $json_content = ConvertTo-Json $processed_operators -Depth 10
    $js_content = "const OPERATORS_DATA = $json_content;"
    Set-Content -Path $output_path -Value $js_content -Encoding utf8
    
    Write-Host "ETL Complete! Processed $($processed_operators.Count) operators and output to $output_path"
}

Run-ETL
