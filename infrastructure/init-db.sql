-- EnergyPulse Enterprise Schema
-- Optimized for TimescaleDB Hypertables
-- Enable Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
-- Organizations & Multi-tenancy
CREATE TYPE org_plan AS ENUM ('starter', 'pro', 'enterprise');
CREATE TABLE organizations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    plan org_plan DEFAULT 'starter',
    max_devices INT DEFAULT 50,
    data_retention_days INT DEFAULT 90,
    cost_per_kwh DECIMAL(10, 4),
    timezone VARCHAR(50) DEFAULT 'UTC',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
-- Locations (sites, buildings, warehouses)
CREATE TABLE locations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    org_id UUID NOT NULL REFERENCES organizations(id),
    name VARCHAR(255) NOT NULL,
    address TEXT,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    timezone VARCHAR(50),
    business_hours JSONB,
    metadata JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(org_id, name)
);
-- IoT Device Types
CREATE TYPE device_category AS ENUM (
    'smart_meter',
    'hvac',
    'lighting',
    'machinery',
    'compressor',
    'refrigeration'
);
-- IoT Devices
CREATE TABLE devices (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    location_id UUID NOT NULL REFERENCES locations(id) ON DELETE CASCADE,
    org_id UUID NOT NULL REFERENCES organizations(id),
    name VARCHAR(255) NOT NULL,
    device_type device_category NOT NULL,
    manufacturer VARCHAR(100),
    model VARCHAR(100),
    last_seen TIMESTAMP WITH TIME ZONE,
    is_active BOOLEAN DEFAULT true,
    calibration_factor DECIMAL(10, 4) DEFAULT 1.0,
    metadata JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
-- Status Types
CREATE TYPE device_status AS ENUM ('ok', 'warning', 'critical', 'offline');
-- Readings Table (Optimized with TimescaleDB Hypertable)
CREATE TABLE readings (
    time TIMESTAMP WITH TIME ZONE NOT NULL,
    device_id UUID NOT NULL REFERENCES devices(id) ON DELETE CASCADE,
    location_id UUID NOT NULL REFERENCES locations(id) ON DELETE CASCADE,
    org_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    power_kw DECIMAL(12, 3),
    voltage_v DECIMAL(10, 2),
    current_a DECIMAL(10, 2),
    power_factor DECIMAL(3, 2),
    harmonic_distortion DECIMAL(5, 2),
    temperature_c DECIMAL(5, 2),
    humidity_percent DECIMAL(5, 2),
    status device_status DEFAULT 'ok',
    data_quality_score DECIMAL(3, 2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
-- Turn readings into a hypertable
SELECT create_hypertable('readings', 'time');
-- Create optimized indices for time-series queries
CREATE INDEX ON readings (device_id, time DESC);
CREATE INDEX ON readings (location_id, time DESC);
CREATE INDEX ON readings (org_id, time DESC);
-- Anomalies Types
CREATE TYPE anomaly_category AS ENUM (
    'spike',
    'drop',
    'drift',
    'offline',
    'harmonic_distortion',
    'power_factor_degradation',
    'equipment_failure_risk'
);
CREATE TYPE anomaly_severity AS ENUM ('low', 'medium', 'high', 'critical');
-- Anomalies Detected
CREATE TABLE anomalies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    device_id UUID NOT NULL REFERENCES devices(id),
    location_id UUID NOT NULL REFERENCES locations(id),
    org_id UUID NOT NULL REFERENCES organizations(id),
    anomaly_type anomaly_category,
    severity anomaly_severity NOT NULL,
    value DECIMAL(12, 3),
    baseline DECIMAL(12, 3),
    deviation_percent DECIMAL(5, 2),
    message TEXT,
    ml_confidence DECIMAL(3, 2),
    is_acknowledged BOOLEAN DEFAULT false,
    root_cause TEXT,
    recommendation TEXT,
    timestamp TIMESTAMP WITH TIME ZONE NOT NULL,
    resolved_at TIMESTAMP WITH TIME ZONE,
    resolution_notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
CREATE INDEX ON anomalies (org_id, timestamp DESC);
CREATE INDEX ON anomalies (device_id, timestamp DESC);
-- Energy Cost Tracking
CREATE TABLE energy_costs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    org_id UUID NOT NULL REFERENCES organizations(id),
    location_id UUID NOT NULL REFERENCES locations(id),
    month DATE NOT NULL,
    total_kwh DECIMAL(15, 2),
    total_cost DECIMAL(12, 2),
    cost_per_kwh DECIMAL(10, 4),
    peak_hours_cost DECIMAL(12, 2),
    off_peak_cost DECIMAL(12, 2),
    demand_charge DECIMAL(12, 2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(org_id, location_id, month)
);
-- Forecast Types
CREATE TYPE forecast_category AS ENUM ('hourly', 'daily', 'weekly');
-- ML Predictions (forecasting)
CREATE TABLE forecasts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    device_id UUID NOT NULL REFERENCES devices(id),
    location_id UUID NOT NULL REFERENCES locations(id),
    org_id UUID NOT NULL REFERENCES organizations(id),
    forecast_type forecast_category NOT NULL,
    predicted_power_kw DECIMAL(12, 3),
    confidence_interval_lower DECIMAL(12, 3),
    confidence_interval_upper DECIMAL(12, 3),
    model_version VARCHAR(50),
    forecast_for TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
CREATE INDEX ON forecasts (device_id, forecast_for);
-- Insight Types
CREATE TYPE insight_category AS ENUM (
    'efficiency_opportunity',
    'equipment_failure_risk',
    'schedule_optimization',
    'renewable_integration',
    'demand_response_opportunity'
);
CREATE TYPE insight_priority AS ENUM ('low', 'medium', 'high', 'critical');
CREATE TYPE effort_level AS ENUM ('easy', 'moderate', 'hard');
-- Optimization Insights
CREATE TABLE insights (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    org_id UUID NOT NULL REFERENCES organizations(id),
    location_id UUID NOT NULL REFERENCES locations(id),
    device_id UUID REFERENCES devices(id),
    insight_type insight_category,
    priority insight_priority,
    title VARCHAR(255),
    description TEXT,
    estimated_savings_percent DECIMAL(5, 2),
    estimated_annual_savings_usd DECIMAL(12, 2),
    implementation_effort effort_level,
    implementation_time_days INT,
    is_actionable BOOLEAN DEFAULT true,
    is_dismissed BOOLEAN DEFAULT false,
    ml_model_version VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    dismissed_at TIMESTAMP WITH TIME ZONE,
    dismissal_reason TEXT
);
CREATE INDEX ON insights (org_id, created_at DESC);
-- Baseline Profiles
CREATE TABLE baselines (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    device_id UUID NOT NULL REFERENCES devices(id) ON DELETE CASCADE,
    location_id UUID NOT NULL REFERENCES locations(id) ON DELETE CASCADE,
    org_id UUID NOT NULL REFERENCES organizations(id),
    day_of_week INT,
    hour_of_day INT,
    expected_power_kw DECIMAL(12, 3),
    std_dev DECIMAL(12, 3),
    min_power_kw DECIMAL(12, 3),
    max_power_kw DECIMAL(12, 3),
    sample_count INT,
    last_updated TIMESTAMP WITH TIME ZONE,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
CREATE UNIQUE INDEX ON baselines (device_id, day_of_week, hour_of_day);
-- Audit Log
CREATE TABLE audit_log (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    org_id UUID NOT NULL,
    user_id UUID,
    action VARCHAR(100),
    resource_type VARCHAR(50),
    resource_id UUID,
    old_values JSONB,
    new_values JSONB,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
CREATE INDEX ON audit_log (org_id, timestamp DESC);
-- Data Quality Metrics
CREATE TABLE data_quality_metrics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    device_id UUID NOT NULL REFERENCES devices(id),
    org_id UUID NOT NULL REFERENCES organizations(id),
    date DATE NOT NULL,
    missing_readings_percent DECIMAL(5, 2),
    outlier_readings_percent DECIMAL(5, 2),
    sensor_drift_detected BOOLEAN DEFAULT false,
    overall_score DECIMAL(3, 2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(device_id, date)
);