
import z,{ email, string} from "zod"

 export const checkoutSchema = z.object({
    details : z.string().nonempty("this field can't be empty"),
    phone : z.string().regex(/^01[0125][0-9]{8}$/, "must be egyption number").nonempty("this field can't be empty"),
    city : z.string().nonempty("this field can't be empty"),
})

 export type checkoutSchemaType = z.infer<typeof checkoutSchema>