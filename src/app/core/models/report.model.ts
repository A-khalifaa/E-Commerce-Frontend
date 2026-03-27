export interface IReportResponse {
  message: string;
  data: Array<{
    ovarallStats: Array<{
      totalSalesAmount: number;
      totalQuantity: number;
      totalOfPurchases: number;
    }>;
    topProducts: Array<{
      _id: string;
      name: string;
      revenue: number;
      totalQuantity: number;
    }>;
    salesByUser: Array<{
      _id: string;
      name: string;
      email: string;
      totalSpent: number;
      totalQuantity: number;
      totalPurchase: number;
    }>;
    monthlySales: Array<{
      _id: {
        year: number;
        month: number;
      };
      totalRevenue: number;
      totalQuantity: number;
      totalPurchases: number;
    }>;
  }>;
}
