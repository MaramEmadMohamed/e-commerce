import { loginSchema } from "./login.schema";
import * as z from "zod";


export type LoginValuesType = z.infer<typeof loginSchema>;
