import { registerSchema } from "./register.schema";
import * as z from "zod";


export type RegisterValuesType = z.infer<typeof registerSchema>;
