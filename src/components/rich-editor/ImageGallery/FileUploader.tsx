'use client'

import { FileUploader } from 'react-drag-drop-files'
import { IoCloudUploadOutline } from 'react-icons/io5'

interface Props {
  onFileUpload: (file: File) => void
}

export default function FileUploaderComponent({ onFileUpload }: Props) {
  return (
    <FileUploader
      handleChange={onFileUpload}
      name="image"
      types={['JPG', 'JPEG', 'PNG']}
      multiple={false}
    >
    <div className="flex items-center justify-center w-full">
      <label
        htmlFor="dropzone-file"
        className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 dark:bg-gray-700 dark:border-gray-600"
      >
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
          <IoCloudUploadOutline size={28} />
          <p className="mb-2 text-sm text-gray-500">
            <span className="font-semibold">Click to upload</span> or drag and drop
          </p>
          <p className="text-xs text-gray-500">PNG, JPG or JPEG</p>
        </div>
        
      </label>
    </div>
    </FileUploader>
  )
}
