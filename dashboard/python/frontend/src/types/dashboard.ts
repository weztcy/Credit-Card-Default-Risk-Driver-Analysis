export interface FilterOptions {
  risk_segments: string[];
  limit_tiers: string[];
  recent_pay_statuses: string[];
  educations: string[];
  age_groups: string[];
  sexes: string[];
}

export interface ActiveFilters {
  risk_segment: string;
  limit_tier: string;
  recent_pay_status: string;
  education: string;
  age_group: string;
  sex: string;
}

export interface DashboardKPIs {
  total_clients: number;
  total_defaults: number;
  total_non_defaults: number;
  default_rate_pct: number;
  portfolio_baseline_rate_pct: number;
  total_limit_exposure: number;
  default_limit_exposure: number;
  default_limit_share_pct: number;
  median_limit_bal: number;
  mean_avg_utilization_pct: number;
  median_payment_ratio_pct: number;
  ever_delinquent_pct: number;
}

export interface MonthlyTrajectoryPoint {
  month_code: string;
  label: string;
  overall_delinquent_rate_pct: number;
  default_delinquent_rate_pct: number;
  non_default_delinquent_rate_pct: number;
  default_avg_bill: number;
  non_default_avg_bill: number;
  default_avg_pay: number;
  non_default_avg_pay: number;
}

export interface SegmentItem {
  segment: string;
  clients: number;
  defaults: number;
  non_defaults: number;
  default_rate_pct: number;
  client_share_pct: number;
  default_share_pct: number;
  avg_limit: number;
  avg_util_pct: number;
  avg_bill: number;
  total_limit: number;
}

export interface CohortCell {
  limit_tier: string;
  recent_pay_status: string;
  clients: number;
  defaults: number;
  default_rate_pct: number;
}

export interface DriverRanking {
  feature: string;
  std_log_odds_coef: number;
  odds_ratio_per_1sd: number;
  rf_importance: number;
}

export interface CorrelationItem {
  feature: string;
  pearson_r: number;
  spearman_rho: number;
  spearman_p_value: number;
}

export interface DashboardResponse {
  empty: boolean;
  kpis: DashboardKPIs;
  monthly_trajectory: MonthlyTrajectoryPoint[];
  segments: {
    recent_pay_status?: SegmentItem[];
    delinquent_months?: SegmentItem[];
    limit_tier?: SegmentItem[];
    risk_segment?: SegmentItem[];
    education?: SegmentItem[];
    age_group?: SegmentItem[];
    sex?: SegmentItem[];
  };
  utilization_buckets: SegmentItem[];
  cohort_matrix: CohortCell[];
  driver_rankings: DriverRanking[];
  correlations: CorrelationItem[];
}

export interface ClientRow {
  id: number;
  limit_bal: number;
  limit_tier: string;
  sex: string;
  education: string;
  age: number;
  recent_pay_status: string;
  delinquent_months: number;
  max_delinquency: number;
  bill_amt1: number;
  pay_amt1: number;
  avg_utilization_pct: number;
  risk_segment: string;
  default_next_month: number;
}

export interface ClientsResponse {
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
  rows: ClientRow[];
}
