import type { FC } from "react"
import { Form, useActionData } from "react-router-dom"

const UploadJsonPage: FC = () => {
  const errors = useActionData() as { error: string }

  return (
    <div>
      {errors && JSON.stringify(errors)}
      <Form method="POST" encType="multipart/form-data">
        <input type="file" name="json" />
        <button type="submit">Submit</button>
      </Form>
    </div>
  )
}

export default UploadJsonPage
