import z from "zod"

const BaseNodeSchema = z.object({
  name: z.string().nonempty(),
})

export const DirectoryNodeSchema = BaseNodeSchema.extend({
  type: z.literal("folder"),
  get children(): z.ZodArray<typeof NodeSchema> {
    return z.array(NodeSchema)
  },
})

export type DirectoryNodeSchemaType = z.infer<typeof DirectoryNodeSchema>

export const FileNodeSchema = BaseNodeSchema.extend({
  type: z.literal("file"),
  size: z.number().positive(),
})
export type FileNodeSchemaType = z.infer<typeof FileNodeSchema>

export const NodeSchema = z.union([DirectoryNodeSchema, FileNodeSchema])

export type NodeSchemaType = z.infer<typeof NodeSchema>
