import type { AxiosResponse } from "axios";
import type { ApiSuccess } from "./apiTypes";

/** Strips the backend's `{ success, data }` wrapper: `unwrap(axiosInstance.get<ApiSuccess<T>>(url))` gives `T`. */
export async function unwrap<T>(request: Promise<AxiosResponse<ApiSuccess<T>>>): Promise<T> {
  const { data } = await request;
  return data.data;
}
