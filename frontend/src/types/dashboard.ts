export interface DashboardStatistics {
  total_users: number;
  total_programs: number;
  total_produk: number;
  total_galeri: number;
}

export interface DashboardResponse {
  success: boolean;
  message: string;
  data: {
    statistics: DashboardStatistics;
  };
}