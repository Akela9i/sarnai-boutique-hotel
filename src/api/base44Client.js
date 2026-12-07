import { createClient } from "@base44/sdk";
import { getAppParams } from "@/lib/app-params";

export const base44 = createClient(getAppParams());
export const db = base44;

export default base44;
