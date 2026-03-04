import { useState, type FC } from "react"
import { Form, useActionData } from "react-router-dom"

const UploadJsonPage: FC = () => {
  const [filename, setFilename] = useState<string | null>(null)
  const errors = useActionData() as { error: string } | null

  return (
    <div className="w-full h-svh grid grid-cols-1 grid-rows-1 place-items-center">
      <Form
        className="w-96 grid grid-rows-[2fr_6fr_1fr] place-items-center"
        method="POST"
        encType="multipart/form-data"
      >
        <div
          className={`${!errors && "invisible"} p-4 w-full border-4 rounded-lg border-red-400 bg-red-300 font-bold`}
        >
	  <p>{errors?.error}</p>
        </div>
        <label
          htmlFor="dropzone-file"
          className="size-64 border-4 border-dashed border-amber-400 bg-amber-100 rounded-3xl grid grid-cols-1 grid-rows-1 place-items-center-safe cursor-pointer row-start-2 row-span-1"
        >
          <span className="row-start-1 row-end-1">{filename}</span>
          <input
            id="dropzone-file"
            type="file"
            name="json"
            className="hidden"
            onChange={(e) => {
              setFilename(e.currentTarget.files?.item(0)?.name ?? null)
            }}
          />
        </label>
        <button
          disabled={!filename}
          className="disabled:invisible bg-amber-300 border border-b p-4 cursor-pointer row-start-3 row-span-1"
          type="submit"
        >
          Submit
        </button>
      </Form>
    </div>
  )
}

export default UploadJsonPage
