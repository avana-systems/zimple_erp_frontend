"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { CUSTOMER_PAGE_SIZE, type CustomerDirectoryTab } from "@zimple/shared";
import { customerService, type CustomerListQuery } from "@/services/customerService";
import { CUSTOMER_QUERY_KEYS } from "../lib/customerQueryKeys";

/** Customer Directory rows for the search box and tab. */
export function useCustomerList(search: string, tab: CustomerDirectoryTab) {
  const query: CustomerListQuery = {
    search: search.trim() || undefined,
    customer_type: tab === "b2b_wholesale" || tab === "b2c_retail" ? tab : undefined,
    credit_active: tab === "credit_active" ? true : undefined,
    pageSize: CUSTOMER_PAGE_SIZE,
  };
  return useQuery({ queryKey: CUSTOMER_QUERY_KEYS.list(query), queryFn: () => customerService.list(query), placeholderData: keepPreviousData });
}
